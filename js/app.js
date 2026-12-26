import { LISTENING_QUESTIONS } from './data/listening.js';
import { READING_QUESTIONS } from './data/reading.js';
import { SPEAKING_PROMPTS } from './data/speaking.js';
import { WRITING_PROMPTS } from './data/writing.js';
import { VOCAB_CARDS } from './data/vocabulary.js';
import { ROADMAP_DAYS, getRoadmapSummary } from './data/roadmap.js';
import {
  getActiveTarget,
  estimateSectionScore,
  analyzeWritingOffline,
  updateSrsCard,
  countWords,
  clampNumber
} from './core/scoring.js';
import {
  loadState,
  saveState,
  touchStudyStreak,
  exportProgressJson,
  importProgressJson,
  resetAllData,
  enqueueAiTask,
  listAiQueue,
  updateAiQueueItem,
  deleteAiQueueItem,
  clearGradedQueue
} from './core/storage.js';
import { speakText, speakDialogue, stopSpeaking, playBeep, VoiceRecorder, blobToBase64 } from './core/audio.js';
import {
  buildGeminiGradingPayload,
  buildGeminiExplainPayload,
  buildGeminiChatPayload,
  parseAiFeedback,
  callGeminiApi,
  testGeminiConnection
} from './core/ai.js';
import { renderDashboardView } from './ui/dashboard.js';
import { renderPracticeView } from './ui/practice.js';
import { renderVocabularyView } from './ui/vocabulary.js';
import { renderTutorView } from './ui/tutor.js';
import { renderSettingsView } from './ui/settings.js';

const ALL_LR = [...LISTENING_QUESTIONS, ...READING_QUESTIONS];
const LR_BY_ID = Object.fromEntries(ALL_LR.map((q) => [q.id, q]));
const SPEAK_BY_ID = Object.fromEntries(SPEAKING_PROMPTS.map((p) => [p.id, p]));
const WRITE_BY_ID = Object.fromEntries(WRITING_PROMPTS.map((p) => [p.id, p]));
const ROADMAP_BY_ID = Object.fromEntries(ROADMAP_DAYS.map((d) => [d.id, d]));

const NAV_ITEMS = [
  {
    id: 'dashboard',
    label: 'Tổng quan',
    icon: '<svg viewBox="0 0 24 24"><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6.5h-5V21H4a1 1 0 0 1-1-1z"/></svg>'
  },
  {
    id: 'practice',
    label: 'Luyện 4KN',
    icon: '<svg viewBox="0 0 24 24"><path d="M4 19.5V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v14.5"/><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M8 7h8M8 11h6"/></svg>'
  },
  {
    id: 'vocab',
    label: 'Từ vựng',
    icon: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 9h10M7 13h6"/></svg>'
  },
  {
    id: 'tutor',
    label: 'Gia sư AI',
    icon: '<svg viewBox="0 0 24 24"><path d="M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9z"/><path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z"/></svg>'
  },
  {
    id: 'settings',
    label: 'Cài đặt',
    icon: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>'
  }
];

function escHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const appState = loadState();
let queueCache = [];
let swStatusText = 'Đang khởi tạo';
let speakInterval = null;
let writeInterval = null;
let miniTestInterval = null;
const recorder = new VoiceRecorder();

const uiState = {
  view: 'dashboard',
  homeTab: 'overview',
  roadmapPhase: '',
  practiceTab: 'listening',
  listenPart: 'all',
  listenIndex: 0,
  listenRate: 1.0,
  showListenText: false,
  speakingNow: false,
  audioMsg: '',
  readPart: 'all',
  readIndex: 0,
  speakPart: 'all',
  speakIndex: 0,
  speakDrafts: {},
  speakFeedback: {},
  speakTimer: { phase: 'idle', remaining: 0, prepSec: 45, speakSec: 45 },
  isRecording: false,
  recError: '',
  recordedAudio: null,
  writePart: 'all',
  writeIndex: 0,
  writeDrafts: {},
  writeOfflineResult: {},
  writeFeedback: {},
  writeTimer: { promptId: '', remaining: 0, running: false },
  miniTest: null,
  errorRetries: {},
  aiExplanations: {},
  explainingId: '',
  gradingDirect: false,
  gradingQueue: false,
  gradingId: '',
  vocabTab: 'cards',
  vocabTheme: 'all',
  vocabIndex: 0,
  vocabFlipped: false,
  vocabQuiz: null,
  offlineSearch: '',
  chatDraft: '',
  chatBusy: false,
  showApiKey: false,
  testingKey: false,
  aiTestResult: null,
  openDetails: {}
};

function isAppOnline() {
  if (appState.profile.forceOffline) return false;
  if (typeof navigator !== 'undefined' && typeof navigator.onLine === 'boolean') {
    return navigator.onLine;
  }
  return true;
}

function computeScores() {
  const answers = appState.progress.lrAnswers || {};
  let lCorrect = 0; let lTotal = 0;
  let rCorrect = 0; let rTotal = 0;
  LISTENING_QUESTIONS.forEach((q) => {
    if (answers[q.id] !== undefined) {
      lTotal += 1;
      if (answers[q.id] === q.answer) lCorrect += 1;
    }
  });
  READING_QUESTIONS.forEach((q) => {
    if (answers[q.id] !== undefined) {
      rTotal += 1;
      if (answers[q.id] === q.answer) rCorrect += 1;
    }
  });

  const lastTest = (appState.progress.miniTestHistory || [])[0];
  const listening = lTotal > 0 ? estimateSectionScore(lCorrect, lTotal) : (lastTest?.listenScore || 0);
  const reading = rTotal > 0 ? estimateSectionScore(rCorrect, rTotal) : (lastTest?.readScore || 0);

  const sVals = Object.values(appState.progress.speakingScores || {}).filter((n) => Number(n) > 0);
  const wVals = Object.values(appState.progress.writingScores || {}).filter((n) => Number(n) > 0);
  const speaking = sVals.length ? Math.round(sVals.reduce((a, b) => a + b, 0) / sVals.length) : 0;
  const writing = wVals.length ? Math.round(wVals.reduce((a, b) => a + b, 0) / wVals.length) : 0;

  return { listening, reading, speaking, writing };
}

function showToast(msg, tone = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const el = document.createElement('div');
  el.className = `toast ${tone === 'ok' ? 'is-ok' : tone === 'warn' ? 'is-warn' : tone === 'err' ? 'is-err' : ''}`;
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => {
    el.remove();
  }, 3000);
}

function renderApp() {
  const root = document.getElementById('app');
  if (!root) return;
  root.setAttribute('data-theme', appState.profile.theme === 'dark' ? 'dark' : 'light');

  const online = isAppOnline();
  const pendingCount = queueCache.filter((q) => q.status === 'pending').length;
  const scores = computeScores();
  const ctx = {
    state: appState,
    ui: uiState,
    scores,
    queueItems: queueCache,
    isOnline: online,
    swStatus: swStatusText,
    esc: escHtml
  };

  let viewHtml = '';
  if (uiState.view === 'dashboard') viewHtml = renderDashboardView(ctx);
  else if (uiState.view === 'practice') viewHtml = renderPracticeView(ctx);
  else if (uiState.view === 'vocab') viewHtml = renderVocabularyView(ctx);
  else if (uiState.view === 'tutor') viewHtml = renderTutorView(ctx);
  else viewHtml = renderSettingsView(ctx);

  root.innerHTML = `
    <header class="topbar">
      <div class="brand">
        <div class="brand-mark">DUT</div>
        <div class="brand-text">
          <div class="brand-title">DUT TOEIC 4 Kỹ Năng</div>
          <div class="brand-sub">Chuẩn đầu ra B1 / B2</div>
        </div>
      </div>
      <div class="topbar-actions">
        ${pendingCount > 0 ? `<button type="button" class="queue-pill tabular" data-action="nav" data-view="tutor">AI: ${pendingCount}</button>` : ''}
        <button type="button" class="status-pill ${online ? '' : 'is-offline'}" data-action="toggle-offline" title="Chạm để bật/tắt chế độ Offline">
          <span class="status-dot"></span>
          <span>${online ? 'Online' : 'Offline'}</span>
        </button>
      </div>
    </header>

    <div class="main-layout">
      <aside class="nav-rail" aria-label="Điều hướng chính">
        <div class="brand">
          <div class="brand-mark">DUT</div>
          <div class="brand-text">
            <div class="brand-title">DUT TOEIC 4 KN</div>
            <div class="brand-sub">ĐH Bách khoa Đà Nẵng</div>
          </div>
        </div>

        <nav class="rail-list">
          ${NAV_ITEMS.map((item) => `
            <button type="button" class="rail-btn ${uiState.view === item.id ? 'is-active' : ''}" data-action="nav" data-view="${item.id}">
              ${item.icon}
              <span>${item.label}</span>
              ${item.id === 'tutor' && pendingCount > 0 ? `<span class="rail-badge tabular">${pendingCount}</span>` : ''}
            </button>
          `).join('')}
        </nav>

        <div class="rail-footer">
          <button type="button" class="status-pill ${online ? '' : 'is-offline'}" style="justify-content:center;width:100%;" data-action="toggle-offline">
            <span class="status-dot"></span>
            <span>${online ? 'Online • AI sẵn sàng' : 'Offline • Lưu cục bộ'}</span>
          </button>
          <button type="button" class="btn btn-sm btn-block" data-action="toggle-theme-btn">
            ${appState.profile.theme === 'dark' ? 'Chế độ Sáng' : 'Chế độ Tối'}
          </button>
        </div>
      </aside>

      <main class="main-content" id="main-content">
        ${viewHtml}
      </main>
    </div>

    <nav class="bottom-nav" aria-label="Thanh điều hướng dưới">
      ${NAV_ITEMS.map((item) => `
        <button type="button" class="nav-tab ${uiState.view === item.id ? 'is-active' : ''}" data-action="nav" data-view="${item.id}">
          ${item.icon}
          <span>${item.label}</span>
          ${item.id === 'tutor' && pendingCount > 0 ? `<span class="nav-badge tabular">${pendingCount}</span>` : ''}
        </button>
      `).join('')}
    </nav>

    <div class="toast-container" id="toast-container" aria-live="polite"></div>
  `;

  if (uiState.view === 'tutor') {
    const log = document.getElementById('chat-log');
    if (log) log.scrollTop = log.scrollHeight;
  }
}

function clearSpeakTimer() {
  if (speakInterval) { clearInterval(speakInterval); speakInterval = null; }
  uiState.speakTimer.phase = 'idle';
}

function clearWriteTimer() {
  if (writeInterval) { clearInterval(writeInterval); writeInterval = null; }
  uiState.writeTimer.running = false;
}

function clearMiniTestTimer() {
  if (miniTestInterval) { clearInterval(miniTestInterval); miniTestInterval = null; }
}

function playListeningQuestion(q) {
  uiState.audioMsg = '';
  uiState.speakingNow = true;
  renderApp();
  const rate = uiState.listenRate || 1.0;

  const done = () => { uiState.speakingNow = false; renderApp(); };
  const fail = (m) => { uiState.speakingNow = false; uiState.audioMsg = m; renderApp(); };

  if (q.part === 1) {
    const text = q.options.map((o, i) => `${['A', 'B', 'C', 'D'][i]}. ${o}.`).join(' ');
    speakText(text, { rate, onEnd: done, onError: fail });
  } else if (q.part === 2) {
    const opts = q.options.map((o, i) => `${['A', 'B', 'C'][i]}. ${o}.`).join(' ');
    speakText(`${q.audioText} ... ${opts}`, { rate, onEnd: done, onError: fail });
  } else if (q.part === 3 && Array.isArray(q.dialogueLines)) {
    speakDialogue(q.dialogueLines, { rate, onEnd: done, onError: fail });
  } else {
    speakText(q.audioText || q.transcript || '', { rate, onEnd: done, onError: fail });
  }
}

function buildMiniTestQuestions() {
  const pick = (arr, n) => arr.slice(0, n);
  return [
    ...pick(LISTENING_QUESTIONS.filter((q) => q.part === 1), 2),
    ...pick(LISTENING_QUESTIONS.filter((q) => q.part === 2), 2),
    ...pick(LISTENING_QUESTIONS.filter((q) => q.part === 3), 2),
    ...pick(LISTENING_QUESTIONS.filter((q) => q.part === 4), 2),
    ...pick(READING_QUESTIONS.filter((q) => q.part === 5), 4),
    ...pick(READING_QUESTIONS.filter((q) => q.part === 6), 2),
    ...pick(READING_QUESTIONS.filter((q) => q.part === 7), 2)
  ];
}

function submitMiniTest() {
  const mt = uiState.miniTest;
  if (!mt || mt.result) return;
  clearMiniTestTimer();
  let lCorrect = 0; let lTotal = 0;
  let rCorrect = 0; let rTotal = 0;

  mt.questions.forEach((q) => {
    const choice = mt.answers[q.id];
    const isRight = choice === q.answer;
    if (q.part <= 4) { lTotal += 1; if (isRight) lCorrect += 1; }
    else { rTotal += 1; if (isRight) rCorrect += 1; }
    if (choice !== undefined) {
      appState.progress.lrAnswers[q.id] = choice;
      if (!isRight && !appState.progress.errorIds.includes(q.id)) {
        appState.progress.errorIds.push(q.id);
      }
    }
  });

  const listenScore = estimateSectionScore(lCorrect, lTotal);
  const readScore = estimateSectionScore(rCorrect, rTotal);
  const totalScore = listenScore + readScore;
  const target = getActiveTarget(appState.profile);
  const passed = totalScore >= target.lr;
  const dateLabel = new Date().toLocaleDateString('vi-VN');

  const result = { totalScore, listenScore, readScore, lCorrect, lTotal, rCorrect, rTotal, targetLr: target.lr, passed, dateLabel };
  mt.result = result;
  appState.progress.miniTestHistory.unshift(result);
  appState.progress.miniTestHistory = appState.progress.miniTestHistory.slice(0, 15);
  touchStudyStreak(appState, 'lr');
  renderApp();
  showToast(`Hoàn thành Mini-Test: ${totalScore}/990`, passed ? 'ok' : 'info');
}

function startVocabQuiz() {
  const pool = [...VOCAB_CARDS].sort(() => Math.random() - 0.5);
  const chosen = pool.slice(0, 8);
  const items = chosen.map((card) => {
    const distractors = VOCAB_CARDS
      .filter((c) => c.id !== card.id)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3)
      .map((c) => c.meaningVi);
    const options = [...distractors, card.meaningVi].sort(() => Math.random() - 0.5);
    return {
      word: card.word,
      ipa: card.ipa,
      pos: card.pos,
      example: card.example,
      exampleVi: card.exampleVi,
      options,
      answer: options.indexOf(card.meaningVi)
    };
  });
  uiState.vocabQuiz = { items, index: 0, score: 0, selected: null, finished: false };
  renderApp();
}

async function gradeQueueItemById(id) {
  const item = queueCache.find((q) => q.id === id);
  if (!item) return;
  if (!isAppOnline()) {
    showToast('Đang Offline — chưa thể gọi AI.', 'warn');
    return;
  }
  const apiKey = (appState.profile.apiKey || '').trim();
  if (!apiKey) {
    showToast('Hãy nhập Gemini API Key ở Cài đặt.', 'warn');
    return;
  }
  uiState.gradingId = id;
  renderApp();
  try {
    let audioBase64 = '';
    if (item.audioBlob) {
      audioBase64 = await blobToBase64(item.audioBlob);
    }
    const target = getActiveTarget(appState.profile);
    const payload = buildGeminiGradingPayload({
      skill: item.skill,
      promptData: item.promptData,
      userText: item.userText,
      audioBase64,
      audioMimeType: item.audioMimeType,
      targetLevel: target.cefr
    });
    const raw = await callGeminiApi({ apiKey, model: appState.profile.aiModel, payload });
    const feedback = parseAiFeedback(raw);
    await updateAiQueueItem(id, { status: 'graded', feedback, errorMsg: '' });
    if (feedback.score200 !== null) {
      if (item.skill === 'speaking') appState.progress.speakingScores[item.promptId] = feedback.score200;
      else appState.progress.writingScores[item.promptId] = feedback.score200;
      touchStudyStreak(appState, 'sw');
    }
    queueCache = await listAiQueue();
    showToast(`Đã chấm xong: ${item.promptTitle}`, 'ok');
  } catch (err) {
    await updateAiQueueItem(id, { errorMsg: err.message || 'Lỗi khi chấm bài.' });
    queueCache = await listAiQueue();
    showToast(err.message || 'Lỗi khi chấm AI.', 'err');
  } finally {
    uiState.gradingId = '';
    renderApp();
  }
}

async function gradeDirect(skill, promptObj, userText, audioObj) {
  if (!isAppOnline()) {
    showToast('Đang Offline — hãy lưu vào Hàng đợi AI.', 'warn');
    return;
  }
  const apiKey = (appState.profile.apiKey || '').trim();
  if (!apiKey) {
    showToast('Hãy nhập Gemini API Key ở Cài đặt.', 'warn');
    return;
  }
  if (!userText && !audioObj) {
    showToast(skill === 'speaking' ? 'Hãy ghi âm giọng nói hoặc nhập ghi chú trước.' : 'Hãy viết bài trước khi nhờ AI chấm.', 'warn');
    return;
  }
  uiState.gradingDirect = true;
  renderApp();
  try {
    let audioBase64 = '';
    if (audioObj?.blob) audioBase64 = await blobToBase64(audioObj.blob);
    const target = getActiveTarget(appState.profile);
    const payload = buildGeminiGradingPayload({
      skill,
      promptData: promptObj,
      userText,
      audioBase64,
      audioMimeType: audioObj?.mimeType || '',
      targetLevel: target.cefr
    });
    const raw = await callGeminiApi({ apiKey, model: appState.profile.aiModel, payload });
    const feedback = parseAiFeedback(raw);
    if (skill === 'speaking') {
      uiState.speakFeedback[promptObj.id] = feedback;
      if (feedback.score200 !== null) appState.progress.speakingScores[promptObj.id] = feedback.score200;
    } else {
      uiState.writeFeedback[promptObj.id] = feedback;
      if (feedback.score200 !== null) appState.progress.writingScores[promptObj.id] = feedback.score200;
    }
    touchStudyStreak(appState, 'sw');
    showToast('AI đã chấm & sửa xong bài làm!', 'ok');
  } catch (err) {
    showToast(err.message || 'Lỗi khi gọi Gemini AI.', 'err');
  } finally {
    uiState.gradingDirect = false;
    renderApp();
  }
}

async function sendChatMessage(text) {
  const clean = String(text || '').trim();
  if (!clean) return;
  if (!isAppOnline()) {
    showToast('Đang Offline — chưa thể chat với AI.', 'warn');
    return;
  }
  const apiKey = (appState.profile.apiKey || '').trim();
  if (!apiKey) {
    showToast('Hãy nhập Gemini API Key ở Cài đặt.', 'warn');
    return;
  }
  appState.chatHistory.push({ id: `u_${Date.now()}`, role: 'user', text: clean, ts: Date.now() });
  uiState.chatDraft = '';
  uiState.chatBusy = true;
  saveState(appState);
  renderApp();

  try {
    const target = getActiveTarget(appState.profile);
    const payload = buildGeminiChatPayload({
      history: appState.chatHistory.slice(0, -1),
      message: clean,
      targetLabel: `${target.name} (L&R ${target.lr}, S ${target.speaking}, W ${target.writing})`
    });
    const reply = await callGeminiApi({ apiKey, model: appState.profile.aiModel, payload });
    appState.chatHistory.push({ id: `a_${Date.now()}`, role: 'assistant', text: reply, ts: Date.now() });
    appState.chatHistory = appState.chatHistory.slice(-40);
    saveState(appState);
  } catch (err) {
    appState.chatHistory.push({ id: `e_${Date.now()}`, role: 'assistant', text: `Không gửi được tới AI: ${err.message}`, ts: Date.now() });
    showToast(err.message || 'Lỗi chat AI.', 'err');
  } finally {
    uiState.chatBusy = false;
    renderApp();
  }
}

function handleAction(action, el) {
  switch (action) {
    case 'nav':
      stopSpeaking();
      uiState.view = el.dataset.view || 'dashboard';
      if (el.dataset.sub) uiState.practiceTab = el.dataset.sub;
      renderApp();
      window.scrollTo({ top: 0, behavior: 'instant' });
      break;

    case 'home-tab':
      uiState.homeTab = el.dataset.tab === 'roadmap' ? 'roadmap' : 'overview';
      renderApp();
      window.scrollTo({ top: 0, behavior: 'instant' });
      break;

    case 'roadmap-phase':
      uiState.roadmapPhase = el.dataset.phase || '';
      renderApp();
      break;

    case 'roadmap-toggle': {
      const id = el.dataset.id;
      const day = ROADMAP_BY_ID[id];
      if (!day) break;
      if (!appState.progress.roadmapDone || typeof appState.progress.roadmapDone !== 'object') {
        appState.progress.roadmapDone = {};
      }
      if (appState.progress.roadmapDone[id]) {
        delete appState.progress.roadmapDone[id];
        saveState(appState);
        showToast(`Đã bỏ đánh dấu Ngày ${day.dayNumber}.`, 'info');
      } else {
        appState.progress.roadmapDone[id] = Date.now();
        touchStudyStreak(appState);
        const summary = getRoadmapSummary(appState.progress.roadmapDone);
        uiState.roadmapPhase = summary.currentPhaseId;
        showToast(
          summary.allCompleted
            ? 'Xuất sắc! Bạn đã hoàn thành trọn vẹn lộ trình 12 tuần!'
            : `Tuyệt vời! Đã xong Ngày ${day.dayNumber} — sẵn sàng sang Ngày ${summary.currentDay.dayNumber}.`,
          'ok'
        );
      }
      renderApp();
      break;
    }

    case 'roadmap-launch': {
      stopSpeaking();
      const targetView = el.dataset.view || 'dashboard';
      uiState.view = targetView;
      if (targetView === 'dashboard') {
        uiState.homeTab = 'overview';
      } else if (targetView === 'practice') {
        const sub = el.dataset.sub || 'listening';
        uiState.practiceTab = sub;
        if (sub === 'listening') {
          if (el.dataset.part) uiState.listenPart = el.dataset.part;
          if (el.dataset.rate) uiState.listenRate = Number(el.dataset.rate) || 1.0;
          uiState.listenIndex = 0;
          uiState.showListenText = false;
        } else if (sub === 'reading') {
          if (el.dataset.part) uiState.readPart = el.dataset.part;
          uiState.readIndex = 0;
        } else if (sub === 'speaking') {
          if (el.dataset.part) uiState.speakPart = el.dataset.part;
          uiState.speakIndex = 0;
        } else if (sub === 'writing') {
          if (el.dataset.part) uiState.writePart = el.dataset.part;
          uiState.writeIndex = 0;
        }
      } else if (targetView === 'vocab') {
        if (el.dataset.vocabTab) uiState.vocabTab = el.dataset.vocabTab;
        if (el.dataset.theme) {
          uiState.vocabTheme = el.dataset.theme;
          uiState.vocabIndex = 0;
          uiState.vocabFlipped = false;
        }
      }
      renderApp();
      window.scrollTo({ top: 0, behavior: 'instant' });
      break;
    }

    case 'roadmap-ask-ai': {
      const day = ROADMAP_BY_ID[el.dataset.id];
      if (!day) break;
      const promptMsg = `Tôi đang mất gốc và học Ngày ${day.dayNumber} (Tuần ${day.week}): "${day.title}". Nội dung: ${day.tasks.join(' ')} Hãy giải thích dễ hiểu từng bước và cho 2 ví dụ ngắn để tôi làm bài hôm nay.`;
      uiState.view = 'tutor';
      uiState.chatDraft = promptMsg;
      renderApp();
      window.scrollTo({ top: 0, behavior: 'instant' });
      const apiKey = (appState.profile.apiKey || '').trim();
      if (isAppOnline() && apiKey) {
        sendChatMessage(promptMsg);
      } else {
        showToast('Đã soạn sẵn câu hỏi cho Ngày ' + day.dayNumber + ' — bật Online & API Key để gửi.', 'info');
      }
      break;
    }

    case 'set-track':
    case 'apply-preset': {
      const track = el.dataset.track === 'clc' ? 'clc' : 'dai_tra';
      appState.profile.track = track;
      appState.profile.customTarget = null;
      saveState(appState);
      renderApp();
      showToast(`Đã chuyển mục tiêu: ${track === 'clc' ? 'CLC (B2 – 600)' : 'Đại trà (B1 – 450)'}`, 'ok');
      break;
    }

    case 'toggle-offline':
      appState.profile.forceOffline = !appState.profile.forceOffline;
      saveState(appState);
      renderApp();
      showToast(appState.profile.forceOffline ? 'Đã bật chế độ Offline' : 'Đã trở lại chế độ Online', appState.profile.forceOffline ? 'warn' : 'ok');
      break;

    case 'toggle-theme-btn':
      appState.profile.theme = appState.profile.theme === 'dark' ? 'light' : 'dark';
      saveState(appState);
      renderApp();
      break;

    case 'practice-tab':
      stopSpeaking();
      uiState.practiceTab = el.dataset.tab;
      renderApp();
      break;

    case 'listen-part':
      stopSpeaking();
      uiState.listenPart = el.dataset.part;
      uiState.listenIndex = 0;
      uiState.showListenText = false;
      renderApp();
      break;
    case 'listen-nav':
      stopSpeaking();
      uiState.listenIndex = Math.max(0, uiState.listenIndex + Number(el.dataset.delta || 0));
      uiState.showListenText = false;
      renderApp();
      break;
    case 'listen-rate':
      uiState.listenRate = Number(el.dataset.rate) || 1.0;
      renderApp();
      break;
    case 'listen-toggle-text':
      uiState.showListenText = !uiState.showListenText;
      renderApp();
      break;
    case 'listen-play': {
      const q = LR_BY_ID[el.dataset.id];
      if (q) playListeningQuestion(q);
      break;
    }
    case 'listen-stop':
      stopSpeaking();
      uiState.speakingNow = false;
      renderApp();
      break;

    case 'read-part':
      uiState.readPart = el.dataset.part;
      uiState.readIndex = 0;
      renderApp();
      break;
    case 'read-nav':
      uiState.readIndex = Math.max(0, uiState.readIndex + Number(el.dataset.delta || 0));
      renderApp();
      break;

    case 'lr-answer': {
      const q = LR_BY_ID[el.dataset.id];
      if (!q) break;
      const idx = Number(el.dataset.idx);
      appState.progress.lrAnswers[q.id] = idx;
      if (idx !== q.answer) {
        if (!appState.progress.errorIds.includes(q.id)) appState.progress.errorIds.push(q.id);
      } else {
        appState.progress.errorIds = appState.progress.errorIds.filter((id) => id !== q.id);
      }
      touchStudyStreak(appState, 'lr');
      renderApp();
      break;
    }

    case 'err-retry': {
      const q = LR_BY_ID[el.dataset.id];
      if (!q) break;
      const idx = Number(el.dataset.idx);
      uiState.errorRetries[q.id] = idx;
      if (idx === q.answer) {
        appState.progress.lrAnswers[q.id] = idx;
        showToast('Đúng rồi! Đã gỡ khỏi Sổ lỗi sai.', 'ok');
        setTimeout(() => {
          appState.progress.errorIds = appState.progress.errorIds.filter((id) => id !== q.id);
          delete uiState.errorRetries[q.id];
          saveState(appState);
          renderApp();
        }, 1200);
      }
      renderApp();
      break;
    }

    case 'ai-explain': {
      const q = LR_BY_ID[el.dataset.id];
      if (!q) break;
      const apiKey = (appState.profile.apiKey || '').trim();
      if (!isAppOnline() || !apiKey) {
        showToast('Cần Online và Gemini API Key để giải thích sâu.', 'warn');
        break;
      }
      uiState.explainingId = q.id;
      renderApp();
      const target = getActiveTarget(appState.profile);
      const payload = buildGeminiExplainPayload({
        question: q,
        userChoiceIndex: appState.progress.lrAnswers[q.id],
        targetLevel: target.cefr
      });
      callGeminiApi({ apiKey, model: appState.profile.aiModel, payload })
        .then((text) => { uiState.aiExplanations[q.id] = text; })
        .catch((err) => { showToast(err.message, 'err'); })
        .finally(() => { uiState.explainingId = ''; renderApp(); });
      break;
    }

    /* Speaking */
    case 'speak-part':
      clearSpeakTimer();
      uiState.speakPart = el.dataset.part;
      uiState.speakIndex = 0;
      renderApp();
      break;
    case 'speak-nav':
      clearSpeakTimer();
      uiState.speakIndex = Math.max(0, uiState.speakIndex + Number(el.dataset.delta || 0));
      renderApp();
      break;
    case 'speak-timer-start': {
      clearSpeakTimer();
      const prep = Number(el.dataset.prep) || 45;
      const spk = Number(el.dataset.speak) || 30;
      uiState.speakTimer = { phase: 'prep', remaining: prep, prepSec: prep, speakSec: spk };
      renderApp();
      speakInterval = setInterval(() => {
        uiState.speakTimer.remaining -= 1;
        if (uiState.speakTimer.remaining <= 0) {
          if (uiState.speakTimer.phase === 'prep') {
            playBeep(920, 180);
            uiState.speakTimer.phase = 'speak';
            uiState.speakTimer.remaining = uiState.speakTimer.speakSec;
            renderApp();
          } else {
            playBeep(660, 240);
            clearSpeakTimer();
            renderApp();
            showToast('Hết giờ trả lời!', 'info');
          }
          return;
        }
        const readout = document.getElementById('speak-timer-val');
        if (readout) {
          const r = uiState.speakTimer.remaining;
          readout.textContent = `${String(Math.floor(r / 60)).padStart(2, '0')}:${String(r % 60).padStart(2, '0')}`;
        }
      }, 1000);
      break;
    }
    case 'speak-timer-stop':
      clearSpeakTimer();
      renderApp();
      break;
    case 'speak-rec-start': {
      uiState.recError = '';
      recorder.start()
        .then(() => { uiState.isRecording = true; renderApp(); })
        .catch((err) => { uiState.recError = err.message; uiState.isRecording = false; renderApp(); });
      break;
    }
    case 'speak-rec-stop': {
      const promptId = el.dataset.id;
      recorder.stop()
        .then(({ blob, mimeType, durationSec }) => {
          if (uiState.recordedAudio?.url) {
            try { URL.revokeObjectURL(uiState.recordedAudio.url); } catch {}
          }
          uiState.recordedAudio = { promptId, blob, mimeType, durationSec, url: URL.createObjectURL(blob) };
          uiState.isRecording = false;
          touchStudyStreak(appState, 'sw');
          showToast(`Đã lưu bản ghi âm (${durationSec}s)`, 'ok');
          renderApp();
        })
        .catch((err) => { uiState.recError = err.message; uiState.isRecording = false; renderApp(); });
      break;
    }
    case 'speak-ai-grade': {
      const p = SPEAK_BY_ID[el.dataset.id];
      if (!p) break;
      const audioObj = uiState.recordedAudio?.promptId === p.id ? uiState.recordedAudio : null;
      gradeDirect('speaking', p, uiState.speakDrafts[p.id] || '', audioObj);
      break;
    }
    case 'speak-queue': {
      const p = SPEAK_BY_ID[el.dataset.id];
      if (!p) break;
      const audioObj = uiState.recordedAudio?.promptId === p.id ? uiState.recordedAudio : null;
      const text = (uiState.speakDrafts[p.id] || '').trim();
      if (!text && !audioObj) {
        showToast('Hãy ghi âm hoặc ghi vài ý trước khi lưu vào Hàng đợi AI.', 'warn');
        break;
      }
      enqueueAiTask({
        skill: 'speaking',
        promptId: p.id,
        promptTitle: p.title,
        promptData: p,
        userText: text,
        audioBlob: audioObj?.blob || null,
        audioMimeType: audioObj?.mimeType || '',
        audioDurationSec: audioObj?.durationSec || 0
      }).then(async () => {
        queueCache = await listAiQueue();
        touchStudyStreak(appState, 'sw');
        showToast('Đã thêm bài Nói vào Hàng đợi chờ AI!', 'ok');
        renderApp();
      });
      break;
    }

    /* Writing */
    case 'write-part':
      clearWriteTimer();
      uiState.writePart = el.dataset.part;
      uiState.writeIndex = 0;
      renderApp();
      break;
    case 'write-nav':
      clearWriteTimer();
      uiState.writeIndex = Math.max(0, uiState.writeIndex + Number(el.dataset.delta || 0));
      renderApp();
      break;
    case 'write-timer-toggle': {
      const id = el.dataset.id;
      const mins = Number(el.dataset.min) || 10;
      if (uiState.writeTimer.running && uiState.writeTimer.promptId === id) {
        clearWriteTimer();
        renderApp();
      } else {
        clearWriteTimer();
        uiState.writeTimer = {
          promptId: id,
          remaining: uiState.writeTimer.promptId === id && uiState.writeTimer.remaining > 0 ? uiState.writeTimer.remaining : mins * 60,
          running: true
        };
        renderApp();
        writeInterval = setInterval(() => {
          uiState.writeTimer.remaining -= 1;
          if (uiState.writeTimer.remaining <= 0) {
            playBeep(700, 220);
            clearWriteTimer();
            renderApp();
            showToast('Hết giờ làm bài Viết!', 'info');
            return;
          }
          const badge = document.getElementById('write-timer-val');
          if (badge) {
            const r = uiState.writeTimer.remaining;
            badge.textContent = `${String(Math.floor(r / 60)).padStart(2, '0')}:${String(r % 60).padStart(2, '0')}`;
          }
        }, 1000);
      }
      break;
    }
    case 'write-check-offline': {
      const p = WRITE_BY_ID[el.dataset.id];
      if (!p) break;
      const res = analyzeWritingOffline(p, uiState.writeDrafts[p.id] || '');
      uiState.writeOfflineResult[p.id] = res;
      if (res.estimated200 > 0) {
        appState.progress.writingScores[p.id] = Math.max(appState.progress.writingScores[p.id] || 0, Math.round(res.estimated200 * 0.8));
      }
      touchStudyStreak(appState, 'sw');
      renderApp();
      break;
    }
    case 'write-ai-grade': {
      const p = WRITE_BY_ID[el.dataset.id];
      if (!p) break;
      gradeDirect('writing', p, uiState.writeDrafts[p.id] || '', null);
      break;
    }
    case 'write-queue': {
      const p = WRITE_BY_ID[el.dataset.id];
      if (!p) break;
      const text = (uiState.writeDrafts[p.id] || '').trim();
      if (!text) {
        showToast('Bạn chưa nhập bài viết để lưu.', 'warn');
        break;
      }
      enqueueAiTask({
        skill: 'writing',
        promptId: p.id,
        promptTitle: p.title,
        promptData: p,
        userText: text
      }).then(async () => {
        queueCache = await listAiQueue();
        touchStudyStreak(appState, 'sw');
        showToast('Đã lưu bài Viết vào Hàng đợi chờ AI!', 'ok');
        renderApp();
      });
      break;
    }

    /* Mini-Test */
    case 'mt-start':
      clearMiniTestTimer();
      uiState.miniTest = { questions: buildMiniTestQuestions(), answers: {}, remaining: 15 * 60, result: null };
      renderApp();
      miniTestInterval = setInterval(() => {
        if (!uiState.miniTest || uiState.miniTest.result) { clearMiniTestTimer(); return; }
        uiState.miniTest.remaining -= 1;
        if (uiState.miniTest.remaining <= 0) {
          submitMiniTest();
          return;
        }
        const badge = document.getElementById('mt-timer-val');
        if (badge) {
          const r = uiState.miniTest.remaining;
          badge.textContent = `${String(Math.floor(r / 60)).padStart(2, '0')}:${String(r % 60).padStart(2, '0')}`;
        }
      }, 1000);
      break;
    case 'mt-pick':
      if (uiState.miniTest && !uiState.miniTest.result) {
        uiState.miniTest.answers[el.dataset.id] = Number(el.dataset.idx);
        renderApp();
      }
      break;
    case 'mt-submit':
      submitMiniTest();
      break;

    /* Vocabulary */
    case 'vocab-tab':
      uiState.vocabTab = el.dataset.tab;
      renderApp();
      break;
    case 'vocab-theme':
      uiState.vocabTheme = el.dataset.theme;
      uiState.vocabIndex = 0;
      uiState.vocabFlipped = false;
      renderApp();
      break;
    case 'vocab-flip':
      uiState.vocabFlipped = !uiState.vocabFlipped;
      renderApp();
      break;
    case 'vocab-speak':
      speakText(el.dataset.text || '', { rate: Number(el.dataset.rate) || 0.95 });
      break;
    case 'vocab-nav':
      uiState.vocabIndex = Math.max(0, uiState.vocabIndex + Number(el.dataset.delta || 0));
      uiState.vocabFlipped = false;
      renderApp();
      break;
    case 'vocab-rate': {
      const id = el.dataset.id;
      const rating = el.dataset.rating;
      appState.progress.srs[id] = updateSrsCard(appState.progress.srs[id], rating);
      touchStudyStreak(appState, 'vocab');
      const list = uiState.vocabTheme === 'all' ? VOCAB_CARDS : VOCAB_CARDS.filter((c) => c.theme === uiState.vocabTheme);
      uiState.vocabIndex = (uiState.vocabIndex + 1) % list.length;
      uiState.vocabFlipped = false;
      showToast(rating === 'easy' ? 'Đã đánh dấu Đã thuộc' : rating === 'good' ? 'Sẽ nhắc ôn lại sau 1–3 ngày' : 'Sẽ nhắc lại sau 10 phút', 'ok');
      renderApp();
      break;
    }
    case 'vquiz-start':
      startVocabQuiz();
      break;
    case 'vquiz-pick': {
      const quiz = uiState.vocabQuiz;
      if (!quiz || quiz.selected !== null) break;
      const idx = Number(el.dataset.idx);
      quiz.selected = idx;
      if (idx === quiz.items[quiz.index].answer) quiz.score += 1;
      touchStudyStreak(appState, 'vocab');
      renderApp();
      break;
    }
    case 'vquiz-next': {
      const quiz = uiState.vocabQuiz;
      if (!quiz) break;
      if (quiz.index >= quiz.items.length - 1) quiz.finished = true;
      else { quiz.index += 1; quiz.selected = null; }
      renderApp();
      break;
    }

    /* Tutor & Queue */
    case 'queue-grade-one':
      gradeQueueItemById(el.dataset.id);
      break;
    case 'queue-grade-all': {
      const pending = queueCache.filter((q) => q.status === 'pending');
      if (!pending.length) break;
      uiState.gradingQueue = true;
      renderApp();
      (async () => {
        for (const item of pending) {
          await gradeQueueItemById(item.id);
        }
        uiState.gradingQueue = false;
        renderApp();
      })();
      break;
    }
    case 'queue-play': {
      const item = queueCache.find((q) => q.id === el.dataset.id);
      if (item?.audioBlob) {
        const url = URL.createObjectURL(item.audioBlob);
        const audio = new Audio(url);
        audio.play().catch(() => showToast('Không phát được âm thanh.', 'warn'));
        audio.onended = () => URL.revokeObjectURL(url);
      }
      break;
    }
    case 'queue-delete':
      deleteAiQueueItem(el.dataset.id).then(async () => {
        queueCache = await listAiQueue();
        renderApp();
      });
      break;
    case 'queue-clear-graded':
      clearGradedQueue().then(async (n) => {
        queueCache = await listAiQueue();
        showToast(`Đã dọn ${n} bài đã chấm.`, 'ok');
        renderApp();
      });
      break;
    case 'chat-quick':
      sendChatMessage(el.dataset.msg || '');
      break;
    case 'chat-clear':
      appState.chatHistory = [];
      saveState(appState);
      renderApp();
      break;

    /* Settings */
    case 'toggle-show-key':
      uiState.showApiKey = !uiState.showApiKey;
      renderApp();
      break;
    case 'save-ai-settings': {
      const keyInput = document.getElementById('ai-key-input');
      const modelSelect = document.getElementById('ai-model-select');
      appState.profile.apiKey = keyInput ? keyInput.value.trim() : appState.profile.apiKey;
      appState.profile.aiModel = modelSelect ? modelSelect.value : 'gemini-2.5-flash';
      saveState(appState);
      uiState.aiTestResult = null;
      showToast('Đã lưu cấu hình Gemini AI!', 'ok');
      renderApp();
      break;
    }
    case 'test-ai-key': {
      const keyInput = document.getElementById('ai-key-input');
      const modelSelect = document.getElementById('ai-model-select');
      const apiKey = keyInput ? keyInput.value.trim() : appState.profile.apiKey;
      const model = modelSelect ? modelSelect.value : appState.profile.aiModel;
      appState.profile.apiKey = apiKey;
      appState.profile.aiModel = model;
      saveState(appState);
      uiState.testingKey = true;
      uiState.aiTestResult = null;
      renderApp();
      testGeminiConnection(apiKey, model)
        .then(() => { uiState.aiTestResult = { ok: true, msg: 'Kết nối Gemini thành công! Gia sư AI đã sẵn sàng.' }; })
        .catch((err) => { uiState.aiTestResult = { ok: false, msg: err.message }; })
        .finally(() => { uiState.testingKey = false; renderApp(); });
      break;
    }
    case 'save-targets': {
      const lr = document.getElementById('target-lr')?.value;
      const s = document.getElementById('target-s')?.value;
      const w = document.getElementById('target-w')?.value;
      const examDate = document.getElementById('exam-date-input')?.value || '';
      appState.profile.customTarget = {
        lr: clampNumber(lr, 10, 990, 450),
        speaking: clampNumber(s, 0, 200, 120),
        writing: clampNumber(w, 0, 200, 120)
      };
      appState.profile.examDate = examDate;
      saveState(appState);
      showToast('Đã lưu mục tiêu & ngày thi!', 'ok');
      renderApp();
      break;
    }
    case 'reset-targets':
      appState.profile.customTarget = null;
      saveState(appState);
      showToast('Đã đặt lại theo chuẩn mặc định.', 'ok');
      renderApp();
      break;
    case 'export-data': {
      const dataStr = exportProgressJson(appState);
      const blob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `dut-toeic-backup-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 500);
      showToast('Đã xuất file sao lưu JSON.', 'ok');
      break;
    }
    case 'reset-all-data': {
      if (typeof confirm === 'function' && !confirm('Xóa toàn bộ tiến độ học tập, lỗi sai và lịch sử Mini-Test?')) break;
      const fresh = resetAllData();
      Object.assign(appState, fresh);
      queueCache = [];
      showToast('Đã đặt lại toàn bộ dữ liệu.', 'ok');
      renderApp();
      break;
    }
  }
}

function registerServiceWorkerSafely() {
  if (typeof window !== 'undefined' && window.__DUT_STANDALONE__) {
    swStatusText = 'Chế độ đơn file (Học Offline sẵn sàng)';
    return;
  }
  if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) {
    swStatusText = 'Chế độ standalone / chưa hỗ trợ SW';
    return;
  }
  const host = window.location.hostname;
  const proto = window.location.protocol;
  const allowed = proto === 'https:' || host === 'localhost' || host === '127.0.0.1';
  if (!allowed) {
    swStatusText = 'Chạy trực tiếp (dùng HTTPS để kích hoạt Offline PWA đầy đủ)';
    return;
  }
  navigator.serviceWorker.register('./sw.js')
    .then(() => {
      swStatusText = 'Đã lưu cache Offline (Sẵn sàng không mạng)';
      renderApp();
    })
    .catch(() => {
      swStatusText = 'Chưa đăng ký được Service Worker';
      renderApp();
    });
}

function setupListeners() {
  const root = document.getElementById('app');
  if (!root) return;

  root.addEventListener('click', (ev) => {
    const actionEl = ev.target.closest('[data-action]');
    if (!actionEl) return;
    if (actionEl.tagName === 'INPUT' || actionEl.tagName === 'TEXTAREA') return;
    if (actionEl.dataset.action === 'vocab-speak') ev.stopPropagation();
    handleAction(actionEl.dataset.action, actionEl);
  });

  root.addEventListener('keydown', (ev) => {
    if ((ev.key === 'Enter' || ev.key === ' ') && ev.target.dataset?.action === 'vocab-flip') {
      ev.preventDefault();
      handleAction('vocab-flip', ev.target);
    }
  });

  root.addEventListener('input', (ev) => {
    const t = ev.target;
    if (t.dataset?.action === 'speak-draft') {
      uiState.speakDrafts[t.dataset.id] = t.value;
    } else if (t.dataset?.action === 'write-draft') {
      const id = t.dataset.id;
      uiState.writeDrafts[id] = t.value;
      const wc = countWords(t.value);
      const p = WRITE_BY_ID[id];
      const goal = p?.targetWords || (p?.type === 'email_response' ? 100 : 12);
      const badge = document.getElementById('write-word-count');
      if (badge) badge.textContent = `${wc}${p?.targetWords ? ` / ${p.targetWords}` : ''} từ`;
      const bar = document.getElementById('write-word-bar');
      if (bar) bar.style.width = `${Math.min(100, Math.round((wc / goal) * 100))}%`;
    } else if (t.dataset?.action === 'speak-self-score') {
      const val = Number(t.value) || 0;
      appState.progress.speakingScores[t.dataset.id] = val;
      touchStudyStreak(appState, 'sw');
      const strong = t.previousElementSibling?.querySelector('strong');
      if (strong) strong.textContent = `${val}/200`;
    } else if (t.id === 'chat-input') {
      uiState.chatDraft = t.value;
    } else if (t.id === 'offline-search-input') {
      uiState.offlineSearch = t.value;
      const pos = t.selectionStart;
      renderApp();
      const refocused = document.getElementById('offline-search-input');
      if (refocused) { refocused.focus(); try { refocused.setSelectionRange(pos, pos); } catch {} }
    }
  });

  root.addEventListener('change', (ev) => {
    const t = ev.target;
    if (t.dataset?.action === 'toggle-offline-checkbox') {
      appState.profile.forceOffline = Boolean(t.checked);
      saveState(appState);
      renderApp();
    } else if (t.dataset?.action === 'toggle-theme') {
      appState.profile.theme = t.checked ? 'dark' : 'light';
      saveState(appState);
      renderApp();
    } else if (t.dataset?.action === 'import-data' && t.files?.[0]) {
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const imported = importProgressJson(String(reader.result || ''), appState.profile.apiKey);
          Object.assign(appState, imported);
          showToast('Đã khôi phục tiến độ thành công!', 'ok');
          renderApp();
        } catch (err) {
          showToast(err.message || 'File không hợp lệ.', 'err');
        }
      };
      reader.readAsText(t.files[0]);
    }
  });

  root.addEventListener('submit', (ev) => {
    if (ev.target.dataset?.form === 'chat') {
      ev.preventDefault();
      sendChatMessage(uiState.chatDraft);
    }
  });

  root.addEventListener('toggle', (ev) => {
    const key = ev.target?.dataset?.detailsKey;
    if (key) uiState.openDetails[key] = Boolean(ev.target.open);
  }, true);

  window.addEventListener('online', () => { renderApp(); showToast('Đã có mạng trở lại — AI sẵn sàng!', 'ok'); });
  window.addEventListener('offline', () => { renderApp(); showToast('Đã mất mạng — chuyển sang Offline', 'warn'); });
}

async function bootApp() {
  queueCache = await listAiQueue();
  setupListeners();
  renderApp();
  registerServiceWorkerSafely();
}

bootApp();
