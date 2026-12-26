import { DUT_PRESETS, getActiveTarget } from '../core/scoring.js';

export function renderSettingsView(ctx) {
  const { state, isOnline, swStatus, ui, esc } = ctx;
  const target = getActiveTarget(state.profile);
  const custom = state.profile.customTarget || { lr: target.lr, speaking: target.speaking, writing: target.writing };

  return `
    <div class="stack-lg">
      <div class="page-head">
        <h1>Cài đặt &amp; Cài lên iPhone</h1>
        <p>Tùy chỉnh chuẩn đầu ra ĐH Bách khoa Đà Nẵng, kết nối Gia sư AI Gemini và hướng dẫn cài đặt PWA.</p>
      </div>

      <section class="card stack">
        <h2>Trạng thái Mạng &amp; Offline</h2>
        <div class="switch-row">
          <div>
            <div class="fw-600 text-sm">Chế độ Offline thủ công</div>
            <small>Bật để kiểm tra học 100% không cần mạng (tạm ngắt gọi AI).</small>
          </div>
          <label class="toggle">
            <input type="checkbox" data-action="toggle-offline-checkbox" ${state.profile.forceOffline ? 'checked' : ''} aria-label="Bật chế độ Offline thủ công" />
            <span class="toggle-slider"></span>
          </label>
        </div>
        <div class="surface-note row-between" style="flex-wrap:wrap;gap:8px;">
          <span>Trạng thái hiện tại: <strong class="${isOnline ? 'text-ok' : 'text-warn'}">${isOnline ? 'Đang Online' : 'Đang Offline'}</strong></span>
          <span class="text-xs text-muted">Bộ nhớ Offline: ${esc(swStatus)}</span>
        </div>
        <div class="switch-row">
          <div>
            <div class="fw-600 text-sm">Giao diện tối (Dark Mode)</div>
            <small>Dịu mắt khi ôn thi buổi tối trên iPhone.</small>
          </div>
          <label class="toggle">
            <input type="checkbox" data-action="toggle-theme" ${state.profile.theme === 'dark' ? 'checked' : ''} aria-label="Bật giao diện tối" />
            <span class="toggle-slider"></span>
          </label>
        </div>
      </section>

      <section class="card stack">
        <div class="row-between" style="flex-wrap:wrap;gap:8px;">
          <div>
            <h2>Cấu hình Gia sư AI (Google Gemini)</h2>
            <small>API key lưu riêng trên máy bạn, không gửi đi bất kỳ máy chủ trung gian nào.</small>
          </div>
          <span class="tag ${state.profile.apiKey ? 'tag-ok' : 'tag-warn'}">${state.profile.apiKey ? 'Đã lưu key' : 'Chưa nhập key'}</span>
        </div>

        <div class="field">
          <label for="ai-key-input">Gemini API Key</label>
          <div class="row" style="gap:8px;">
            <input id="ai-key-input" type="${ui.showApiKey ? 'text' : 'password'}" class="input" placeholder="Dán key AIza... từ Google AI Studio" value="${esc(state.profile.apiKey || '')}" autocomplete="off" />
            <button type="button" class="btn btn-sm" data-action="toggle-show-key">${ui.showApiKey ? 'Ẩn' : 'Hiện'}</button>
          </div>
        </div>

        <div class="field">
          <label for="ai-model-select">Chọn model AI</label>
          <select id="ai-model-select" class="select">
            <option value="gemini-2.5-flash" ${state.profile.aiModel === 'gemini-2.5-flash' ? 'selected' : ''}>gemini-2.5-flash (Khuyên dùng — nhanh &amp; nghe audio tốt)</option>
            <option value="gemini-2.0-flash" ${state.profile.aiModel === 'gemini-2.0-flash' ? 'selected' : ''}>gemini-2.0-flash (Nhẹ, dự phòng)</option>
            <option value="gemini-2.5-pro" ${state.profile.aiModel === 'gemini-2.5-pro' ? 'selected' : ''}>gemini-2.5-pro (Chấm kỹ hơn, chậm hơn)</option>
          </select>
        </div>

        <div class="row-wrap">
          <button type="button" class="btn btn-primary" data-action="save-ai-settings">Lưu cấu hình AI</button>
          <button type="button" class="btn" data-action="test-ai-key" ${ui.testingKey ? 'disabled' : ''}>
            ${ui.testingKey ? 'Đang kiểm tra...' : 'Kiểm tra kết nối AI'}
          </button>
        </div>
        ${ui.aiTestResult ? `<div class="banner ${ui.aiTestResult.ok ? 'banner-ok' : 'banner-err'} text-sm">${esc(ui.aiTestResult.msg)}</div>` : ''}

        <details class="details-box">
          <summary>Cách lấy Gemini API Key miễn phí (1 phút)</summary>
          <div class="details-body">
            <ol class="guide-steps">
              <li>Mở trang <strong>aistudio.google.com/apikey</strong> bằng tài khoản Google cá nhân.</li>
              <li>Bấm <strong>Create API key</strong> → chọn Copy chuỗi bắt đầu bằng <span class="inline-code">AIza...</span>.</li>
              <li>Dán vào ô phía trên và bấm <strong>Lưu cấu hình AI</strong> → <strong>Kiểm tra kết nối</strong>.</li>
            </ol>
          </div>
        </details>
      </section>

      <section class="card stack">
        <h2>Chuẩn đầu ra ĐH Bách khoa – ĐH Đà Nẵng</h2>
        <div class="grid-2">
          <button type="button" class="btn ${state.profile.track === 'dai_tra' && !state.profile.customTarget ? 'btn-primary' : ''}" data-action="apply-preset" data-track="dai_tra">
            Hệ Đại trà / Kỹ sư (B1: 450 • 120 • 120)
          </button>
          <button type="button" class="btn ${state.profile.track === 'clc' && !state.profile.customTarget ? 'btn-primary' : ''}" data-action="apply-preset" data-track="clc">
            Hệ CLC (B2: 600 • 160 • 150)
          </button>
        </div>

        <div class="grid-3">
          <div class="field">
            <label for="target-lr">Nghe + Đọc (10–990)</label>
            <input id="target-lr" type="number" min="10" max="990" step="5" class="input tabular" value="${custom.lr}" />
          </div>
          <div class="field">
            <label for="target-s">Nói (0–200)</label>
            <input id="target-s" type="number" min="0" max="200" step="10" class="input tabular" value="${custom.speaking}" />
          </div>
          <div class="field">
            <label for="target-w">Viết (0–200)</label>
            <input id="target-w" type="number" min="0" max="200" step="10" class="input tabular" value="${custom.writing}" />
          </div>
        </div>

        <div class="field">
          <label for="exam-date-input">Ngày dự kiến thi TOEIC</label>
          <input id="exam-date-input" type="date" class="input tabular" value="${esc(state.profile.examDate || '')}" />
        </div>

        <div class="row-wrap">
          <button type="button" class="btn btn-primary" data-action="save-targets">Lưu mục tiêu &amp; ngày thi</button>
          <button type="button" class="btn" data-action="reset-targets">Đặt lại theo chuẩn ${DUT_PRESETS[state.profile.track]?.cefr || 'B1'}</button>
        </div>
      </section>

      <section class="card stack">
        <h2>Hướng dẫn cài app lên Màn hình chính iPhone (iOS)</h2>
        <ol class="guide-steps">
          <li>Đưa thư mục ứng dụng <span class="inline-code">dut-toeic-app</span> lên host HTTPS miễn phí (Netlify Drop, Cloudflare Pages hoặc GitHub Pages).</li>
          <li>Mở đường link HTTPS đó bằng trình duyệt <strong>Safari</strong> trên iPhone.</li>
          <li>Bấm biểu tượng <strong>Chia sẻ (Share)</strong> ở thanh đáy → cuộn xuống chọn <strong>Thêm vào Màn hình chính (Add to Home Screen)</strong> → bấm <strong>Thêm</strong>.</li>
        </ol>
        <div class="surface-note text-xs">
          <strong>Lưu ý iOS:</strong> Lần mở đầu tiên hãy giữ Wi-Fi khoảng 5 giây để app tự lưu trọn bộ bài học &amp; hình minh họa vào máy. Sau đó bạn có thể bật Chế độ Máy bay vẫn học bình thường!
        </div>
      </section>

      <section class="card stack">
        <h2>Sao lưu &amp; Quản lý dữ liệu</h2>
        <div class="row-wrap">
          <button type="button" class="btn" data-action="export-data">Xuất file sao lưu (.json)</button>
          <label class="btn" style="cursor:pointer;">
            Nhập file sao lưu
            <input type="file" accept="application/json,.json" data-action="import-data" style="display:none;" />
          </label>
          <button type="button" class="btn btn-danger" data-action="reset-all-data">Xóa toàn bộ tiến độ</button>
        </div>
        <small>File sao lưu không bao gồm API key Gemini để đảm bảo an toàn.</small>
      </section>
    </div>
  `;
}
