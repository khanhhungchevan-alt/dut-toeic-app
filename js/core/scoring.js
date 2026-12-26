export const DUT_PRESETS = {
  dai_tra: {
    id: 'dai_tra',
    name: 'Hệ Đại trà / Kỹ sư (B1)',
    shortName: 'Đại trà (B1)',
    cefr: 'B1',
    lr: 450,
    listening: 225,
    reading: 225,
    speaking: 120,
    writing: 120,
    note: 'Chuẩn đầu ra Bậc 3 (B1) ĐH Bách khoa – ĐH Đà Nẵng.'
  },
  clc: {
    id: 'clc',
    name: 'Hệ Chất lượng cao (B2)',
    shortName: 'CLC (B2)',
    cefr: 'B2',
    lr: 600,
    listening: 300,
    reading: 300,
    speaking: 160,
    writing: 150,
    note: 'Chuẩn đầu ra Bậc 4 (B2) ĐH Bách khoa – ĐH Đà Nẵng.'
  }
};

export function getActiveTarget(profile) {
  const base = DUT_PRESETS[profile?.track] || DUT_PRESETS.dai_tra;
  if (profile?.customTarget && typeof profile.customTarget === 'object') {
    const lr = clampNumber(profile.customTarget.lr, 10, 990, base.lr);
    const speaking = clampNumber(profile.customTarget.speaking, 0, 200, base.speaking);
    const writing = clampNumber(profile.customTarget.writing, 0, 200, base.writing);
    return {
      ...base,
      name: `${base.name} (Tùy chỉnh)`,
      lr,
      listening: Math.round(lr / 2),
      reading: Math.round(lr / 2),
      speaking,
      writing
    };
  }
  return base;
}

export function clampNumber(value, min, max, fallback) {
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, Math.round(n)));
}

/**
 * Estimates a single TOEIC L or R section score (5..495, step 5) from accuracy.
 * Returns 0 if no questions have been attempted.
 */
export function estimateSectionScore(correct, total) {
  if (!total || total <= 0) return 0;
  const ratio = Math.max(0, Math.min(1, correct / total));
  // Mild curve approximating ETS L&R scaling
  const raw = 5 + Math.pow(ratio, 0.94) * 490;
  const rounded = Math.round(raw / 5) * 5;
  return Math.max(5, Math.min(495, rounded));
}

export function evaluateDutReadiness(scores, target) {
  const lScore = clampNumber(scores?.listening, 0, 495, 0);
  const rScore = clampNumber(scores?.reading, 0, 495, 0);
  const lrTotal = lScore + rScore;
  const sScore = clampNumber(scores?.speaking, 0, 200, 0);
  const wScore = clampNumber(scores?.writing, 0, 200, 0);

  const makeEntry = (score, goal, label, skillKey) => {
    const gap = Math.max(0, goal - score);
    const pct = goal > 0 ? Math.min(100, Math.round((score / goal) * 100)) : 100;
    return { key: skillKey, label, score, target: goal, gap, pct, passed: score >= goal };
  };

  const skills = {
    lr: makeEntry(lrTotal, target.lr, 'Nghe + Đọc', 'lr'),
    speaking: makeEntry(sScore, target.speaking, 'Nói (Speaking)', 'speaking'),
    writing: makeEntry(wScore, target.writing, 'Viết (Writing)', 'writing')
  };

  const entries = [skills.lr, skills.speaking, skills.writing];
  const passedCount = entries.filter((e) => e.passed).length;
  const nextFocus = entries
    .filter((e) => !e.passed)
    .sort((a, b) => a.pct - b.pct)[0] || null;

  return {
    lrTotal,
    lrTarget: target.lr,
    skills,
    passedCount,
    totalCount: 3,
    allPassed: passedCount === 3,
    nextFocus
  };
}

const IRREGULAR_FORMS = {
  write: ['write', 'writes', 'wrote', 'written', 'writing'],
  sit: ['sit', 'sits', 'sat', 'sitting'],
  stand: ['stand', 'stands', 'stood', 'standing'],
  hold: ['hold', 'holds', 'held', 'holding'],
  take: ['take', 'takes', 'took', 'taken', 'taking'],
  read: ['read', 'reads', 'reading'],
  type: ['type', 'types', 'typed', 'typing'],
  review: ['review', 'reviews', 'reviewed', 'reviewing'],
  inspect: ['inspect', 'inspects', 'inspected', 'inspecting'],
  wait: ['wait', 'waits', 'waited', 'waiting'],
  train: ['train', 'trains', 'trained', 'training'],
  wear: ['wear', 'wears', 'wore', 'worn', 'wearing'],
  check: ['check', 'checks', 'checked', 'checking'],
  work: ['work', 'works', 'worked', 'working'],
  buy: ['buy', 'buys', 'bought', 'buying'],
  carry: ['carry', 'carries', 'carried', 'carrying'],
  study: ['study', 'studies', 'studied', 'studying'],
  run: ['run', 'runs', 'ran', 'running'],
  make: ['make', 'makes', 'made', 'making'],
  go: ['go', 'goes', 'went', 'gone', 'going'],
  have: ['have', 'has', 'had', 'having'],
  use: ['use', 'uses', 'used', 'using'],
  meet: ['meet', 'meets', 'met', 'meeting'],
  talk: ['talk', 'talks', 'talked', 'talking'],
  send: ['send', 'sends', 'sent', 'sending'],
  deliver: ['deliver', 'delivers', 'delivered', 'delivering'],
  build: ['build', 'builds', 'built', 'building']
};

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function buildKeywordVariants(keyword) {
  const kw = String(keyword || '').trim().toLowerCase();
  if (!kw) return [];
  const variants = new Set([kw]);

  if (IRREGULAR_FORMS[kw]) {
    IRREGULAR_FORMS[kw].forEach((f) => variants.add(f));
  }

  // Regular inflections for single words
  if (!kw.includes(' ')) {
    variants.add(kw + 's');
    variants.add(kw + 'es');
    variants.add(kw + 'ed');
    variants.add(kw + 'ing');
    if (kw.endsWith('e') && kw.length > 2) {
      const stem = kw.slice(0, -1);
      variants.add(stem + 'ed');
      variants.add(stem + 'ing');
    }
    if (kw.endsWith('y') && kw.length > 2 && !/[aeiou]y$/.test(kw)) {
      const stem = kw.slice(0, -1);
      variants.add(stem + 'ies');
      variants.add(stem + 'ied');
      variants.add(kw + 'ing');
    }
    // Consonant doubling (plan -> planning, stop -> stopped)
    if (kw.length >= 3 && /[^aeiou][aeiou][^aeiouwxy]$/.test(kw)) {
      const last = kw[kw.length - 1];
      variants.add(kw + last + 'ed');
      variants.add(kw + last + 'ing');
    }
    // Also match if prompt keyword is already inflected (e.g. "documents" -> "document")
    if (kw.endsWith('s') && kw.length > 3) variants.add(kw.slice(0, -1));
    if (kw.endsWith('es') && kw.length > 4) variants.add(kw.slice(0, -2));
    if (kw.endsWith('ing') && kw.length > 5) {
      const base = kw.slice(0, -3);
      variants.add(base);
      variants.add(base + 'e');
    }
    if (kw.endsWith('ed') && kw.length > 4) {
      const base = kw.slice(0, -2);
      variants.add(base);
      variants.add(base + 'e');
    }
  }

  return Array.from(variants);
}

export function matchesKeywordFlexibly(text, keyword) {
  const hay = String(text || '').toLowerCase();
  const variants = buildKeywordVariants(keyword);
  return variants.some((v) => {
    const pattern = new RegExp(`(^|[^a-z0-9])${escapeRegExp(v)}([^a-z0-9]|$)`, 'i');
    return pattern.test(hay);
  });
}

export function countWords(text) {
  const cleaned = String(text || '').trim();
  if (!cleaned) return 0;
  return cleaned.split(/\s+/).filter(Boolean).length;
}

const DISCOURSE_CONNECTORS = [
  'firstly', 'secondly', 'finally', 'first', 'second', 'third',
  'however', 'furthermore', 'moreover', 'in addition', 'additionally',
  'therefore', 'thus', 'as a result', 'consequently',
  'for example', 'for instance', 'in conclusion', 'to conclude',
  'on the other hand', 'although', 'even though', 'because', 'since',
  'while', 'in contrast', 'overall'
];

export function analyzeWritingOffline(prompt, text) {
  const raw = String(text || '').trim();
  const words = countWords(raw);
  const checks = [];
  const tips = [];

  if (!raw) {
    return {
      score: 0,
      maxScore: prompt.type === 'email_response' ? 4 : 5,
      estimated200: 0,
      wordCount: 0,
      checks: [{ label: 'Nội dung bài làm', ok: false, detail: 'Bạn chưa nhập câu trả lời.' }],
      tips: ['Hãy viết câu trả lời trước khi bấm kiểm tra nhanh.']
    };
  }

  if (prompt.type === 'picture_sentence') {
    const kws = Array.isArray(prompt.keywords) ? prompt.keywords : [];
    const matched = kws.map((kw) => ({ kw, ok: matchesKeywordFlexibly(raw, kw) }));
    const allKwOk = matched.every((m) => m.ok);
    matched.forEach((m) => {
      checks.push({
        label: `Từ khóa "${m.kw}"`,
        ok: m.ok,
        detail: m.ok ? 'Đã sử dụng đúng (chấp nhận biến đổi dạng từ).' : `Chưa thấy từ "${m.kw}" hoặc dạng biến đổi hợp lệ.`
      });
    });

    const lenOk = words >= 6;
    checks.push({
      label: `Độ dài câu (${words} từ)`,
      ok: lenOk,
      detail: lenOk ? 'Độ dài đủ để mô tả tranh tự nhiên.' : 'Nên viết ít nhất 6 từ để đủ chủ ngữ, động từ và bối cảnh.'
    });

    const capOk = /^[A-Z]/.test(raw);
    const endOk = /[.!?]$/.test(raw);
    checks.push({
      label: 'Viết hoa & dấu kết câu',
      ok: capOk && endOk,
      detail: capOk && endOk ? 'Đúng quy tắc trình bày câu.' : 'Cần viết hoa chữ cái đầu và kết thúc bằng dấu chấm.'
    });

    const sentenceCount = raw.split(/[.!?]+/).filter((s) => s.trim().length > 0).length;
    const singleOk = sentenceCount === 1;
    checks.push({
      label: 'Đúng 1 câu duy nhất (chuẩn ETS Q1–5)',
      ok: singleOk,
      detail: singleOk ? 'Tốt! ETS yêu cầu đúng 1 câu mô tả bức tranh.' : `Bạn đang viết ${sentenceCount} câu. Hãy nối lại thành 1 câu hoàn chỉnh.`
    });

    let score = 0;
    if (allKwOk) score += 2;
    else if (matched.some((m) => m.ok)) score += 1;
    if (lenOk) score += 1;
    if (capOk && endOk) score += 1;
    if (singleOk) score += 1;

    if (!allKwOk) tips.push('Bắt buộc dùng đủ cả 2 từ khóa đề bài (có thể chia thì/số nhiều).');
    if (!singleOk) tips.push('Dùng liên từ (while, because, and) hoặc mệnh đề quan hệ (who, which) để gộp thành 1 câu.');
    tips.push('Gửi lên Gia sư AI khi Online để kiểm tra ngữ pháp, giới từ và mạo từ.');

    return {
      score,
      maxScore: 5,
      estimated200: Math.round((score / 5) * 180),
      wordCount: words,
      checks,
      tips
    };
  }

  if (prompt.type === 'email_response') {
    const lower = raw.toLowerCase();
    const lenOk = words >= 70;
    checks.push({
      label: `Độ dài email (${words} từ)`,
      ok: lenOk,
      detail: lenOk ? 'Đạt độ dài tốt cho câu 6–7.' : 'Nên viết khoảng 70–130 từ để trả lời trọn vẹn yêu cầu.'
    });

    const greetOk = /^(dear|hi|hello|greetings)\b/.test(lower);
    checks.push({
      label: 'Lời chào mở đầu email',
      ok: greetOk,
      detail: greetOk ? 'Có lời chào lịch sự (Dear/Hi/Hello).' : 'Thiếu lời chào mở đầu (ví dụ: Dear Mr./Ms. ...).'
    });

    const closeOk = /(best regards|sincerely|kind regards|regards|thank you|thanks|best wishes|warm regards)/.test(lower);
    checks.push({
      label: 'Lời kết lịch sự',
      ok: closeOk,
      detail: closeOk ? 'Có lời kết chuẩn công sở.' : 'Nên thêm "Best regards," hoặc "Sincerely," ở cuối email.'
    });

    const taskHints = Array.isArray(prompt.taskKeywords) ? prompt.taskKeywords : [];
    const hitTasks = taskHints.filter((group) => group.some((kw) => lower.includes(kw.toLowerCase())));
    const tasksOk = taskHints.length === 0 || hitTasks.length >= Math.min(2, taskHints.length);
    checks.push({
      label: `Bao phủ ý chính (${hitTasks.length}/${taskHints.length || 1} nhóm yêu cầu)`,
      ok: tasksOk,
      detail: tasksOk ? 'Email đã đề cập các ý chính của đề bài.' : 'Kiểm tra lại xem bạn đã trả lời đủ từng câu hỏi/yêu cầu trong đề chưa.'
    });

    const score = (lenOk ? 1 : 0) + (greetOk ? 1 : 0) + (closeOk ? 1 : 0) + (tasksOk ? 1 : 0);
    if (!tasksOk) tips.push('Đọc kỹ 2–3 gạch đầu dòng nhiệm vụ và dành mỗi yêu cầu ít nhất 1–2 câu rõ ràng.');
    tips.push('Khi có mạng, dùng Gia sư AI để sửa văn phong công sở và lỗi chia động từ.');

    return {
      score,
      maxScore: 4,
      estimated200: Math.round((score / 4) * 180),
      wordCount: words,
      checks,
      tips
    };
  }

  // opinion_essay (Q8)
  const lower = raw.toLowerCase();
  const paragraphs = raw.split(/\n\s*\n/).filter((p) => p.trim().length > 0).length;
  const connectorsFound = DISCOURSE_CONNECTORS.filter((c) => {
    const re = new RegExp(`(^|[^a-z])${escapeRegExp(c)}([^a-z]|$)`, 'i');
    return re.test(lower);
  });

  const targetWords = prompt.targetWords || 300;
  const wordsGood = words >= 250;
  const wordsOptimal = words >= targetWords;
  checks.push({
    label: `Số lượng từ (${words}/${targetWords})`,
    ok: wordsGood,
    detail: wordsOptimal
      ? 'Tuyệt vời! Đạt chuẩn 300+ từ ETS cho Writing Part 3.'
      : wordsGood
        ? 'Khá tốt (250+ từ). Thêm 1 ví dụ ngắn nữa để chạm mốc 300 từ.'
        : `Nên mở rộng thêm khoảng ${Math.max(1, 250 - words)} từ để đủ ý đạt B1/B2.`
  });

  const paraOk = paragraphs >= 3;
  checks.push({
    label: `Bố cục đoạn văn (${paragraphs} đoạn)`,
    ok: paraOk,
    detail: paraOk ? 'Bố cục rõ ràng (Mở – Thân – Kết).' : 'Nên xuống dòng tách rõ tối thiểu 3–4 đoạn (Mở bài, 2 đoạn Thân bài, Kết bài).'
  });

  const connOk = connectorsFound.length >= 3;
  checks.push({
    label: `Từ nối logic (${connectorsFound.length} từ)`,
    ok: connOk,
    detail: connOk
      ? `Đã dùng: ${connectorsFound.slice(0, 6).join(', ')}.`
      : 'Nên dùng ít nhất 3 từ nối (Firstly, However, For example, Therefore, In conclusion...).'
  });

  const hasConclusion = /(in conclusion|to conclude|to sum up|overall)/.test(lower);
  checks.push({
    label: 'Câu kết luận rõ ràng',
    ok: hasConclusion,
    detail: hasConclusion ? 'Có câu chốt kết luận.' : 'Thêm đoạn kết bắt đầu bằng "In conclusion, ...".'
  });

  let score = 0;
  if (wordsOptimal) score += 2;
  else if (wordsGood) score += 1;
  if (paraOk) score += 1;
  if (connOk) score += 1;
  if (hasConclusion) score += 1;

  if (!wordsGood) tips.push('Mỗi đoạn thân bài nên viết theo cấu trúc PEEL: Luận điểm → Giải thích → Ví dụ cụ thể → Chốt ý.');
  if (!connOk) tips.push('Bổ sung từ nối chuyển ý giúp điểm mạch lạc (coherence) tăng mạnh ở mức B2.');
  tips.push('Khi có mạng, bấm "AI chấm & sửa từng câu" để nhận điểm thang 200 chi tiết.');

  return {
    score,
    maxScore: 5,
    estimated200: Math.round((score / 5) * 185),
    wordCount: words,
    checks,
    tips
  };
}

export function updateSrsCard(cardState, rating, nowMs = Date.now()) {
  const prev = cardState || { reps: 0, intervalDays: 0, ease: 2.3 };
  const MINUTE = 60 * 1000;
  const DAY = 24 * 60 * MINUTE;

  if (rating === 'again') {
    return {
      reps: 0,
      intervalDays: 0,
      ease: Math.max(1.3, Number((prev.ease - 0.15).toFixed(2))),
      lastRating: 'again',
      dueAt: nowMs + 10 * MINUTE,
      status: 'learning'
    };
  }

  if (rating === 'good') {
    const goodSteps = [1, 3, 7, 14, 30];
    const nextReps = prev.reps + 1;
    const intervalDays = goodSteps[Math.min(prev.reps, goodSteps.length - 1)];
    return {
      reps: nextReps,
      intervalDays,
      ease: prev.ease,
      lastRating: 'good',
      dueAt: nowMs + intervalDays * DAY,
      status: nextReps >= 2 ? 'mastered' : 'review'
    };
  }

  // easy
  const easySteps = [4, 10, 21, 45];
  const nextReps = prev.reps + 1;
  const intervalDays = easySteps[Math.min(prev.reps, easySteps.length - 1)];
  return {
    reps: nextReps,
    intervalDays,
    ease: Math.min(2.8, Number((prev.ease + 0.1).toFixed(2))),
    lastRating: 'easy',
    dueAt: nowMs + intervalDays * DAY,
    status: 'mastered'
  };
}

export function formatCountdown(examDateStr, nowMs = Date.now()) {
  if (!examDateStr || typeof examDateStr !== 'string') {
    return { hasDate: false, daysLeft: null, label: 'Chưa đặt ngày thi' };
  }
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(examDateStr.trim());
  if (!match) return { hasDate: false, daysLeft: null, label: 'Ngày thi chưa hợp lệ' };

  const target = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  const now = new Date(nowMs);
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const diffDays = Math.round((target.getTime() - startOfToday.getTime()) / (24 * 60 * 60 * 1000));

  if (diffDays > 0) return { hasDate: true, daysLeft: diffDays, label: `Còn ${diffDays} ngày` };
  if (diffDays === 0) return { hasDate: true, daysLeft: 0, label: 'Hôm nay là ngày thi!' };
  return { hasDate: true, daysLeft: diffDays, label: `Đã qua ${Math.abs(diffDays)} ngày` };
}

export function getTodayKey(nowMs = Date.now()) {
  const d = new Date(nowMs);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}
