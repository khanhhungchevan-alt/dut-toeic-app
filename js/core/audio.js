let activeDialogueToken = 0;

function pickEnglishVoice(genderHint = 'neutral') {
  if (typeof speechSynthesis === 'undefined') return null;
  const voices = speechSynthesis.getVoices ? speechSynthesis.getVoices() : [];
  if (!voices.length) return null;
  const enVoices = voices.filter((v) => /^en(-|_)/i.test(v.lang));
  if (!enVoices.length) return null;

  if (genderHint === 'male') {
    const m = enVoices.find((v) => /daniel|aaron|alex|fred|david|male|matthew|guy/i.test(v.name));
    if (m) return m;
  } else if (genderHint === 'female') {
    const f = enVoices.find((v) => /samantha|karen|moira|zira|aria|female|ava|allison|susan/i.test(v.name));
    if (f) return f;
  }

  return enVoices.find((v) => /en-US/i.test(v.lang)) || enVoices[0];
}

export function stopSpeaking() {
  activeDialogueToken += 1;
  try {
    if (typeof speechSynthesis !== 'undefined' && speechSynthesis.cancel) {
      speechSynthesis.cancel();
    }
  } catch {
    // ignore
  }
}

export function speakText(text, options = {}) {
  const { rate = 1.0, pitch = 1.0, lang = 'en-US', gender = 'neutral', onEnd, onError } = options;
  if (typeof speechSynthesis === 'undefined' || typeof SpeechSynthesisUtterance === 'undefined') {
    if (onError) onError('Trình duyệt hiện tại không hỗ trợ đọc giọng nói.');
    return false;
  }

  stopSpeaking();
  try {
    const utt = new SpeechSynthesisUtterance(String(text || ''));
    utt.lang = lang;
    utt.rate = Math.max(0.6, Math.min(1.5, Number(rate) || 1.0));
    utt.pitch = Math.max(0.7, Math.min(1.3, Number(pitch) || 1.0));
    const voice = pickEnglishVoice(gender);
    if (voice) utt.voice = voice;
    utt.onend = () => { if (onEnd) onEnd(); };
    utt.onerror = () => { if (onError) onError('Không thể phát âm thanh trên thiết bị này.'); };
    speechSynthesis.speak(utt);
    return true;
  } catch {
    if (onError) onError('Lỗi phát âm thanh.');
    return false;
  }
}

export function speakDialogue(lines, options = {}) {
  const { rate = 1.0, onLineChange, onEnd, onError } = options;
  if (typeof speechSynthesis === 'undefined' || typeof SpeechSynthesisUtterance === 'undefined') {
    if (onError) onError('Trình duyệt không hỗ trợ đọc giọng nói.');
    return false;
  }

  stopSpeaking();
  const token = activeDialogueToken;
  let index = 0;

  const speakNext = () => {
    if (token !== activeDialogueToken) return;
    if (index >= lines.length) {
      if (onLineChange) onLineChange(-1);
      if (onEnd) onEnd();
      return;
    }
    const line = lines[index];
    if (onLineChange) onLineChange(index);
    const isFemale = line.speaker === 'W';
    const utt = new SpeechSynthesisUtterance(line.text);
    utt.lang = 'en-US';
    utt.rate = Math.max(0.6, Math.min(1.5, Number(rate) || 1.0));
    utt.pitch = isFemale ? 1.12 : 0.9;
    const voice = pickEnglishVoice(isFemale ? 'female' : 'male');
    if (voice) utt.voice = voice;
    utt.onend = () => {
      index += 1;
      setTimeout(speakNext, 260);
    };
    utt.onerror = () => {
      if (onLineChange) onLineChange(-1);
      if (onError) onError('Đã dừng đọc hội thoại.');
    };
    speechSynthesis.speak(utt);
  };

  speakNext();
  return true;
}

export function playBeep(freq = 880, durationMs = 150) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + durationMs / 1000);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + durationMs / 1000);
    setTimeout(() => { try { ctx.close(); } catch {} }, durationMs + 100);
  } catch {
    // ignore autoplay restriction
  }
}

export function detectBestAudioMimeType() {
  if (typeof MediaRecorder === 'undefined' || !MediaRecorder.isTypeSupported) {
    return '';
  }
  // Prefer mp4 first for iOS Safari reliability
  const candidates = ['audio/mp4', 'audio/webm;codecs=opus', 'audio/webm'];
  return candidates.find((mime) => MediaRecorder.isTypeSupported(mime)) || '';
}

export class VoiceRecorder {
  constructor() {
    this.mediaRecorder = null;
    this.stream = null;
    this.chunks = [];
    this.startedAt = 0;
    this.mimeType = '';
  }

  static isSupported() {
    return Boolean(
      typeof navigator !== 'undefined' &&
      navigator.mediaDevices &&
      navigator.mediaDevices.getUserMedia &&
      typeof MediaRecorder !== 'undefined'
    );
  }

  async start() {
    if (!VoiceRecorder.isSupported()) {
      throw new Error('Thiết bị hoặc trình duyệt này không hỗ trợ ghi âm trực tiếp. Bạn có thể mở bằng Safari (HTTPS) trên iPhone hoặc gõ nội dung câu trả lời vào ô bên dưới.');
    }
    this.abort();
    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch {
      throw new Error('Không truy cập được micro. Hãy cấp quyền Micro trong Cài đặt Safari/iPhone rồi thử lại.');
    }
    this.stream = stream;
    this.chunks = [];
    const mime = detectBestAudioMimeType();
    this.mimeType = mime;

    try {
      this.mediaRecorder = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream);
    } catch {
      this.mediaRecorder = new MediaRecorder(stream);
      this.mimeType = this.mediaRecorder.mimeType || 'audio/mp4';
    }

    this.mediaRecorder.ondataavailable = (ev) => {
      if (ev.data && ev.data.size > 0) {
        this.chunks.push(ev.data);
      }
    };
    this.startedAt = Date.now();
    this.mediaRecorder.start();
  }

  stop() {
    return new Promise((resolve, reject) => {
      if (!this.mediaRecorder || this.mediaRecorder.state === 'inactive') {
        this.cleanupStream();
        reject(new Error('Chưa có phiên ghi âm nào đang chạy.'));
        return;
      }
      const durationSec = Math.max(1, Math.round((Date.now() - this.startedAt) / 1000));
      const recorder = this.mediaRecorder;
      recorder.onstop = () => {
        const type = this.mimeType || recorder.mimeType || 'audio/mp4';
        const blob = new Blob(this.chunks, { type });
        this.chunks = [];
        this.cleanupStream();
        resolve({ blob, mimeType: type, durationSec });
      };
      recorder.onerror = () => {
        this.cleanupStream();
        reject(new Error('Lỗi khi dừng ghi âm.'));
      };
      try {
        recorder.stop();
      } catch (err) {
        this.cleanupStream();
        reject(err);
      }
    });
  }

  abort() {
    if (this.mediaRecorder && this.mediaRecorder.state !== 'inactive') {
      try { this.mediaRecorder.stop(); } catch {}
    }
    this.chunks = [];
    this.cleanupStream();
  }

  cleanupStream() {
    if (this.stream) {
      this.stream.getTracks().forEach((t) => {
        try { t.stop(); } catch {}
      });
      this.stream = null;
    }
    this.mediaRecorder = null;
  }
}

export function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = String(reader.result || '');
      const commaIdx = result.indexOf(',');
      resolve(commaIdx >= 0 ? result.slice(commaIdx + 1) : result);
    };
    reader.onerror = () => reject(new Error('Không thể mã hóa file ghi âm.'));
    reader.readAsDataURL(blob);
  });
}
