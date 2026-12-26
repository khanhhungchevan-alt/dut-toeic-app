const GRADING_SCHEMA_NOTE = `Chỉ trả về JSON hợp lệ (không thêm giải thích ngoài JSON) theo đúng cấu trúc:
{
  "score200": <số nguyên từ 0 đến 200 theo thang điểm ETS TOEIC>,
  "cefr": "<A2 | B1 | B2 | C1>",
  "summary": "<nhận xét tổng quan ngắn gọn 2-3 câu bằng tiếng Việt>",
  "strengths": ["<điểm tốt 1>", "<điểm tốt 2>"],
  "mistakes": [
    { "original": "<cụm từ/câu sai>", "corrected": "<cách sửa chuẩn>", "explanation": "<giải thích ngắn gọn bằng tiếng Việt>" }
  ],
  "improvedSample": "<phiên bản nâng cấp tự nhiên đạt mục tiêu bằng tiếng Anh>",
  "studyTip": "<1 lời khuyên hành động cụ thể bằng tiếng Việt>"
}`;

export function buildGeminiGradingPayload({
  skill,
  promptData,
  userText = '',
  audioBase64 = '',
  audioMimeType = '',
  targetLevel = 'B1'
}) {
  const isSpeaking = skill === 'speaking';
  const taskLabel = promptData?.partLabel || (isSpeaking ? 'TOEIC Speaking' : 'TOEIC Writing');
  const promptDesc = [
    `Dạng bài: ${taskLabel}`,
    `Tiêu đề: ${promptData?.title || ''}`,
    promptData?.prompt ? `Đề bài: ${promptData.prompt}` : '',
    promptData?.text ? `Đoạn văn gốc (Read Aloud): ${promptData.text}` : '',
    Array.isArray(promptData?.keywords) ? `Từ khóa bắt buộc: ${promptData.keywords.join(', ')}` : '',
    Array.isArray(promptData?.tasks) ? `Yêu cầu cần trả lời: ${promptData.tasks.join(' | ')}` : '',
    Array.isArray(promptData?.questions) ? `Câu hỏi phụ: ${promptData.questions.join(' | ')}` : ''
  ].filter(Boolean).join('\n');

  const userParts = [
    {
      text: `Hãy chấm bài ${isSpeaking ? 'TOEIC Speaking' : 'TOEIC Writing'} của sinh viên ĐH Bách khoa Đà Nẵng (mục tiêu chuẩn đầu ra ${targetLevel}).\n\n${promptDesc}\n\n${userText ? `Bài làm / ghi chú của sinh viên:\n${userText}` : '(Sinh viên gửi file ghi âm đính kèm.)'}\n\n${GRADING_SCHEMA_NOTE}`
    }
  ];

  if (audioBase64 && audioMimeType) {
    userParts.push({
      inline_data: {
        mime_type: audioMimeType,
        data: audioBase64
      }
    });
  }

  return {
    system_instruction: {
      parts: [
        {
          text: 'Bạn là giảng viên luyện thi TOEIC 4 kỹ năng chuyên hỗ trợ sinh viên Đại học Bách khoa – Đại học Đà Nẵng đạt chuẩn đầu ra B1/B2. Chấm công tâm theo tiêu chí ETS, giải thích dễ hiểu bằng tiếng Việt, chỉ ra lỗi cụ thể và đưa phiên bản nâng cấp tự nhiên.'
        }
      ]
    },
    contents: [{ role: 'user', parts: userParts }],
    generationConfig: {
      temperature: 0.35,
      maxOutputTokens: 1400,
      responseMimeType: 'application/json'
    }
  };
}

export function buildGeminiExplainPayload({ question, userChoiceIndex, targetLevel = 'B1' }) {
  const letters = ['A', 'B', 'C', 'D'];
  const optionsText = (question.options || [])
    .map((opt, idx) => `${letters[idx]}. ${opt}`)
    .join('\n');
  const userLetter = Number.isInteger(userChoiceIndex) && userChoiceIndex >= 0 ? letters[userChoiceIndex] : 'Chưa chọn';
  const rightLetter = letters[question.answer];

  return {
    system_instruction: {
      parts: [
        {
          text: 'Bạn là gia sư TOEIC 1-1 nói tiếng Việt ngắn gọn, súc tích, dễ nhớ cho sinh viên kỹ thuật ĐH Bách khoa Đà Nẵng.'
        }
      ]
    },
    contents: [
      {
        role: 'user',
        parts: [
          {
            text: `Giải thích sâu câu TOEIC ${question.partLabel || ''} (mục tiêu ${targetLevel}):
${question.passage ? `Đoạn văn:\n${question.passage}\n` : ''}
${question.transcript ? `Lời thoại:\n${question.transcript}\n` : ''}
Câu hỏi: ${question.question}
${optionsText}
Sinh viên chọn: ${userLetter} | Đáp án đúng: ${rightLetter}

Hãy trình bày theo 4 mục ngắn gọn:
1) Vì sao ${rightLetter} đúng
2) Vì sao lựa chọn sai (hoặc bẫy thường gặp)
3) Từ vựng / cấu trúc cần nhớ
4) Mẹo làm nhanh câu dạng này trong phòng thi`
          }
        ]
      }
    ],
    generationConfig: {
      temperature: 0.4,
      maxOutputTokens: 900
    }
  };
}

export function buildGeminiChatPayload({ history = [], message, targetLabel = 'B1 – Đại trà (L&R 450, S 120, W 120)' }) {
  const recent = history.slice(-10).map((msg) => ({
    role: msg.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: String(msg.text || '') }]
  }));
  recent.push({ role: 'user', parts: [{ text: String(message || '') }] });

  return {
    system_instruction: {
      parts: [
        {
          text: `Bạn là Gia sư AI TOEIC 4 kỹ năng cho sinh viên Đại học Bách khoa – Đại học Đà Nẵng. Mục tiêu hiện tại của sinh viên: ${targetLabel}. Trả lời bằng tiếng Việt rõ ràng, thực chiến, ngắn gọn, có ví dụ tiếng Anh cụ thể và mẹo nhớ nhanh.`
        }
      ]
    },
    contents: recent,
    generationConfig: {
      temperature: 0.55,
      maxOutputTokens: 1100
    }
  };
}

export function parseAiFeedback(rawText) {
  const text = String(rawText || '').trim();
  if (!text) {
    return { score200: null, cefr: '', summary: 'AI không trả về nội dung.', strengths: [], mistakes: [], improvedSample: '', studyTip: '', raw: true };
  }

  let candidate = text;
  const fenced = /```(?:json)?\s*([\s\S]*?)```/i.exec(text);
  if (fenced) candidate = fenced[1].trim();
  else {
    const start = text.indexOf('{');
    const end = text.lastIndexOf('}');
    if (start >= 0 && end > start) candidate = text.slice(start, end + 1);
  }

  try {
    const parsed = JSON.parse(candidate);
    if (parsed && typeof parsed === 'object') {
      const score = Number(parsed.score200);
      return {
        score200: Number.isFinite(score) ? Math.max(0, Math.min(200, Math.round(score))) : null,
        cefr: typeof parsed.cefr === 'string' ? parsed.cefr : '',
        summary: typeof parsed.summary === 'string' ? parsed.summary : text,
        strengths: Array.isArray(parsed.strengths) ? parsed.strengths.filter(Boolean) : [],
        mistakes: Array.isArray(parsed.mistakes)
          ? parsed.mistakes.filter((m) => m && (m.original || m.corrected || m.explanation))
          : [],
        improvedSample: typeof parsed.improvedSample === 'string' ? parsed.improvedSample : '',
        studyTip: typeof parsed.studyTip === 'string' ? parsed.studyTip : '',
        raw: false
      };
    }
  } catch {
    // Fall back gracefully to raw text
  }

  return {
    score200: null,
    cefr: '',
    summary: text,
    strengths: [],
    mistakes: [],
    improvedSample: '',
    studyTip: '',
    raw: true
  };
}

export async function callGeminiApi({ apiKey, model = 'gemini-2.5-flash', payload, timeoutMs = 35000 }) {
  const cleanKey = String(apiKey || '').trim();
  if (!cleanKey) {
    throw new Error('Bạn chưa nhập Gemini API Key. Hãy mở tab Cài đặt để thêm key miễn phí từ Google AI Studio.');
  }
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(cleanKey)}`;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  let response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal
    });
  } catch (err) {
    if (err && err.name === 'AbortError') {
      throw new Error('Quá thời gian chờ AI phản hồi (35s). Vui lòng thử lại khi mạng ổn định hơn.');
    }
    throw new Error('Không thể kết nối tới Gemini API. Hãy kiểm tra Internet hoặc chuyển sang chế độ Offline.');
  } finally {
    clearTimeout(timer);
  }

  if (!response.ok) {
    if (response.status === 400) throw new Error('Yêu cầu không hợp lệ hoặc API key sai định dạng (HTTP 400).');
    if (response.status === 401 || response.status === 403) throw new Error('API key không hợp lệ hoặc chưa được cấp quyền (HTTP 401/403).');
    if (response.status === 404) throw new Error(`Model "${model}" chưa khả dụng. Hãy thử chọn "gemini-2.5-flash" hoặc "gemini-2.0-flash".`);
    if (response.status === 429) throw new Error('Đã chạm giới hạn lượt gọi miễn phí (HTTP 429). Hãy đợi vài chục giây rồi thử lại.');
    throw new Error(`Lỗi máy chủ Gemini (HTTP ${response.status}).`);
  }

  const data = await response.json();
  const parts = data?.candidates?.[0]?.content?.parts || [];
  const text = parts.map((p) => p.text || '').join('\n').trim();
  if (!text) {
    throw new Error('Gemini không trả về nội dung cho yêu cầu này. Hãy thử diễn đạt lại.');
  }
  return text;
}

export async function testGeminiConnection(apiKey, model = 'gemini-2.5-flash') {
  const payload = {
    contents: [{ role: 'user', parts: [{ text: 'Reply with exactly: OK' }] }],
    generationConfig: { temperature: 0, maxOutputTokens: 16 }
  };
  return callGeminiApi({ apiKey, model, payload, timeoutMs: 15000 });
}
