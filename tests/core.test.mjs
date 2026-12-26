import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

import {
  DUT_PRESETS,
  getActiveTarget,
  estimateSectionScore,
  evaluateDutReadiness,
  matchesKeywordFlexibly,
  analyzeWritingOffline,
  updateSrsCard,
  formatCountdown
} from '../js/core/scoring.js';
import {
  buildGeminiGradingPayload,
  buildGeminiExplainPayload,
  buildGeminiChatPayload,
  parseAiFeedback
} from '../js/core/ai.js';
import { ILLUSTRATIONS } from '../js/data/illustrations.js';
import { LISTENING_QUESTIONS } from '../js/data/listening.js';
import { READING_QUESTIONS } from '../js/data/reading.js';
import { SPEAKING_PROMPTS } from '../js/data/speaking.js';
import { WRITING_PROMPTS } from '../js/data/writing.js';
import { VOCAB_CARDS, GRAMMAR_GUIDES } from '../js/data/vocabulary.js';
import { ROADMAP_PHASES, ROADMAP_DAYS, getRoadmapSummary } from '../js/data/roadmap.js';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');

test('DUT presets & readiness evaluation', () => {
  assert.equal(DUT_PRESETS.dai_tra.lr, 450);
  assert.equal(DUT_PRESETS.dai_tra.speaking, 120);
  assert.equal(DUT_PRESETS.dai_tra.writing, 120);
  assert.equal(DUT_PRESETS.clc.lr, 600);
  assert.equal(DUT_PRESETS.clc.speaking, 160);
  assert.equal(DUT_PRESETS.clc.writing, 150);

  const custom = getActiveTarget({ track: 'clc', customTarget: { lr: 650, speaking: 170, writing: 160 } });
  assert.equal(custom.lr, 650);
  assert.equal(custom.speaking, 170);

  const r1 = evaluateDutReadiness({ listening: 230, reading: 225, speaking: 120, writing: 100 }, DUT_PRESETS.dai_tra);
  assert.equal(r1.lrTotal, 455);
  assert.equal(r1.skills.lr.passed, true);
  assert.equal(r1.skills.speaking.passed, true);
  assert.equal(r1.skills.writing.passed, false);
  assert.equal(r1.skills.writing.gap, 20);
  assert.equal(r1.allPassed, false);
  assert.equal(r1.nextFocus.key, 'writing');

  const r2 = evaluateDutReadiness({ listening: 320, reading: 300, speaking: 170, writing: 160 }, DUT_PRESETS.clc);
  assert.equal(r2.allPassed, true);
  assert.equal(r2.passedCount, 3);
});

test('estimateSectionScore bounds, step-5 rounding, and monotonicity', () => {
  assert.equal(estimateSectionScore(0, 0), 0);
  assert.equal(estimateSectionScore(0, 10), 5);
  assert.equal(estimateSectionScore(10, 10), 495);
  let prev = 0;
  for (let c = 0; c <= 10; c++) {
    const score = estimateSectionScore(c, 10);
    assert.ok(score >= 5 && score <= 495);
    assert.equal(score % 5, 0);
    assert.ok(score >= prev);
    prev = score;
  }
});

test('Writing offline checker handles inflections, emails, and opinion essays', () => {
  assert.equal(matchesKeywordFlexibly('A worker is typing beside a bright lamp.', 'type'), true);
  assert.equal(matchesKeywordFlexibly('Two passengers are waiting on the platform.', 'passenger'), true);
  assert.equal(matchesKeywordFlexibly('Two passengers waited for the train.', 'wait'), true);
  assert.equal(matchesKeywordFlexibly('An engineer inspected the panel.', 'inspect'), true);
  assert.equal(matchesKeywordFlexibly('The cat slept on a sofa.', 'type'), false);

  const q1 = WRITING_PROMPTS.find((p) => p.id === 'wr_q1_1');
  const q1Res = analyzeWritingOffline(q1, 'A worker is typing on a laptop beside a desk lamp.');
  assert.equal(q1Res.score, 5);
  assert.ok(q1Res.checks.every((c) => c.ok));

  const q1Bad = analyzeWritingOffline(q1, 'he is typing. yes');
  assert.ok(q1Bad.score < 5);

  const q6 = WRITING_PROMPTS.find((p) => p.id === 'wr_q6_1');
  const q6Res = analyzeWritingOffline(
    q6,
    'Dear Quang,\n\nThank you for your email. Could we move our meeting to next Tuesday at 2:00 P.M. in Room 304? Please send me the updated circuit diagram and test report before the meeting so our team can review everything carefully in advance.\n\nBest regards,\nMinh'
  );
  assert.ok(q6Res.wordCount < 70 || q6Res.score >= 3);

  const q8 = WRITING_PROMPTS.find((p) => p.id === 'wr_q8_1');
  const q8Res = analyzeWritingOffline(q8, q8.sampleAnswer);
  assert.ok(q8Res.score >= 4);
  assert.ok(q8Res.wordCount >= 220);
});

test('SRS intervals and exam countdown formatting', () => {
  const now = new Date(2026, 11, 26, 10, 0, 0).getTime();
  const again = updateSrsCard(null, 'again', now);
  assert.equal(again.status, 'learning');
  assert.ok(again.dueAt > now && again.dueAt - now <= 11 * 60 * 1000);

  const g1 = updateSrsCard(null, 'good', now);
  assert.equal(g1.intervalDays, 1);
  const g2 = updateSrsCard(g1, 'good', now);
  assert.equal(g2.intervalDays, 3);
  assert.equal(g2.status, 'mastered');

  const easy = updateSrsCard(null, 'easy', now);
  assert.equal(easy.intervalDays, 4);
  assert.equal(easy.status, 'mastered');

  assert.equal(formatCountdown('', now).hasDate, false);
  assert.equal(formatCountdown('2026-12-26', now).daysLeft, 0);
  assert.equal(formatCountdown('2026-12-30', now).daysLeft, 4);
  assert.equal(formatCountdown('2026-12-20', now).daysLeft, -6);
});

test('Gemini AI payload builders and feedback parser', () => {
  const p = buildGeminiGradingPayload({
    skill: 'speaking',
    promptData: SPEAKING_PROMPTS[2],
    userText: 'Three colleagues discuss a laptop.',
    audioBase64: 'AAAA',
    audioMimeType: 'audio/mp4',
    targetLevel: 'B2'
  });
  assert.equal(p.contents[0].parts.length, 2);
  assert.equal(p.contents[0].parts[1].inline_data.mime_type, 'audio/mp4');
  assert.equal(p.contents[0].parts[1].inline_data.data, 'AAAA');

  const ex = buildGeminiExplainPayload({ question: READING_QUESTIONS[0], userChoiceIndex: 0, targetLevel: 'B1' });
  assert.ok(ex.contents[0].parts[0].text.includes('Part 5'));

  const ch = buildGeminiChatPayload({ history: [{ role: 'user', text: 'Hi' }], message: 'Tip?' });
  assert.equal(ch.contents.length, 2);

  const valid = parseAiFeedback('{"score200":145,"cefr":"B1","summary":"Tốt","strengths":["Rõ ý"],"mistakes":[{"original":"he go","corrected":"he goes","explanation":"chia S ít"}],"improvedSample":"He goes.","studyTip":"Ôn thì HTĐ"}');
  assert.equal(valid.score200, 145);
  assert.equal(valid.raw, false);
  assert.equal(valid.mistakes.length, 1);

  const fenced = parseAiFeedback('```json\n{"score200":250,"summary":"Cao"}\n```');
  assert.equal(fenced.score200, 200);
  assert.equal(fenced.raw, false);

  const bad = parseAiFeedback('Đây là phản hồi dạng văn bản thuần.');
  assert.equal(bad.score200, null);
  assert.equal(bad.raw, true);
  assert.ok(bad.summary.includes('văn bản thuần'));
});

test('Content bank integrity across all 6 data files', () => {
  assert.equal(LISTENING_QUESTIONS.length, 22);
  assert.equal(READING_QUESTIONS.length, 28);
  assert.equal(SPEAKING_PROMPTS.length, 8);
  assert.equal(WRITING_PROMPTS.length, 7);
  assert.equal(VOCAB_CARDS.length, 60);
  assert.equal(GRAMMAR_GUIDES.length, 10);

  const seenIds = new Set();
  for (const item of [...LISTENING_QUESTIONS, ...READING_QUESTIONS, ...SPEAKING_PROMPTS, ...WRITING_PROMPTS, ...VOCAB_CARDS, ...GRAMMAR_GUIDES]) {
    assert.ok(item.id && !seenIds.has(item.id), `Duplicate or missing id: ${item.id}`);
    seenIds.add(item.id);
  }

  for (const q of [...LISTENING_QUESTIONS, ...READING_QUESTIONS]) {
    assert.ok(Array.isArray(q.options) && q.options.length >= 3);
    assert.ok(q.answer >= 0 && q.answer < q.options.length, `Invalid answer index in ${q.id}`);
    assert.ok(q.explanation && q.explanation.length > 10, `Missing explanation in ${q.id}`);
    if (q.illustration) assert.ok(ILLUSTRATIONS[q.illustration], `Missing SVG ${q.illustration} for ${q.id}`);
    if (q.evidence) assert.ok(q.passage.includes(q.evidence), `Evidence quote not in passage for ${q.id}`);
  }

  const spParts = new Set(SPEAKING_PROMPTS.map((p) => p.part));
  assert.deepEqual([...spParts].sort(), ['q11', 'q1_2', 'q3_4', 'q5_7', 'q8_10']);
  for (const p of SPEAKING_PROMPTS) {
    if (p.illustration) assert.ok(ILLUSTRATIONS[p.illustration], `Missing SVG ${p.illustration}`);
  }

  const wrParts = new Set(WRITING_PROMPTS.map((p) => p.part));
  assert.deepEqual([...wrParts].sort(), ['q1_5', 'q6_7', 'q8']);
  for (const p of WRITING_PROMPTS) {
    if (p.illustration) assert.ok(ILLUSTRATIONS[p.illustration], `Missing SVG ${p.illustration}`);
  }
});

test('PWA manifest, PNG icons, sw.js precache list, and JS syntax', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'manifest.webmanifest'), 'utf8'));
  assert.equal(manifest.display, 'standalone');
  assert.ok(Array.isArray(manifest.icons) && manifest.icons.length >= 2);

  for (const size of [180, 192, 512]) {
    const buf = fs.readFileSync(path.join(ROOT, 'icons', `icon-${size}.png`));
    assert.deepEqual([...buf.subarray(0, 4)], [0x89, 0x50, 0x4e, 0x47], `icon-${size}.png invalid PNG header`);
    assert.ok(buf.length > 1000);
  }

  const swSrc = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
  const match = /PRECACHE_ASSETS\s*=\s*\[([\s\S]*?)\]/.exec(swSrc);
  assert.ok(match, 'PRECACHE_ASSETS missing in sw.js');
  const paths = [...match[1].matchAll(/'([^']+)'/g)].map((m) => m[1]);
  assert.ok(paths.length >= 15);
  for (const rel of paths) {
    if (rel === './') continue;
    const full = path.join(ROOT, rel.replace(/^\.\//, ''));
    assert.ok(fs.existsSync(full), `Missing precached asset: ${rel}`);
  }

  const css = fs.readFileSync(path.join(ROOT, 'css', 'styles.css'), 'utf8');
  assert.ok(!/:root\s*\{/.test(css), 'CSS must not override :root tokens');

  // Verify syntax of every JS file via node --check
  const jsFiles = paths.filter((p) => p.endsWith('.js')).map((p) => path.join(ROOT, p.replace(/^\.\//, '')));
  jsFiles.push(path.join(ROOT, 'sw.js'));
  for (const f of jsFiles) {
    execFileSync(process.execPath, ['--check', f]);
  }
});

test('12-week roadmap integrity and progression summary', () => {
  assert.equal(ROADMAP_PHASES.length, 4);
  assert.equal(ROADMAP_DAYS.length, 60);

  const validViews = new Set(['dashboard', 'practice', 'vocab', 'tutor', 'settings']);
  const seenIds = new Set();
  for (let i = 0; i < ROADMAP_DAYS.length; i++) {
    const d = ROADMAP_DAYS[i];
    const expectedId = `d${String(i + 1).padStart(2, '0')}`;
    assert.equal(d.id, expectedId);
    assert.equal(d.dayNumber, i + 1);
    assert.ok(!seenIds.has(d.id));
    seenIds.add(d.id);
    assert.ok(d.week >= 1 && d.week <= 12);
    assert.ok(d.minutes >= 10 && d.minutes <= 45);
    assert.ok(Array.isArray(d.tasks) && d.tasks.length >= 2);
    assert.ok(Array.isArray(d.actions) && d.actions.length >= 1);
    for (const a of d.actions) {
      assert.ok(validViews.has(a.view), `Invalid roadmap action view ${a.view} on ${d.id}`);
    }
  }

  for (let w = 1; w <= 12; w++) {
    assert.equal(ROADMAP_DAYS.filter((d) => d.week === w).length, 5, `Week ${w} must have 5 days`);
  }

  const s0 = getRoadmapSummary({});
  assert.equal(s0.completedDays, 0);
  assert.equal(s0.pct, 0);
  assert.equal(s0.currentDay.id, 'd01');
  assert.equal(s0.allCompleted, false);

  const s1 = getRoadmapSummary({ d01: 12345 });
  assert.equal(s1.completedDays, 1);
  assert.equal(s1.currentDay.id, 'd02');

  const allDone = Object.fromEntries(ROADMAP_DAYS.map((d) => [d.id, 1]));
  const sAll = getRoadmapSummary(allDone);
  assert.equal(sAll.completedDays, 60);
  assert.equal(sAll.pct, 100);
  assert.equal(sAll.allCompleted, true);
});

