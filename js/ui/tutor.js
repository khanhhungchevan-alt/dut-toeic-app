import { VOCAB_CARDS, GRAMMAR_GUIDES } from '../data/vocabulary.js';
import { getActiveTarget } from '../core/scoring.js';

export function renderTutorView(ctx) {
  const { state, queueItems, ui, isOnline, esc } = ctx;
  const target = getActiveTarget(state.profile);
  const pendingItems = queueItems.filter((i) => i.status === 'pending');
  const gradedItems = queueItems.filter((i) => i.status === 'graded');
  const hasKey = Boolean((state.profile.apiKey || '').trim());
  const q = (ui.offlineSearch || '').trim().toLowerCase();

  let searchHtml = '';
  if (q.length >= 2) {
    const matchedGrammar = GRAMMAR_GUIDES.filter((g) =>
      `${g.title} ${g.summary} ${g.category} ${g.points.join(' ')}`.toLowerCase().includes(q)
    );
    const matchedVocab = VOCAB_CARDS.filter((v) =>
      `${v.word} ${v.meaningVi} ${v.example} ${v.family}`.toLowerCase().includes(q)
    );
    if (!matchedGrammar.length && !matchedVocab.length) {
      searchHtml = `<div class="surface-note">Không tìm thấy kết quả cho "<strong>${esc(ui.offlineSearch)}</strong>". Thử tìm: <em>despite, email, invoice, passive, speaking...</em></div>`;
    } else {
      searchHtml = `
        <div class="stack-sm">
          ${matchedGrammar.slice(0, 4).map((g) => `
            <div class="surface-note">
              <span class="tag tag-navy">${esc(g.category)}</span>
              <div class="fw-700 mt-1">${esc(g.title)}</div>
              <div class="text-xs mt-1">${esc(g.points[0] || g.summary)}</div>
            </div>
          `).join('')}
          ${matchedVocab.slice(0, 6).map((v) => `
            <div class="surface-note row-between" style="flex-wrap:wrap;gap:6px;">
              <div><strong>${esc(v.word)}</strong> <small>(${esc(v.pos)}) ${esc(v.ipa)}</small> — ${esc(v.meaningVi)}</div>
              <button type="button" class="btn btn-soft btn-sm" data-action="vocab-speak" data-text="${esc(v.word)}" data-rate="0.95">Nghe</button>
            </div>
          `).join('')}
        </div>
      `;
    }
  }

  return `
    <div class="stack-lg">
      <div class="page-head">
        <h1>Gia sư AI &amp; Hàng đợi Offline</h1>
        <p>Tích hợp Gemini AI chấm điểm Nói/Viết theo thang 200 ETS khi Online, và tra cứu nhanh ngữ pháp/từ vựng ngay cả khi không có mạng.</p>
      </div>

      ${!isOnline ? `
        <div class="banner banner-warn">
          <div><strong>Đang ở chế độ Offline.</strong> Bạn vẫn lưu bài Nói/Viết vào Hàng đợi và tra cứu nhanh bên dưới. Khi bật Internet lại, bấm "Chấm tất cả bằng AI".</div>
          <button type="button" class="btn btn-sm" data-action="toggle-offline">Kiểm tra mạng / Bật Online</button>
        </div>
      ` : !hasKey ? `
        <div class="banner banner-info">
          <div><strong>Chưa có Gemini API Key.</strong> Nhập key miễn phí từ Google AI Studio trong Cài đặt để bật AI chấm giọng nói, sửa bài viết &amp; chat 1-1.</div>
          <button type="button" class="btn btn-primary btn-sm" data-action="nav" data-view="settings">Nhập API Key</button>
        </div>
      ` : `
        <div class="banner banner-ok">
          <div><strong>Gia sư AI sẵn sàng</strong> • Model: <span class="inline-code">${esc(state.profile.aiModel || 'gemini-2.5-flash')}</span> • Mục tiêu: ${esc(target.shortName)}</div>
          <span class="tag tag-ok">Online</span>
        </div>
      `}

      <section class="card stack">
        <div class="row-between" style="flex-wrap:wrap;gap:8px;">
          <div>
            <h2>Hàng đợi bài chờ AI chấm</h2>
            <small>${pendingItems.length} bài đang chờ • ${gradedItems.length} bài đã chấm xong</small>
          </div>
          <div class="row-wrap">
            ${gradedItems.length > 0 ? `<button type="button" class="btn btn-sm" data-action="queue-clear-graded">Dọn bài đã chấm</button>` : ''}
            <button type="button" class="btn btn-primary btn-sm" data-action="queue-grade-all" ${!isOnline || !hasKey || !pendingItems.length || ui.gradingQueue ? 'disabled' : ''}>
              ${ui.gradingQueue ? 'Đang chấm...' : `Chấm tất cả (${pendingItems.length})`}
            </button>
          </div>
        </div>

        ${queueItems.length === 0 ? `
          <div class="empty-state">
            <p class="text-sm">Chưa có bài nào trong Hàng đợi.</p>
            <small>Vào mục <strong>Luyện 4KN → Nói hoặc Viết</strong> và bấm "Lưu vào Hàng đợi Offline" để gom bài chấm một lần.</small>
          </div>
        ` : `
          <div class="stack-sm">
            ${queueItems.map((item) => renderQueueItemCard(item, isOnline, hasKey, ui.gradingId, esc)).join('')}
          </div>
        `}
      </section>

      <section class="card stack">
        <div class="row-between" style="flex-wrap:wrap;gap:8px;">
          <div>
            <h2>Chat Gia sư TOEIC 1-1</h2>
            <small>Hỏi ngữ pháp, mẹo tránh bẫy Part 1–7, hoặc nhờ viết lại câu chuẩn B1/B2</small>
          </div>
          ${(state.chatHistory || []).length > 0 ? `<button type="button" class="btn btn-sm" data-action="chat-clear">Xóa lịch sử</button>` : ''}
        </div>

        <div class="seg-scroll" role="group" aria-label="Câu hỏi gợi ý nhanh">
          <button type="button" class="chip" data-action="chat-quick" data-msg="Lập kế hoạch 4 tuần đạt chuẩn đầu ra ${esc(target.shortName)} ĐH Bách khoa Đà Nẵng (L&R ${target.lr}, S ${target.speaking}, W ${target.writing}).">Lộ trình 4 tuần ${esc(target.cefr)}</button>
          <button type="button" class="chip" data-action="chat-quick" data-msg="Phân biệt nhanh cách dùng although, despite, because, because of trong TOEIC Part 5 kèm ví dụ.">Phân biệt Although/Despite</button>
          <button type="button" class="chip" data-action="chat-quick" data-msg="Cho tôi khung câu mẫu Speaking Q3–4 mô tả tranh dễ thuộc nhất đạt mức ${target.speaking}+.">Khung Speaking Q3–4</button>
          <button type="button" class="chip" data-action="chat-quick" data-msg="Sửa giúp tôi câu này và giải thích lỗi: He are inspect the machine yesterday.">Nhờ sửa 1 câu lỗi</button>
        </div>

        <div class="chat-log" id="chat-log" aria-live="polite">
          ${(state.chatHistory || []).length === 0 ? `
            <div class="chat-msg is-assistant">Xin chào! Mình là Gia sư AI luyện TOEIC 4 kỹ năng cho bạn (mục tiêu <strong>${esc(target.name)}</strong>). Hãy chọn 1 câu hỏi gợi ý phía trên hoặc nhập câu hỏi của bạn bên dưới nhé.</div>
          ` : state.chatHistory.map((m) => `
            <div class="chat-msg ${m.role === 'user' ? 'is-user' : 'is-assistant'}">${esc(m.text)}</div>
          `).join('')}
          ${ui.chatBusy ? `<div class="chat-msg is-assistant">Đang soạn câu trả lời...</div>` : ''}
        </div>

        <form class="row" data-form="chat" style="gap:8px;align-items:stretch;">
          <input type="text" id="chat-input" class="input" placeholder="${isOnline ? 'Nhập câu hỏi TOEIC bằng tiếng Việt hoặc Anh...' : 'Đang Offline — hãy dùng ô Tra cứu nhanh bên dưới'}" value="${esc(ui.chatDraft || '')}" aria-label="Tin nhắn gửi Gia sư AI" />
          <button type="submit" class="btn btn-primary" ${!isOnline || !hasKey || ui.chatBusy ? 'disabled' : ''}>Gửi</button>
        </form>
      </section>

      <section class="card stack">
        <div>
          <h2>Tra cứu nhanh Offline (100% không cần mạng)</h2>
          <small>Tìm nhanh công thức ngữ pháp, mẫu Nói/Viết và nghĩa của 60 từ vựng TOEIC cốt lõi.</small>
        </div>
        <input type="search" id="offline-search-input" class="input" placeholder="VD: despite, passive, email, invoice, maintain..." value="${esc(ui.offlineSearch || '')}" aria-label="Tìm kiếm nhanh ngữ pháp và từ vựng offline" />
        ${searchHtml}
      </section>
    </div>
  `;
}

function renderQueueItemCard(item, isOnline, hasKey, gradingId, esc) {
  const isBusy = gradingId === item.id;
  const dateStr = item.createdAt ? new Date(item.createdAt).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' }) : '';
  const fb = item.feedback;

  return `
    <div class="card" style="padding:12px;background:var(--surface-subtle);box-shadow:none;">
      <div class="row-between" style="flex-wrap:wrap;gap:6px;">
        <div class="row-wrap">
          <span class="tag ${item.skill === 'speaking' ? 'tag-speak' : 'tag-write'}">${item.skill === 'speaking' ? 'Speaking' : 'Writing'}</span>
          <strong class="text-sm">${esc(item.promptTitle || item.promptId)}</strong>
          <small>${esc(dateStr)}</small>
        </div>
        <span class="tag ${item.status === 'graded' ? 'tag-ok' : 'tag-warn'}">${item.status === 'graded' ? 'Đã chấm' : 'Chờ AI'}</span>
      </div>

      ${item.userText ? `<p class="text-sm text-sec mt-2 pre-wrap">${esc(item.userText.length > 220 ? item.userText.slice(0, 220) + '…' : item.userText)}</p>` : ''}
      ${item.audioDurationSec ? `<div class="text-xs text-muted mt-1">Ghi âm đính kèm: ${item.audioDurationSec}s ${item.audioBlob ? '• Sẵn sàng gửi AI nghe' : '• (Chỉ lưu văn bản trong chế độ bộ nhớ dự phòng)'}</div>` : ''}
      ${item.errorMsg ? `<div class="text-xs text-err mt-1">${esc(item.errorMsg)}</div>` : ''}

      ${fb ? renderAiFeedbackBlock(fb, esc) : ''}

      <div class="row-wrap mt-2">
        ${item.audioBlob ? `<button type="button" class="btn btn-sm" data-action="queue-play" data-id="${item.id}">Nghe lại bản ghi</button>` : ''}
        ${item.status === 'pending' ? `
          <button type="button" class="btn btn-primary btn-sm" data-action="queue-grade-one" data-id="${item.id}" ${!isOnline || !hasKey || isBusy ? 'disabled' : ''}>
            ${isBusy ? 'Đang chấm...' : 'Chấm ngay bằng AI'}
          </button>
        ` : ''}
        <button type="button" class="btn btn-danger btn-sm" data-action="queue-delete" data-id="${item.id}">Xóa</button>
      </div>
    </div>
  `;
}

export function renderAiFeedbackBlock(fb, esc) {
  if (!fb) return '';
  return `
    <div class="card mt-2 stack-sm" style="padding:12px;border-color:var(--dut-navy-border);">
      <div class="row-between" style="flex-wrap:wrap;gap:6px;">
        <div class="row-wrap">
          ${fb.score200 !== null && fb.score200 !== undefined ? `<span class="tag tag-navy tabular" style="font-size:0.86rem;">Ước lượng: ${fb.score200}/200</span>` : ''}
          ${fb.cefr ? `<span class="tag tag-ok">${esc(fb.cefr)}</span>` : ''}
        </div>
        <small>Phản hồi từ Gia sư AI</small>
      </div>
      <p class="text-sm">${esc(fb.summary || '')}</p>
      ${Array.isArray(fb.strengths) && fb.strengths.length ? `
        <div class="text-xs"><strong>Điểm tốt:</strong> ${fb.strengths.map((s) => esc(s)).join(' • ')}</div>
      ` : ''}
      ${Array.isArray(fb.mistakes) && fb.mistakes.length ? `
        <div class="stack-sm">
          <div class="text-xs fw-700">Lỗi cần sửa:</div>
          ${fb.mistakes.map((m) => `
            <div class="mistake-row">
              ${m.original ? `<span class="mistake-orig">${esc(m.original)}</span>` : ''}
              ${m.corrected ? `<span class="mistake-fix">→ ${esc(m.corrected)}</span>` : ''}
              ${m.explanation ? `<span class="text-xs text-sec">${esc(m.explanation)}</span>` : ''}
            </div>
          `).join('')}
        </div>
      ` : ''}
      ${fb.improvedSample ? `
        <div class="surface-note">
          <div class="text-xs fw-700">Phiên bản nâng cấp mẫu:</div>
          <div class="text-sm mt-1 pre-wrap">${esc(fb.improvedSample)}</div>
        </div>
      ` : ''}
      ${fb.studyTip ? `<div class="text-xs text-ok"><strong>Gợi ý tiếp theo:</strong> ${esc(fb.studyTip)}</div>` : ''}
    </div>
  `;
}
