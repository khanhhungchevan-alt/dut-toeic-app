# DUT TOEIC 4 Kỹ Năng (iOS PWA — Offline + Gia sư AI)

Ứng dụng tự ôn thi TOEIC đủ 4 kỹ năng (**Nghe – Đọc – Nói – Viết**) bám sát chuẩn đầu ra **Trường Đại học Bách khoa – Đại học Đà Nẵng**:
- **Hệ Đại trà / Kỹ sư, Kiến trúc sư (B1):** Nghe + Đọc ≥ **450**, Nói ≥ **120**, Viết ≥ **120**.
- **Hệ Chất lượng cao – CLC (B2):** Nghe + Đọc ≥ **600**, Nói ≥ **160**, Viết ≥ **150**.

## Tính năng chính
- **Lộ trình 12 tuần cho người mất gốc (60 buổi tích chọn):** Tự động chỉ rõ bài hôm nay, chia 4 giai đoạn nhẹ nhàng (nghe `0.8x` → `1.0x` → Nói/Viết theo khung → Về đích) kèm nút mở thẳng vào đúng bài học, lưu tiến độ Offline.
- **Học Offline 100% (không cần Internet):**
  - 22 câu **Listening (Part 1–4)** đọc bằng giọng tiếng Anh trên thiết bị, chỉnh tốc độ (`0.8x`/`1.0x`/`1.15x`), tranh SVG nội tuyến, transcript song ngữ & lưu ý bẫy.
  - 28 câu **Reading (Part 5–7)** có giải thích chi tiết ngữ pháp và tô vàng câu bằng chứng (evidence highlight).
  - 8 đề **Speaking (đủ Q1–11)** bấm giờ 2 pha chuẩn ETS, **ghi âm giọng nói nghe lại**, khung trả lời B1/B2.
  - 7 đề **Writing (đủ Q1–8)** kèm **kiểm tra nhanh Offline** (kiểm tra từ khóa linh hoạt chia thì/số nhiều, số từ, bố cục đoạn, từ nối).
  - **Mini-Test 16 câu** bấm giờ quy đổi thang điểm 990 + **Sổ lỗi sai** tự động.
  - **60 từ vựng Flashcard SRS** theo 6 chủ đề + Quiz nhanh + **10 bảng ngữ pháp & công thức B1/B2** + **Tra cứu nhanh Offline**.
- **Gia sư AI (Google Gemini) khi Online:**
  - Gửi trực tiếp **bản ghi âm Speaking** để AI nghe và chấm thang 200.
  - Sửa từng câu bài **Writing**, giải thích lỗi bằng tiếng Việt và viết lại bản mẫu B1/B2.
  - Nút **"Nhờ AI giải thích sâu"** ở từng câu Nghe/Đọc + **Chat Gia sư 1-1** + **Hàng đợi chờ AI Offline** tự lưu bài khi mất mạng để chấm hàng loạt sau.

## Đưa lên HTTPS miễn phí & Cài vào iPhone (30 giây)
iOS Safari bắt buộc địa chỉ **HTTPS** để cài PWA lên màn hình chính, lưu Offline và bật Micro ghi âm. Bạn có thể kéo thả thư mục `dut-toeic-app` vào một trong các dịch vụ miễn phí sau:
1. **Netlify Drop:** Truy cập `app.netlify.com/drop` → kéo cả thư mục `dut-toeic-app` vào → nhận ngay link `https://...netlify.app`.
2. **Cloudflare Pages / Vercel / GitHub Pages:** Đẩy thư mục lên repo hoặc upload trực tiếp để nhận link HTTPS miễn phí.

**Cài lên màn hình chính iPhone:**
1. Mở đường link HTTPS bằng **Safari** trên iPhone.
2. Bấm **Chia sẻ (Share)** → chọn **Thêm vào Màn hình chính (Add to Home Screen)** → **Thêm**.
3. Lần đầu mở giữ mạng ~5 giây để app tải trọn bộ cache Offline vào máy.

## Lấy Gemini API Key miễn phí
1. Truy cập **aistudio.google.com/apikey** bằng tài khoản Google cá nhân.
2. Chọn **Create API key** và copy chuỗi `AIza...`.
3. Mở app → tab **Cài đặt** → dán vào ô Gemini API Key → bấm **Lưu cấu hình AI** → **Kiểm tra kết nối AI**.
   *(Key chỉ lưu trong bộ nhớ máy của bạn, không gửi tới máy chủ trung gian nào và không đi kèm khi xuất file sao lưu JSON.)*

## Chạy kiểm thử & đóng gói bản đơn file (`standalone.html`)
```bash
node --test tests/core.test.mjs
node scripts/build-standalone.mjs
```
