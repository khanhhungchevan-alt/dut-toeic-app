# Thiết kế DUT TOEIC 4 Kỹ Năng (iOS PWA — Offline + Gia sư AI)

## 1. Mục tiêu
Ứng dụng tự học TOEIC đủ 4 kỹ năng (Nghe – Đọc – Nói – Viết) dành cho sinh viên **Trường Đại học Bách khoa – Đại học Đà Nẵng**, tối ưu cài trực tiếp lên màn hình chính iPhone (iOS Safari PWA), hoạt động trọn vẹn khi **Offline** và tích hợp **Gia sư AI (Gemini)** khi **Online**.

## 2. Chuẩn đầu ra ĐH Bách khoa – ĐH Đà Nẵng
- **Hệ Đại trà / Kỹ sư, Kiến trúc sư (Bậc 3 – B1):**
  - Nghe + Đọc: tối thiểu **450 / 990** (tham khảo mỗi kỹ năng 225)
  - Nói (ETS tham khảo B1): tối thiểu **120 / 200**
  - Viết (ETS tham khảo B1): tối thiểu **120 / 200**
- **Hệ Chất lượng cao – CLC (Bậc 4 – B2):**
  - Nghe + Đọc: tối thiểu **600 / 990** (tham khảo mỗi kỹ năng 300)
  - Nói (ETS tham khảo B2): tối thiểu **160 / 200**
  - Viết (ETS tham khảo B2): tối thiểu **150 / 200**
- Cho phép tùy chỉnh từng mốc điểm trong mục **Cài đặt** nếu khóa/ngành có quy định riêng.

## 3. Kiến trúc Offline-first + Online AI lai
- **Nền tảng:** HTML5 + Vanilla CSS + ES Modules thuần (không phụ thuộc CDN hay build tool), đóng gói kèm bản `standalone.html`.
- **Cài đặt iOS:** `manifest.webmanifest`, `apple-mobile-web-app-capable`, `apple-touch-icon` 180×180, safe-area `viewport-fit=cover`, hoạt động độc lập toàn màn hình khi thêm từ Safari.
- **Lưu trữ & Offline:**
  - `sw.js` precache toàn bộ HTML/CSS/JS/icons (không cache request tới `generativelanguage.googleapis.com`).
  - `localStorage` (`dut_toeic_state_v1`) lưu hồ sơ, điểm ước lượng, SRS từ vựng, lịch sử Mini-Test, sổ lỗi sai và lịch sử chat AI.
  - `IndexedDB` (`dut_toeic_db` / `ai_queue`) lưu bài Nói (kèm audio Blob) & bài Viết chờ AI chấm khi offline; tự fallback an toàn sang bộ nhớ + `localStorage` nếu trình duyệt hạn chế IndexedDB.
- **Âm thanh iOS:**
  - Listening & mẫu phát âm dùng Web Speech API (`speechSynthesis`) — luôn hủy hàng đợi trước khi đọc mới để tránh treo trên iOS.
  - Speaking ghi âm qua `MediaRecorder`, ưu tiên MIME `audio/mp4` cho iOS Safari, fallback sang `audio/webm;codecs=opus` / `audio/webm`.
- **Gia sư AI Online:**
  - Gọi trực tiếp **Google Gemini API** bằng API key cá nhân do người dùng lưu cục bộ trên máy.
  - Speaking gửi thẳng dữ liệu âm thanh (`inline_data`) để AI nghe và chấm thang 200.
  - Writing gửi bài viết + đề + tiêu chí ETS để nhận điểm 0–200, bảng sửa lỗi từng câu và bài mẫu B1/B2.
  - Hỗ trợ giải thích sâu câu Nghe/Đọc sai và chat hỏi đáp ngữ pháp 1-1.

## 4. Quyết định thẩm mỹ & UX
- Tông màu học thuật Bách khoa Đà Nẵng: Navy `#0B4F8A`, nền giấy ấm `#F6F7F9` (chế độ tối `#0F1419`), điểm nhấn kỹ năng rõ ràng (Nghe `#0369A1`, Đọc `#0F766E`, Nói `#B45309`, Viết `#BE123C`).
- Font hệ thống iOS chuẩn tiếng Việt, số liệu cố định độ rộng (`tabular-nums`).
- Mobile (`< 960px`): thanh đáy 5 tab chuẩn iOS có safe-area; Desktop (`>= 960px`): thanh điều hướng trái cố định + không gian học trung tâm.
- Toàn bộ hình minh họa Part 1, Speaking Q3–4, Writing Q1–5 là SVG nội tuyến để hiển thị sắc nét 100% khi không có mạng.
