import { getTodayKey } from './scoring.js';

export const STATE_STORAGE_KEY = 'dut_toeic_state_v1';
const QUEUE_FALLBACK_KEY = 'dut_toeic_queue_fallback_v1';
const IDB_NAME = 'dut_toeic_db';
const IDB_VERSION = 1;
const IDB_STORE = 'ai_queue';

let memoryState = null;
let memoryQueue = [];
let idbPromise = null;

export function createDefaultState() {
  const today = getTodayKey();
  return {
    version: 1,
    profile: {
      track: 'dai_tra',
      customTarget: null,
      examDate: '',
      theme: 'light',
      forceOffline: false,
      apiKey: '',
      aiModel: 'gemini-2.5-flash'
    },
    progress: {
      streak: 1,
      lastStudyDate: today,
      dailyMissionDate: today,
      dailyDone: { vocab: false, lr: false, sw: false },
      lrAnswers: {},
      errorIds: [],
      miniTestHistory: [],
      speakingScores: {},
      writingScores: {},
      srs: {},
      roadmapDone: {}
    },
    chatHistory: []
  };
}

function mergeState(parsed) {
  const def = createDefaultState();
  if (!parsed || typeof parsed !== 'object') return def;
  const today = getTodayKey();
  const rawProgress = parsed.progress || {};
  const isNewDay = rawProgress.dailyMissionDate !== today;

  return {
    version: 1,
    profile: { ...def.profile, ...(parsed.profile || {}) },
    progress: {
      ...def.progress,
      ...rawProgress,
      dailyMissionDate: today,
      dailyDone: isNewDay ? { vocab: false, lr: false, sw: false } : { ...def.progress.dailyDone, ...(rawProgress.dailyDone || {}) },
      lrAnswers: rawProgress.lrAnswers && typeof rawProgress.lrAnswers === 'object' ? rawProgress.lrAnswers : {},
      errorIds: Array.isArray(rawProgress.errorIds) ? rawProgress.errorIds : [],
      miniTestHistory: Array.isArray(rawProgress.miniTestHistory) ? rawProgress.miniTestHistory : [],
      speakingScores: rawProgress.speakingScores && typeof rawProgress.speakingScores === 'object' ? rawProgress.speakingScores : {},
      writingScores: rawProgress.writingScores && typeof rawProgress.writingScores === 'object' ? rawProgress.writingScores : {},
      srs: rawProgress.srs && typeof rawProgress.srs === 'object' ? rawProgress.srs : {},
      roadmapDone: rawProgress.roadmapDone && typeof rawProgress.roadmapDone === 'object' ? rawProgress.roadmapDone : {}
    },
    chatHistory: Array.isArray(parsed.chatHistory) ? parsed.chatHistory.slice(-40) : []
  };
}

export function loadState() {
  try {
    if (typeof localStorage !== 'undefined') {
      const raw = localStorage.getItem(STATE_STORAGE_KEY);
      if (raw) {
        memoryState = mergeState(JSON.parse(raw));
        return memoryState;
      }
    }
  } catch {
    // Restricted storage environment — fall back to memoryState
  }
  if (!memoryState) memoryState = createDefaultState();
  return memoryState;
}

export function saveState(state) {
  memoryState = state;
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(STATE_STORAGE_KEY, JSON.stringify(state));
    }
  } catch {
    // Storage quota or private mode; keep in memory
  }
}

export function touchStudyStreak(state, missionKey) {
  const today = getTodayKey();
  const prevDate = state.progress.lastStudyDate;
  if (prevDate !== today) {
    const yesterdayDate = new Date();
    yesterdayDate.setDate(yesterdayDate.getDate() - 1);
    const yesterdayKey = getTodayKey(yesterdayDate.getTime());
    if (prevDate === yesterdayKey) {
      state.progress.streak = (state.progress.streak || 0) + 1;
    } else {
      state.progress.streak = 1;
    }
    state.progress.lastStudyDate = today;
  }
  if (missionKey && state.progress.dailyDone) {
    state.progress.dailyDone[missionKey] = true;
  }
  saveState(state);
}

export function exportProgressJson(state) {
  return JSON.stringify(
    {
      exportedAt: new Date().toISOString(),
      app: 'dut-toeic-4skills',
      version: 1,
      profile: { ...state.profile, apiKey: '' }, // Never export API key accidentally
      progress: state.progress,
      chatHistory: state.chatHistory
    },
    null,
    2
  );
}

export function importProgressJson(jsonStr, currentApiKey = '') {
  const parsed = JSON.parse(jsonStr);
  if (!parsed || typeof parsed !== 'object' || (!parsed.progress && !parsed.profile)) {
    throw new Error('File sao lưu không đúng định dạng DUT TOEIC.');
  }
  const merged = mergeState(parsed);
  if (!merged.profile.apiKey && currentApiKey) {
    merged.profile.apiKey = currentApiKey;
  }
  saveState(merged);
  return merged;
}

export function resetAllData() {
  memoryState = createDefaultState();
  memoryQueue = [];
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem(STATE_STORAGE_KEY);
      localStorage.removeItem(QUEUE_FALLBACK_KEY);
    }
  } catch {
    // ignore
  }
  return memoryState;
}

/* IndexedDB AI Queue with seamless localStorage/memory fallback */
function openQueueDb() {
  if (typeof indexedDB === 'undefined') {
    return Promise.reject(new Error('IndexedDB unavailable'));
  }
  if (idbPromise) return idbPromise;

  idbPromise = new Promise((resolve, reject) => {
    try {
      const req = indexedDB.open(IDB_NAME, IDB_VERSION);
      req.onupgradeneeded = (ev) => {
        const db = ev.target.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE, { keyPath: 'id' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error || new Error('IDB open error'));
    } catch (err) {
      reject(err);
    }
  });
  return idbPromise;
}

function readFallbackQueue() {
  try {
    if (typeof localStorage !== 'undefined') {
      const raw = localStorage.getItem(QUEUE_FALLBACK_KEY);
      if (raw) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr)) {
          memoryQueue = arr;
          return arr;
        }
      }
    }
  } catch {
    // ignore
  }
  return memoryQueue;
}

function writeFallbackQueue(list) {
  memoryQueue = list;
  try {
    if (typeof localStorage !== 'undefined') {
      // Strip raw Blob before JSON serialization
      const serializable = list.map((item) => {
        const copy = { ...item };
        delete copy.audioBlob;
        return copy;
      });
      localStorage.setItem(QUEUE_FALLBACK_KEY, JSON.stringify(serializable));
    }
  } catch {
    // ignore
  }
}

export async function enqueueAiTask(item) {
  const record = {
    id: item.id || `ai_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    createdAt: item.createdAt || Date.now(),
    status: item.status || 'pending',
    skill: item.skill,
    promptId: item.promptId,
    promptTitle: item.promptTitle,
    promptData: item.promptData,
    userText: item.userText || '',
    audioBlob: item.audioBlob || null,
    audioMimeType: item.audioMimeType || '',
    audioDurationSec: item.audioDurationSec || 0,
    feedback: item.feedback || null,
    errorMsg: ''
  };

  try {
    const db = await openQueueDb();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).put(record);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    return record;
  } catch {
    const list = readFallbackQueue().filter((x) => x.id !== record.id);
    list.unshift(record);
    writeFallbackQueue(list);
    return record;
  }
}

export async function listAiQueue() {
  try {
    const db = await openQueueDb();
    const items = await new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const req = tx.objectStore(IDB_STORE).getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
    return items.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  } catch {
    return [...readFallbackQueue()].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  }
}

export async function updateAiQueueItem(id, patch) {
  try {
    const db = await openQueueDb();
    const existing = await new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const req = tx.objectStore(IDB_STORE).get(id);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
    if (!existing) return null;
    const updated = { ...existing, ...patch };
    await new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).put(updated);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    return updated;
  } catch {
    const list = readFallbackQueue();
    const idx = list.findIndex((x) => x.id === id);
    if (idx === -1) return null;
    list[idx] = { ...list[idx], ...patch };
    writeFallbackQueue(list);
    return list[idx];
  }
}

export async function deleteAiQueueItem(id) {
  try {
    const db = await openQueueDb();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    writeFallbackQueue(readFallbackQueue().filter((x) => x.id !== id));
  }
}

export async function clearGradedQueue() {
  const items = await listAiQueue();
  const graded = items.filter((x) => x.status === 'graded');
  await Promise.all(graded.map((x) => deleteAiQueueItem(x.id)));
  return graded.length;
}
