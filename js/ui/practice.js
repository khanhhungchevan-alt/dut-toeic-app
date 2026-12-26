import { ILLUSTRATIONS } from '../data/illustrations.js';
import { LISTENING_QUESTIONS } from '../data/listening.js';
import { READING_QUESTIONS } from '../data/reading.js';
import { SPEAKING_PROMPTS } from '../data/speaking.js';
import { WRITING_PROMPTS } from '../data/writing.js';
import { countWords, analyzeWritingOffline } from '../core/scoring.js';
import { renderAiFeedbackBlock } from './tutor.js';

export function renderPracticeView(ctx) {
  const { ui, state, esc } = ctx;
  const sub = ui.practiceTab || 'listening';
  const errCount = (state.progress.errorIds || []).length;

  let body = '';
  if (sub === 'listening') body = renderListeningPanel(ctx);
  else if (sub === 'reading') body = renderReadingPanel(ctx);
  else if (sub === 'speaking') body = renderSpeakingPanel(ctx);
  else if (sub === 'writing') body = renderWritingPanel(ctx);
  else if (sub === 'minitest') body = renderMiniTestPanel(ctx);
  else body = renderErrorNotebookPanel(ctx);

  return `
    <div class="stack">
      <div class="page-head">
        <h1>Luyện thi TOEIC 4 Kỹ Năng</h1>
        <p>Đầy đủ Listening (Part 1–4), Reading (Part 5–7), Speaking (Q1–11), Writing (Q1–8), Mini-Test &amp; Sổ lỗi sai.</p>
      </div>

      <div class="seg-scroll">
        <div class="seg-bar" role="tablist" aria-label="Chọn kỹ năng luyện tập">
          <button type="button" class="seg-btn ${sub === 'listening' ? 'is-active' : ''}" data-action="practice-tab" data-tab="listening">Nghe</button>
          <button type="button" class="seg-btn ${sub === 'reading' ? 'is-active' : ''}" data-action="practice-tab" data-tab="reading">Đọc</button>
          <button type="button" class="seg-btn ${sub === 'speaking' ? 'is-active' : ''}" data-action="practice-tab" data-tab="speaking">Nói</button>
          <button type="button" class="seg-btn ${sub === 'writing' ? 'is-active' : ''}" data-action="practice-tab" data-tab="writing">Viết</button>
          <button type="button" class="seg-btn ${sub === 'minitest' ? 'is-active' : ''}" data-action="practice-tab" data-tab="minitest">Mini-Test</button>
          <button type="button" class="seg-btn ${sub === 'errors' ? 'is-active' : ''}" data-action="practice-tab" data-tab="errors">Lỗi sai (${errCount})</button>
        </div>
      </div>

      ${body}
    </div>
  `;
}

function renderListeningPanel(ctx) {
  const { state, ui, isOnline, esc } = ctx;
  const partFilter = ui.listenPart || 'all';
  const list = partFilter === 'all' ? LISTENING_QUESTIONS : LISTENING_QUESTIONS.filter((q) => q.part === Number(partFilter));
  const idx = Math.max(0, Math.min(list.length - 1, ui.listenIndex || 0));
  const q = list[idx];
  const savedChoice = state.progress.lrAnswers[q.id];
  const answered = savedChoice !== undefined;
  const rate = ui.listenRate || 1.0;
  const hasKey = Boolean((state.profile.apiKey || '').trim());
  const aiExplain = ui.aiExplanations[q.id] || '';
  const letters = ['A', 'B', 'C', 'D'];
  const hideOptions = q.hideOptionsUntilAnswered && !answered && !ui.showListenText;

  return `
    <div class="stack">
      <div class="seg-scroll" role="group" aria-label="Lọc Part Listening">
        ${[['all', 'Tất cả (22)'], ['1', 'Part 1 (4)'], ['2', 'Part 2 (6)'], ['3', 'Part 3 (6)'], ['4', 'Part 4 (6)']].map(([val, lbl]) => `
          <button type="button" class="chip ${String(partFilter) === val ? 'is-active' : ''}" data-action="listen-part" data-part="${val}">${lbl}</button>
        `).join('')}
      </div>

      <div class="card stack">
        <div class="row-between" style="flex-wrap:wrap;gap:6px;">
          <div class="row-wrap">
            <span class="tag tag-listen">${esc(q.partLabel)}</span>
            <strong class="text-sm">${esc(q.title || '')}</strong>
          </div>
          <span class="text-xs fw-600 text-muted tabular">Câu ${idx + 1}/${list.length}</span>
        </div>

        ${q.illustration && ILLUSTRATIONS[q.illustration] ? `<div class="scene-frame">${ILLUSTRATIONS[q.illustration]}</div>` : ''}

        <div class="audio-bar">
          <button type="button" class="btn btn-primary btn-sm" data-action="listen-play" data-id="${q.id}">
            ${ui.speakingNow ? 'Đang phát...' : 'Phát audio'}
          </button>
          <button type="button" class="btn btn-sm" data-action="listen-stop">Dừng</button>
          <button type="button" class="btn btn-sm" data-action="listen-toggle-text">
            ${ui.showListenText ? 'Ẩn lời thoại' : 'Hiện chữ câu hỏi'}
          </button>
          <div class="speed-pills" role="group" aria-label="Tốc độ nghe">
            ${[0.8, 1.0, 1.15].map((r) => `
              <button type="button" class="speed-pill ${rate === r ? 'is-active' : ''}" data-action="listen-rate" data-rate="${r}">${r}x</button>
            `).join('')}
          </div>
        </div>

        ${ui.audioMsg ? `<div class="text-xs text-warn">${esc(ui.audioMsg)}</div>` : ''}

        <h3 style="margin-top:2px;">${esc(q.question)}</h3>

        <div class="options-list">
          ${q.options.map((opt, i) => {
            let cls = '';
            if (answered) {
              if (i === q.answer) cls = 'is-correct';
              else if (i === savedChoice) cls = 'is-wrong';
            }
            const displayOpt = hideOptions ? 'Chạm "Phát audio" để nghe (hoặc bật "Hiện chữ câu hỏi")' : opt;
            return `
              <button type="button" class="option-btn ${cls}" data-action="lr-answer" data-skill="listening" data-id="${q.id}" data-idx="${i}">
                <span class="option-key">${letters[i]}</span>
                <span>${esc(displayOpt)}</span>
              </button>
            `;
          }).join('')}
        </div>

        ${(answered || ui.showListenText) ? `
          <div class="surface-note stack-sm">
            ${answered ? `<div class="fw-700 ${savedChoice === q.answer ? 'text-ok' : 'text-err'}">${savedChoice === q.answer ? 'Chính xác!' : `Chưa đúng — Đáp án đúng là ${letters[q.answer]}. (Đã lưu vào Sổ lỗi sai)`}</div>` : ''}
            <div><strong>Lời thoại (Transcript):</strong><div class="pre-wrap mt-1 text-sm">${esc(q.transcript)}</div></div>
            ${q.translation ? `<div><strong>Dịch nghĩa:</strong><div class="pre-wrap mt-1 text-sm">${esc(q.translation)}</div></div>` : ''}
            <div><strong>Giải thích:</strong> ${esc(q.explanation)}</div>
            ${q.trap ? `<div class="text-warn"><strong>Lưu ý bẫy:</strong> ${esc(q.trap)}</div>` : ''}
          </div>
        ` : ''}

        ${answered ? `
          <div class="row-wrap">
            <button type="button" class="btn btn-soft btn-sm" data-action="ai-explain" data-skill="listening" data-id="${q.id}" ${!isOnline || !hasKey || ui.explainingId === q.id ? 'disabled' : ''}>
              ${ui.explainingId === q.id ? 'AI đang giải thích...' : 'Nhờ AI giải thích sâu'}
            </button>
            ${!isOnline ? `<small>Cần Online để hỏi Gia sư AI.</small>` : !hasKey ? `<small>Nhập Gemini API Key ở Cài đặt.</small>` : ''}
          </div>
          ${aiExplain ? `<div class="card" style="padding:12px;border-color:var(--dut-navy-border);"><div class="text-xs fw-700 text-muted">Gia sư AI giải thích thêm</div><div class="text-sm pre-wrap mt-1">${esc(aiExplain)}</div></div>` : ''}
        ` : ''}

        <div class="row-between">
          <button type="button" class="btn btn-sm" data-action="listen-nav" data-delta="-1" ${idx === 0 ? 'disabled' : ''}>← Câu trước</button>
          <button type="button" class="btn btn-primary btn-sm" data-action="listen-nav" data-delta="1" ${idx >= list.length - 1 ? 'disabled' : ''}>Câu tiếp →</button>
        </div>
      </div>
    </div>
  `;
}

function renderPassageWithHighlight(passage, evidence, shouldHighlight, esc) {
  const safe = esc(passage || '');
  if (!shouldHighlight || !evidence) return safe;
  const target = esc(evidence);
  const pos = safe.indexOf(target);
  if (pos === -1) return safe;
  return safe.slice(0, pos) + '<mark>' + target + '</mark>' + safe.slice(pos + target.length);
}

function renderReadingPanel(ctx) {
  const { state, ui, isOnline, esc } = ctx;
  const partFilter = ui.readPart || 'all';
  const list = partFilter === 'all' ? READING_QUESTIONS : READING_QUESTIONS.filter((q) => q.part === Number(partFilter));
  const idx = Math.max(0, Math.min(list.length - 1, ui.readIndex || 0));
  const q = list[idx];
  const savedChoice = state.progress.lrAnswers[q.id];
  const answered = savedChoice !== undefined;
  const hasKey = Boolean((state.profile.apiKey || '').trim());
  const aiExplain = ui.aiExplanations[q.id] || '';
  const letters = ['A', 'B', 'C', 'D'];

  return `
    <div class="stack">
      <div class="seg-scroll" role="group" aria-label="Lọc Part Reading">
        ${[['all', 'Tất cả (28)'], ['5', 'Part 5 (12)'], ['6', 'Part 6 (8)'], ['7', 'Part 7 (8)']].map(([val, lbl]) => `
          <button type="button" class="chip ${String(partFilter) === val ? 'is-active' : ''}" data-action="read-part" data-part="${val}">${lbl}</button>
        `).join('')}
      </div>

      <div class="card stack">
        <div class="row-between" style="flex-wrap:wrap;gap:6px;">
          <div class="row-wrap">
            <span class="tag tag-read">${esc(q.partLabel)}</span>
            ${q.title ? `<strong class="text-sm">${esc(q.title)}</strong>` : ''}
          </div>
          <span class="text-xs fw-600 text-muted tabular">Câu ${idx + 1}/${list.length}</span>
        </div>

        ${q.passage ? `
          <div class="passage-box">${renderPassageWithHighlight(q.passage, q.evidence, answered, esc)}</div>
        ` : ''}

        <h3>${esc(q.question)}</h3>

        <div class="options-list">
          ${q.options.map((opt, i) => {
            let cls = '';
            if (answered) {
              if (i === q.answer) cls = 'is-correct';
              else if (i === savedChoice) cls = 'is-wrong';
            }
            return `
              <button type="button" class="option-btn ${cls}" data-action="lr-answer" data-skill="reading" data-id="${q.id}" data-idx="${i}">
                <span class="option-key">${letters[i]}</span>
                <span>${esc(opt)}</span>
              </button>
            `;
          }).join('')}
        </div>

        ${answered ? `
          <div class="surface-note stack-sm">
            <div class="fw-700 ${savedChoice === q.answer ? 'text-ok' : 'text-err'}">${savedChoice === q.answer ? 'Chính xác!' : `Chưa đúng — Đáp án đúng là ${letters[q.answer]}. (Đã lưu vào Sổ lỗi sai)`}</div>
            <div><strong>Giải thích:</strong> ${esc(q.explanation)}</div>
            ${q.grammarPoint ? `<div><span class="tag tag-navy">Trọng tâm: ${esc(q.grammarPoint)}</span></div>` : ''}
            ${q.evidence ? `<div class="text-xs text-muted">Câu bằng chứng đã được tô vàng trong đoạn văn phía trên.</div>` : ''}
          </div>
          <div class="row-wrap">
            <button type="button" class="btn btn-soft btn-sm" data-action="ai-explain" data-skill="reading" data-id="${q.id}" ${!isOnline || !hasKey || ui.explainingId === q.id ? 'disabled' : ''}>
              ${ui.explainingId === q.id ? 'AI đang giải thích...' : 'Nhờ AI giải thích sâu'}
            </button>
            ${!isOnline ? `<small>Cần Online để hỏi Gia sư AI.</small>` : !hasKey ? `<small>Nhập Gemini API Key ở Cài đặt.</small>` : ''}
          </div>
          ${aiExplain ? `<div class="card" style="padding:12px;border-color:var(--dut-navy-border);"><div class="text-xs fw-700 text-muted">Gia sư AI giải thích thêm</div><div class="text-sm pre-wrap mt-1">${esc(aiExplain)}</div></div>` : ''}
        ` : ''}

        <div class="row-between">
          <button type="button" class="btn btn-sm" data-action="read-nav" data-delta="-1" ${idx === 0 ? 'disabled' : ''}>← Câu trước</button>
          <button type="button" class="btn btn-primary btn-sm" data-action="read-nav" data-delta="1" ${idx >= list.length - 1 ? 'disabled' : ''}>Câu tiếp →</button>
        </div>
      </div>
    </div>
  `;
}

function renderSpeakingPanel(ctx) {
  const { state, ui, isOnline, esc } = ctx;
  const partFilter = ui.speakPart || 'all';
  const list = partFilter === 'all' ? SPEAKING_PROMPTS : SPEAKING_PROMPTS.filter((p) => p.part === partFilter);
  const idx = Math.max(0, Math.min(list.length - 1, ui.speakIndex || 0));
  const p = list[idx];
  const hasKey = Boolean((state.profile.apiKey || '').trim());
  const draft = ui.speakDrafts[p.id] || '';
  const selfScore = state.progress.speakingScores[p.id] || 0;
  const timer = ui.speakTimer;
  const phaseLabel = timer.phase === 'prep'
    ? 'Đang chuẩn bị'
    : timer.phase === 'speak'
      ? 'Đang trả lời (Nói!)'
      : 'Sẵn sàng bấm giờ chuẩn ETS';
  const displaySec = timer.phase === 'idle' ? p.prepSec : timer.remaining;
  const recUrl = ui.recordedAudio?.promptId === p.id ? ui.recordedAudio.url : '';
  const recDur = ui.recordedAudio?.promptId === p.id ? ui.recordedAudio.durationSec : 0;
  const feedback = ui.speakFeedback[p.id] || null;

  return `
    <div class="stack">
      <div class="seg-scroll" role="group" aria-label="Chọn phần Speaking">
        ${[['all', 'Tất cả (8)'], ['q1_2', 'Q1–2 Đọc'], ['q3_4', 'Q3–4 Tranh'], ['q5_7', 'Q5–7 Khảo sát'], ['q8_10', 'Q8–10 Bảng tin'], ['q11', 'Q11 Ý kiến']].map(([val, lbl]) => `
          <button type="button" class="chip ${partFilter === val ? 'is-active' : ''}" data-action="speak-part" data-part="${val}">${lbl}</button>
        `).join('')}
      </div>

      <div class="card stack">
        <div class="row-between" style="flex-wrap:wrap;gap:6px;">
          <div class="row-wrap">
            <span class="tag tag-speak">${esc(p.partLabel)}</span>
            <strong class="text-sm">${esc(p.title)}</strong>
          </div>
          <span class="text-xs text-muted tabular">Đề ${idx + 1}/${list.length} • Chuẩn bị ${p.prepSec}s / Nói ${p.speakSec}s</span>
        </div>

        <p class="text-sm text-sec">${esc(p.prompt)}</p>

        ${p.illustration && ILLUSTRATIONS[p.illustration] ? `<div class="scene-frame">${ILLUSTRATIONS[p.illustration]}</div>` : ''}

        ${p.text ? `
          <div class="passage-box">
            <div class="fw-600">${esc(p.text)}</div>
            <div class="mt-2">
              <button type="button" class="btn btn-soft btn-sm" data-action="vocab-speak" data-text="${esc(p.text)}" data-rate="0.92">Nghe mẫu phát âm</button>
            </div>
          </div>
        ` : ''}

        ${p.infoTable ? `
          <div class="card" style="padding:12px;background:var(--surface-subtle);box-shadow:none;">
            <div class="fw-700 text-sm" style="margin-bottom:8px;">${esc(p.infoTitle)}</div>
            <div class="overflow-x">
              <table class="info-table">
                <thead><tr><th>Thời gian</th><th>Nội dung</th><th>Địa điểm / Ghi chú</th></tr></thead>
                <tbody>
                  ${p.infoTable.map((row) => `<tr>${row.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>
        ` : ''}

        ${p.questions ? `
          <div class="surface-note stack-sm">
            ${p.questions.map((qq) => `<div class="text-sm fw-600">• ${esc(qq)}</div>`).join('')}
          </div>
        ` : ''}

        <div class="timer-panel ${timer.phase === 'prep' ? 'phase-prep' : timer.phase === 'speak' ? 'phase-speak' : ''}">
          <span class="tag ${timer.phase === 'speak' ? 'tag-err' : timer.phase === 'prep' ? 'tag-listen' : 'tag-navy'}">${phaseLabel}</span>
          <div class="timer-readout tabular" id="speak-timer-val">${String(Math.floor(displaySec / 60)).padStart(2, '0')}:${String(displaySec % 60).padStart(2, '0')}</div>
          <div class="row-wrap" style="justify-content:center;">
            <button type="button" class="btn btn-primary btn-sm" data-action="speak-timer-start" data-prep="${p.prepSec}" data-speak="${p.speakSec}">
              ${timer.phase === 'idle' ? 'Bắt đầu bấm giờ' : 'Chạy lại từ đầu'}
            </button>
            <button type="button" class="btn btn-sm" data-action="speak-timer-stop" ${timer.phase === 'idle' ? 'disabled' : ''}>Dừng</button>
            ${!ui.isRecording ? `
              <button type="button" class="btn btn-danger btn-sm" data-action="speak-rec-start" data-id="${p.id}">Ghi âm giọng nói</button>
            ` : `
              <button type="button" class="btn btn-ok btn-sm" data-action="speak-rec-stop" data-id="${p.id}">
                <span class="rec-dot"></span> Dừng &amp; Lưu bản ghi
              </button>
            `}
          </div>
          ${ui.recError ? `<div class="text-xs text-err">${esc(ui.recError)}</div>` : ''}
          ${recUrl ? `
            <div style="width:100%;max-width:440px;" class="stack-sm mt-1">
              <div class="text-xs fw-600 text-ok">Đã ghi âm (${recDur}s) — nghe lại hoặc gửi AI chấm:</div>
              <audio controls src="${recUrl}"></audio>
            </div>
          ` : ''}
        </div>

        <div class="field">
          <label for="speak-draft-input">Ghi chú ý tưởng hoặc nội dung bạn vừa nói (tùy chọn)</label>
          <textarea id="speak-draft-input" class="textarea" data-action="speak-draft" data-id="${p.id}" placeholder="Viết nhanh ý chính hoặc bản chép lời nếu bạn muốn AI chấm cả nội dung lẫn bản ghi âm...">${esc(draft)}</textarea>
        </div>

        <div class="row-wrap">
          <button type="button" class="btn btn-primary btn-sm" data-action="speak-ai-grade" data-id="${p.id}" ${!isOnline || !hasKey || ui.gradingDirect ? 'disabled' : ''}>
            ${ui.gradingDirect ? 'AI đang nghe & chấm...' : 'Chấm giọng nói bằng AI'}
          </button>
          <button type="button" class="btn btn-soft btn-sm" data-action="speak-queue" data-id="${p.id}">Lưu vào Hàng đợi Offline</button>
        </div>
        ${!isOnline ? `<small class="text-warn">Đang Offline — hãy bấm "Lưu vào Hàng đợi Offline" để AI chấm sau khi có mạng.</small>` : !hasKey ? `<small>Cần nhập Gemini API Key ở Cài đặt để AI nghe &amp; chấm trực tiếp.</small>` : ''}

        ${feedback ? renderAiFeedbackBlock(feedback, esc) : ''}

        <details class="details-box" data-details-key="sp_${p.id}" ${ui.openDetails?.['sp_' + p.id] ? 'open' : ''}>
          <summary>Khung mẫu câu B1 / B2 &amp; Bài nói mẫu</summary>
          <div class="details-body stack-sm">
            <div><strong>Khung B1 (Đại trà):</strong><div class="pre-wrap text-sm mt-1">${esc(p.templateB1)}</div></div>
            <div><strong>Khung B2 (CLC):</strong><div class="pre-wrap text-sm mt-1">${esc(p.templateB2)}</div></div>
            <div class="surface-note">
              <strong>Bài mẫu:</strong>
              <div class="pre-wrap text-sm mt-1">${esc(p.sampleAnswer)}</div>
              <button type="button" class="btn btn-soft btn-sm mt-2" data-action="vocab-speak" data-text="${esc(p.sampleAnswer)}" data-rate="0.95">Nghe bài mẫu</button>
            </div>
          </div>
        </details>

        <div class="surface-note stack-sm">
          <div class="row-between">
            <label for="speak-self-range" class="fw-600 text-sm">Tự đánh giá bài này (cập nhật Dashboard)</label>
            <strong class="tabular" style="color:var(--skill-speak);">${selfScore}/200</strong>
          </div>
          <input id="speak-self-range" type="range" min="0" max="200" step="10" value="${selfScore}" data-action="speak-self-score" data-id="${p.id}" style="width:100%;accent-color:var(--dut-navy);" />
          <small>Tiêu chí ETS: Phát âm rõ ràng • Trọng âm &amp; ngữ điệu • Ngữ pháp &amp; từ vựng • Mạch lạc đúng câu hỏi.</small>
        </div>

        <div class="row-between">
          <button type="button" class="btn btn-sm" data-action="speak-nav" data-delta="-1" ${idx === 0 ? 'disabled' : ''}>← Đề trước</button>
          <button type="button" class="btn btn-primary btn-sm" data-action="speak-nav" data-delta="1" ${idx >= list.length - 1 ? 'disabled' : ''}>Đề tiếp →</button>
        </div>
      </div>
    </div>
  `;
}

function renderWritingPanel(ctx) {
  const { state, ui, isOnline, esc } = ctx;
  const partFilter = ui.writePart || 'all';
  const list = partFilter === 'all' ? WRITING_PROMPTS : WRITING_PROMPTS.filter((p) => p.part === partFilter);
  const idx = Math.max(0, Math.min(list.length - 1, ui.writeIndex || 0));
  const p = list[idx];
  const hasKey = Boolean((state.profile.apiKey || '').trim());
  const draft = ui.writeDrafts[p.id] || '';
  const words = countWords(draft);
  const offlineResult = ui.writeOfflineResult[p.id] || null;
  const aiFeedback = ui.writeFeedback[p.id] || null;
  const wt = ui.writeTimer;
  const timerSec = wt.promptId === p.id ? wt.remaining : p.timeMin * 60;
  const wordGoal = p.targetWords || (p.type === 'email_response' ? 100 : 12);
  const wordPct = Math.min(100, Math.round((words / wordGoal) * 100));

  return `
    <div class="stack">
      <div class="seg-scroll" role="group" aria-label="Chọn phần Writing">
        ${[['all', 'Tất cả (7)'], ['q1_5', 'Q1–5 Câu theo tranh'], ['q6_7', 'Q6–7 Email'], ['q8', 'Q8 Bài luận']].map(([val, lbl]) => `
          <button type="button" class="chip ${partFilter === val ? 'is-active' : ''}" data-action="write-part" data-part="${val}">${lbl}</button>
        `).join('')}
      </div>

      <div class="card stack">
        <div class="row-between" style="flex-wrap:wrap;gap:6px;">
          <div class="row-wrap">
            <span class="tag tag-write">${esc(p.partLabel)}</span>
            <strong class="text-sm">${esc(p.title)}</strong>
          </div>
          <div class="row">
            <span class="tag tag-navy tabular" id="write-timer-val">${String(Math.floor(timerSec / 60)).padStart(2, '0')}:${String(timerSec % 60).padStart(2, '0')}</span>
            <button type="button" class="btn btn-sm" data-action="write-timer-toggle" data-id="${p.id}" data-min="${p.timeMin}">
              ${wt.running && wt.promptId === p.id ? 'Dừng giờ' : 'Bấm giờ'}
            </button>
          </div>
        </div>

        ${p.illustration && ILLUSTRATIONS[p.illustration] ? `<div class="scene-frame">${ILLUSTRATIONS[p.illustration]}</div>` : ''}

        <div class="passage-box">${esc(p.prompt)}</div>

        ${Array.isArray(p.keywords) ? `
          <div class="row-wrap">
            <span class="text-xs fw-700 text-sec">2 từ khóa bắt buộc:</span>
            ${p.keywords.map((kw) => `<span class="tag tag-write">${esc(kw)}</span>`).join('')}
          </div>
        ` : ''}

        ${Array.isArray(p.tasks) ? `
          <div class="surface-note stack-sm">
            <div class="text-xs fw-700">Checklist yêu cầu đề bài:</div>
            ${p.tasks.map((t) => `<div class="text-sm">• ${esc(t)}</div>`).join('')}
          </div>
        ` : ''}

        <div class="field">
          <div class="row-between">
            <label for="write-draft-input">Bài viết của bạn</label>
            <span class="text-xs fw-700 tabular" id="write-word-count">${words}${p.targetWords ? ` / ${p.targetWords}` : ''} từ</span>
          </div>
          <div class="progress-track" style="height:6px;">
            <div class="progress-fill is-write" id="write-word-bar" style="width:${wordPct}%"></div>
          </div>
          <textarea id="write-draft-input" class="textarea" style="min-height:${p.type === 'opinion_essay' ? '220px' : p.type === 'email_response' ? '155px' : '90px'};" data-action="write-draft" data-id="${p.id}" placeholder="Nhập bài viết tiếng Anh của bạn tại đây...">${esc(draft)}</textarea>
        </div>

        <div class="row-wrap">
          <button type="button" class="btn btn-sm" style="border-color:var(--dut-navy-border);color:var(--dut-navy);" data-action="write-check-offline" data-id="${p.id}">Kiểm tra nhanh Offline</button>
          <button type="button" class="btn btn-primary btn-sm" data-action="write-ai-grade" data-id="${p.id}" ${!isOnline || !hasKey || ui.gradingDirect ? 'disabled' : ''}>
            ${ui.gradingDirect ? 'AI đang chấm...' : 'AI chấm & sửa từng câu'}
          </button>
          <button type="button" class="btn btn-soft btn-sm" data-action="write-queue" data-id="${p.id}">Lưu vào Hàng đợi Offline</button>
        </div>
        ${!isOnline ? `<small class="text-warn">Đang Offline — hãy dùng "Kiểm tra nhanh Offline" hoặc "Lưu vào Hàng đợi Offline".</small>` : !hasKey ? `<small>Nhập Gemini API Key ở Cài đặt để AI sửa từng câu chi tiết.</small>` : ''}

        ${offlineResult ? `
          <div class="card stack-sm" style="padding:12px;background:var(--surface-subtle);box-shadow:none;">
            <div class="row-between" style="flex-wrap:wrap;gap:6px;">
              <strong>Kết quả kiểm tra nhanh Offline</strong>
              <span class="tag tag-navy tabular">${offlineResult.score}/${offlineResult.maxScore} tiêu chí • ~${offlineResult.estimated200}/200</span>
            </div>
            <div class="check-list">
              ${offlineResult.checks.map((c) => `
                <div class="check-row ${c.ok ? 'is-ok' : 'is-warn'}">
                  <strong style="flex-shrink:0;">${c.ok ? '✓' : '!'}</strong>
                  <div><div class="fw-600">${esc(c.label)}</div><div class="text-xs text-sec">${esc(c.detail)}</div></div>
                </div>
              `).join('')}
            </div>
            ${offlineResult.tips.length ? `<div class="text-xs text-sec"><strong>Gợi ý:</strong> ${offlineResult.tips.map((t) => esc(t)).join(' • ')}</div>` : ''}
          </div>
        ` : ''}

        ${aiFeedback ? renderAiFeedbackBlock(aiFeedback, esc) : ''}

        <details class="details-box" data-details-key="wr_${p.id}" ${ui.openDetails?.['wr_' + p.id] ? 'open' : ''}>
          <summary>Khung cấu trúc &amp; Bài viết mẫu đạt B1/B2</summary>
          <div class="details-body stack-sm">
            <div><strong>Gợi ý cấu trúc:</strong><div class="pre-wrap text-sm mt-1">${esc(p.templateB1)}</div></div>
            <div class="surface-note">
              <strong>Bài mẫu tham khảo:</strong>
              <div class="pre-wrap text-sm mt-1">${esc(p.sampleAnswer)}</div>
            </div>
          </div>
        </details>

        <div class="row-between">
          <button type="button" class="btn btn-sm" data-action="write-nav" data-delta="-1" ${idx === 0 ? 'disabled' : ''}>← Đề trước</button>
          <button type="button" class="btn btn-primary btn-sm" data-action="write-nav" data-delta="1" ${idx >= list.length - 1 ? 'disabled' : ''}>Đề tiếp →</button>
        </div>
      </div>
    </div>
  `;
}

function renderMiniTestPanel(ctx) {
  const { ui, state, esc } = ctx;
  const mt = ui.miniTest;
  const history = state.progress.miniTestHistory || [];

  if (!mt) {
    return `
      <div class="stack">
        <div class="card empty-state">
          <h2>Mini-Test Chuẩn đầu ra (16 câu • 15 phút)</h2>
          <p class="text-sm">Gồm 8 câu Nghe (Part 1–4) + 8 câu Đọc (Part 5–7), tự động chấm điểm quy đổi thang 990 và đánh giá Đạt/Chưa đạt theo mục tiêu Bách khoa Đà Nẵng của bạn.</p>
          <button type="button" class="btn btn-primary" data-action="mt-start">Bắt đầu làm Mini-Test</button>
        </div>
        ${history.length ? `
          <div class="card stack-sm">
            <h3>Lịch sử thi thử gần đây</h3>
            ${history.slice(0, 5).map((h) => `
              <div class="surface-note row-between" style="flex-wrap:wrap;gap:6px;">
                <span class="tabular"><strong>${h.totalScore}/990</strong> (Nghe ${h.listenScore} • Đọc ${h.readScore})</span>
                <span class="row">
                  <span class="tag ${h.passed ? 'tag-ok' : 'tag-warn'}">${h.passed ? 'Đạt' : 'Cần cố gắng'}</span>
                  <small>${esc(h.dateLabel)}</small>
                </span>
              </div>
            `).join('')}
          </div>
        ` : ''}
      </div>
    `;
  }

  if (mt.result) {
    const r = mt.result;
    return `
      <div class="card stack">
        <div class="row-between" style="flex-wrap:wrap;gap:8px;">
          <div>
            <h2>Kết quả Mini-Test</h2>
            <small>Quy đổi ước lượng thang điểm TOEIC 990</small>
          </div>
          <span class="tag ${r.passed ? 'tag-ok' : 'tag-warn'}">${r.passed ? 'Đạt chuẩn L&R mục tiêu!' : `Còn thiếu ${r.targetLr - r.totalScore} điểm`}</span>
        </div>
        <div class="grid-3">
          <div class="surface-note" style="text-align:center;">
            <div class="text-xs text-muted">Tổng ước lượng</div>
            <div style="font-size:1.85rem;font-weight:800;color:var(--dut-navy);" class="tabular">${r.totalScore}<span style="font-size:0.9rem;">/990</span></div>
          </div>
          <div class="surface-note" style="text-align:center;">
            <div class="text-xs text-muted">Listening (${r.lCorrect}/${r.lTotal})</div>
            <div style="font-size:1.55rem;font-weight:800;color:var(--skill-listen);" class="tabular">${r.listenScore}</div>
          </div>
          <div class="surface-note" style="text-align:center;">
            <div class="text-xs text-muted">Reading (${r.rCorrect}/${r.rTotal})</div>
            <div style="font-size:1.55rem;font-weight:800;color:var(--skill-read);" class="tabular">${r.readScore}</div>
          </div>
        </div>
        <div class="row-wrap">
          <button type="button" class="btn btn-primary" data-action="mt-start">Làm đề Mini-Test mới</button>
          <button type="button" class="btn" data-action="nav" data-view="practice" data-sub="errors">Xem Sổ lỗi sai</button>
        </div>
      </div>
    `;
  }

  const mm = String(Math.floor(mt.remaining / 60)).padStart(2, '0');
  const ss = String(mt.remaining % 60).padStart(2, '0');
  const answeredCount = Object.keys(mt.answers).length;
  const letters = ['A', 'B', 'C', 'D'];

  return `
    <div class="stack">
      <div class="card row-between" style="position:sticky;top:64px;z-index:20;flex-wrap:wrap;gap:8px;padding:12px 14px;">
        <div class="row">
          <span class="tag tag-navy tabular" id="mt-timer-val">${mm}:${ss}</span>
          <span class="text-sm fw-600 tabular">Đã chọn: ${answeredCount}/${mt.questions.length}</span>
        </div>
        <button type="button" class="btn btn-primary btn-sm" data-action="mt-submit">Nộp bài &amp; Chấm điểm</button>
      </div>

      ${mt.questions.map((q, qi) => `
        <div class="card stack-sm">
          <div class="row-between">
            <span class="tag ${q.part <= 4 ? 'tag-listen' : 'tag-read'}">Câu ${qi + 1} • ${esc(q.partLabel)}</span>
            ${q.part <= 4 ? `<button type="button" class="btn btn-soft btn-sm" data-action="listen-play" data-id="${q.id}">Nghe câu ${qi + 1}</button>` : ''}
          </div>
          ${q.illustration && ILLUSTRATIONS[q.illustration] ? `<div class="scene-frame">${ILLUSTRATIONS[q.illustration]}</div>` : ''}
          ${q.passage ? `<div class="passage-box">${esc(q.passage)}</div>` : ''}
          <div class="fw-600 text-sm">${esc(q.question)}</div>
          <div class="options-list">
            ${q.options.map((opt, oi) => `
              <button type="button" class="option-btn ${mt.answers[q.id] === oi ? 'is-selected' : ''}" data-action="mt-pick" data-id="${q.id}" data-idx="${oi}">
                <span class="option-key">${letters[oi]}</span>
                <span>${esc(opt)}</span>
              </button>
            `).join('')}
          </div>
        </div>
      `).join('')}

      <button type="button" class="btn btn-primary btn-block" data-action="mt-submit">Nộp bài &amp; Xem điểm quy đổi</button>
    </div>
  `;
}

function renderErrorNotebookPanel(ctx) {
  const { state, ui, esc } = ctx;
  const allLr = [...LISTENING_QUESTIONS, ...READING_QUESTIONS];
  const byId = Object.fromEntries(allLr.map((q) => [q.id, q]));
  const items = (state.progress.errorIds || []).map((id) => byId[id]).filter(Boolean);
  const letters = ['A', 'B', 'C', 'D'];

  if (!items.length) {
    return `
      <div class="card empty-state">
        <h3>Sổ lỗi sai đang trống</h3>
        <p class="text-sm">Mọi câu Nghe/Đọc bạn làm sai sẽ tự động được lưu ở đây để ôn lại cho đến khi làm đúng.</p>
        <button type="button" class="btn btn-primary" data-action="practice-tab" data-tab="listening">Luyện Nghe ngay</button>
      </div>
    `;
  }

  return `
    <div class="stack">
      <div class="banner banner-info">
        <span>Bạn có <strong>${items.length}</strong> câu cần làm lại. Chọn đúng đáp án để gỡ khỏi Sổ lỗi sai!</span>
      </div>
      ${items.map((q) => {
        const retryPick = ui.errorRetries[q.id];
        const retryDone = retryPick !== undefined;
        return `
          <div class="card stack-sm">
            <div class="row-between" style="flex-wrap:wrap;gap:6px;">
              <span class="tag ${q.part <= 4 ? 'tag-listen' : 'tag-read'}">${esc(q.partLabel)}</span>
              ${q.part <= 4 ? `<button type="button" class="btn btn-soft btn-sm" data-action="listen-play" data-id="${q.id}">Nghe lại</button>` : ''}
            </div>
            ${q.passage ? `<div class="passage-box text-sm">${esc(q.passage)}</div>` : ''}
            <div class="fw-600 text-sm">${esc(q.question)}</div>
            <div class="options-list">
              ${q.options.map((opt, i) => {
                let cls = '';
                if (retryDone) {
                  if (i === q.answer) cls = 'is-correct';
                  else if (i === retryPick) cls = 'is-wrong';
                }
                return `
                  <button type="button" class="option-btn ${cls}" data-action="err-retry" data-id="${q.id}" data-idx="${i}">
                    <span class="option-key">${letters[i]}</span>
                    <span>${esc(opt)}</span>
                  </button>
                `;
              }).join('')}
            </div>
            ${retryDone ? `
              <div class="surface-note text-sm">
                <strong>${retryPick === q.answer ? 'Tuyệt vời! Đã nắm chắc — sẽ gỡ khỏi sổ.' : `Đáp án đúng là ${letters[q.answer]}.`}</strong>
                <div class="mt-1">${esc(q.explanation)}</div>
              </div>
            ` : ''}
          </div>
        `;
      }).join('')}
    </div>
  `;
}
