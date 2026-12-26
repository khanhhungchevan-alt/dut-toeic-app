import { VOCAB_THEMES, VOCAB_CARDS, GRAMMAR_GUIDES } from '../data/vocabulary.js';

export function renderVocabularyView(ctx) {
  const { state, ui, esc } = ctx;
  const sub = ui.vocabTab || 'cards';
  const srs = state.progress.srs || {};
  const now = Date.now();

  const dueCount = VOCAB_CARDS.filter((c) => {
    const rec = srs[c.id];
    return !rec || !rec.dueAt || rec.dueAt <= now;
  }).length;
  const masteredCount = VOCAB_CARDS.filter((c) => srs[c.id]?.status === 'mastered').length;

  let bodyHtml = '';
  if (sub === 'cards') {
    bodyHtml = renderFlashcardPanel(ctx, srs, dueCount);
  } else if (sub === 'quiz') {
    bodyHtml = renderVocabQuizPanel(ctx);
  } else {
    bodyHtml = renderGrammarPanel(ctx);
  }

  return `
    <div class="stack">
      <div class="page-head">
        <div class="row-between" style="flex-wrap:wrap;gap:8px;">
          <h1>Từ vựng &amp; Sổ tay B1/B2</h1>
          <div class="row">
            <span class="tag tag-navy tabular">Cần ôn: ${dueCount}</span>
            <span class="tag tag-ok tabular">Thuộc: ${masteredCount}/60</span>
          </div>
        </div>
        <p>Bộ 60 từ vựng TOEIC trọng tâm theo 6 chủ đề + 10 bảng tóm tắt ngữ pháp &amp; công thức Nói/Viết.</p>
      </div>

      <div class="seg-scroll">
        <div class="seg-bar" role="tablist" aria-label="Chế độ học từ vựng">
          <button type="button" class="seg-btn ${sub === 'cards' ? 'is-active' : ''}" data-action="vocab-tab" data-tab="cards">Thẻ lật SRS</button>
          <button type="button" class="seg-btn ${sub === 'quiz' ? 'is-active' : ''}" data-action="vocab-tab" data-tab="quiz">Kiểm tra nhanh</button>
          <button type="button" class="seg-btn ${sub === 'grammar' ? 'is-active' : ''}" data-action="vocab-tab" data-tab="grammar">Ngữ pháp &amp; Công thức</button>
        </div>
      </div>

      ${bodyHtml}
    </div>
  `;
}

function renderFlashcardPanel(ctx, srs) {
  const { ui, esc } = ctx;
  const theme = ui.vocabTheme || 'all';
  const list = theme === 'all' ? VOCAB_CARDS : VOCAB_CARDS.filter((c) => c.theme === theme);
  const idx = Math.max(0, Math.min(list.length - 1, ui.vocabIndex || 0));
  const card = list[idx];
  const cardSrs = srs[card.id];
  const flipped = Boolean(ui.vocabFlipped);
  const statusLabel = cardSrs?.status === 'mastered'
    ? 'Đã thuộc'
    : cardSrs?.status === 'learning'
      ? 'Đang học lại'
      : cardSrs?.status === 'review'
        ? 'Cần ôn'
        : 'Từ mới';

  return `
    <div class="stack">
      <div class="seg-scroll" role="group" aria-label="Chủ đề từ vựng">
        ${VOCAB_THEMES.map((t) => `
          <button type="button" class="chip ${theme === t.id ? 'is-active' : ''}" data-action="vocab-theme" data-theme="${t.id}">
            ${esc(t.label)}
          </button>
        `).join('')}
      </div>

      <div class="row-between">
        <span class="text-sm fw-600 tabular">Thẻ ${idx + 1} / ${list.length}</span>
        <span class="tag ${cardSrs?.status === 'mastered' ? 'tag-ok' : cardSrs?.status === 'learning' ? 'tag-warn' : 'tag-navy'}">${statusLabel}</span>
      </div>

      <div class="flashcard-stage">
        <div class="flashcard ${flipped ? 'is-flipped' : ''}" role="button" tabindex="0" data-action="vocab-flip" aria-label="Chạm để lật thẻ từ vựng">
          <div class="flashcard-face">
            <div class="row-between">
              <span class="tag tag-navy">${esc(card.pos)}</span>
              <small>Chạm thẻ để xem nghĩa</small>
            </div>
            <div class="stack-sm" style="align-items:center;">
              <div class="fc-word">${esc(card.word)}</div>
              <div class="fc-ipa">${esc(card.ipa)}</div>
            </div>
            <div class="row" style="justify-content:center;gap:8px;">
              <button type="button" class="btn btn-soft btn-sm" data-action="vocab-speak" data-text="${esc(card.word)}" data-rate="1.0">Nghe chuẩn</button>
              <button type="button" class="btn btn-sm" data-action="vocab-speak" data-text="${esc(card.word)}" data-rate="0.72">Nghe chậm</button>
            </div>
          </div>

          <div class="flashcard-face flashcard-back">
            <div class="row-between">
              <span class="tag tag-navy">${esc(card.word)} (${esc(card.pos)})</span>
              <small>Chạm để quay lại</small>
            </div>
            <div class="fc-meaning">${esc(card.meaningVi)}</div>
            <div class="surface-note" style="background:var(--surface-card);">
              <div class="fw-600 text-sm">${esc(card.example)}</div>
              <div class="text-xs text-sec mt-1">${esc(card.exampleVi)}</div>
            </div>
            <div class="row-between" style="flex-wrap:wrap;gap:6px;">
              <small><strong>Họ từ:</strong> ${esc(card.family)}</small>
              <button type="button" class="btn btn-soft btn-sm" data-action="vocab-speak" data-text="${esc(card.example)}" data-rate="0.95">Nghe ví dụ</button>
            </div>
          </div>
        </div>
      </div>

      <div class="grid-3" style="max-width:540px;width:100%;margin:0 auto;">
        <button type="button" class="btn btn-danger" data-action="vocab-rate" data-id="${card.id}" data-rating="again">Quên (10p)</button>
        <button type="button" class="btn" style="border-color:var(--dut-navy-border);color:var(--dut-navy);" data-action="vocab-rate" data-id="${card.id}" data-rating="good">Tạm nhớ</button>
        <button type="button" class="btn btn-ok" data-action="vocab-rate" data-id="${card.id}" data-rating="easy">Đã thuộc</button>
      </div>

      <div class="row-between" style="max-width:540px;width:100%;margin:0 auto;">
        <button type="button" class="btn btn-sm" data-action="vocab-nav" data-delta="-1" ${idx === 0 ? 'disabled' : ''}>← Trước</button>
        <button type="button" class="btn btn-sm" data-action="vocab-flip">${flipped ? 'Úp mặt trước' : 'Lật xem nghĩa'}</button>
        <button type="button" class="btn btn-sm" data-action="vocab-nav" data-delta="1" ${idx >= list.length - 1 ? 'disabled' : ''}>Tiếp →</button>
      </div>
    </div>
  `;
}

function renderVocabQuizPanel(ctx) {
  const { ui, esc } = ctx;
  const quiz = ui.vocabQuiz;
  if (!quiz) {
    return `
      <div class="card empty-state">
        <h3>Kiểm tra nhanh từ vựng (8 câu trắc nghiệm)</h3>
        <p class="text-sm">Hệ thống chọn ngẫu nhiên 8 từ trong kho 60 từ TOEIC cốt lõi để đo tốc độ nhớ nghĩa.</p>
        <button type="button" class="btn btn-primary" data-action="vquiz-start">Bắt đầu kiểm tra nhanh</button>
      </div>
    `;
  }

  if (quiz.finished) {
    return `
      <div class="card stack" style="text-align:center;">
        <h2>Kết quả kiểm tra nhanh</h2>
        <div style="font-size:2.2rem;font-weight:800;color:var(--dut-navy);" class="tabular">${quiz.score} / ${quiz.items.length}</div>
        <p class="text-sm text-sec">${quiz.score >= 6 ? 'Rất tốt! Bạn nắm vững nhóm từ vựng này.' : 'Hãy ôn thêm bằng Flashcard SRS những từ còn nhầm nhé.'}</p>
        <div class="row" style="justify-content:center;flex-wrap:wrap;">
          <button type="button" class="btn btn-primary" data-action="vquiz-start">Làm lượt mới</button>
          <button type="button" class="btn" data-action="vocab-tab" data-tab="cards">Quay lại Thẻ lật</button>
        </div>
      </div>
    `;
  }

  const cur = quiz.items[quiz.index];
  const answered = quiz.selected !== null;

  return `
    <div class="card stack">
      <div class="row-between">
        <span class="tag tag-navy tabular">Câu ${quiz.index + 1}/${quiz.items.length}</span>
        <span class="text-sm fw-600 tabular">Đúng: ${quiz.score}</span>
      </div>
      <div class="stack-sm" style="text-align:center;padding:8px 0;">
        <div style="font-size:1.75rem;font-weight:800;">${esc(cur.word)}</div>
        <div class="text-sm text-muted">${esc(cur.ipa)} • (${esc(cur.pos)})</div>
        <div>
          <button type="button" class="btn btn-soft btn-sm" data-action="vocab-speak" data-text="${esc(cur.word)}" data-rate="0.95">Nghe phát âm</button>
        </div>
      </div>
      <div class="options-list">
        ${cur.options.map((opt, i) => {
          let cls = '';
          if (answered) {
            if (i === cur.answer) cls = 'is-correct';
            else if (i === quiz.selected) cls = 'is-wrong';
          }
          return `
            <button type="button" class="option-btn ${cls}" data-action="vquiz-pick" data-idx="${i}" ${answered ? 'disabled' : ''}>
              <span class="option-key">${['A', 'B', 'C', 'D'][i]}</span>
              <span>${esc(opt)}</span>
            </button>
          `;
        }).join('')}
      </div>
      ${answered ? `
        <div class="surface-note">
          <strong>Ví dụ:</strong> ${esc(cur.example)}<br/>
          <span class="text-xs text-muted">${esc(cur.exampleVi)}</span>
        </div>
        <button type="button" class="btn btn-primary" data-action="vquiz-next">
          ${quiz.index >= quiz.items.length - 1 ? 'Xem kết quả' : 'Câu tiếp theo →'}
        </button>
      ` : ''}
    </div>
  `;
}

function renderGrammarPanel(ctx) {
  const { esc } = ctx;
  return `
    <div class="stack">
      ${GRAMMAR_GUIDES.map((g, i) => `
        <details class="details-box" ${i < 2 ? 'open' : ''}>
          <summary>
            <span><span class="tag tag-navy" style="margin-right:6px;">${esc(g.category)}</span> ${esc(g.title)}</span>
          </summary>
          <div class="details-body stack-sm">
            <p class="fw-600 text-sm">${esc(g.summary)}</p>
            <ul class="guide-steps">
              ${g.points.map((pt) => `<li>${esc(pt)}</li>`).join('')}
            </ul>
          </div>
        </details>
      `).join('')}
    </div>
  `;
}
