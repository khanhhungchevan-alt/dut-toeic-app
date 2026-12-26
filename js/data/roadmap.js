export const ROADMAP_PHASES = [
  {
    id: 'p1',
    shortLabel: 'GĐ 1 • Tuần 1–3',
    title: 'Giai đoạn 1: Xóa mất gốc (Tuần 1–3)',
    goal: 'Làm quen âm tiếng Anh chậm (0.8x), 5 từ/ngày và 6 bảng ngữ pháp lõi.',
    weekRange: [1, 2, 3]
  },
  {
    id: 'p2',
    shortLabel: 'GĐ 2 • Tuần 4–6',
    title: 'Giai đoạn 2: Gom điểm Nghe – Đọc (Tuần 4–6)',
    goal: 'Đẩy tốc độ lên 1.0x, ăn chắc Part 1, 2, 5, 6 và chạm mốc 350–450 L&R.',
    weekRange: [4, 5, 6]
  },
  {
    id: 'p3',
    shortLabel: 'GĐ 3 • Tuần 7–9',
    title: 'Giai đoạn 3: Công thức Nói & Viết (Tuần 7–9)',
    goal: 'Thuộc khung trả lời B1/B2, ghi âm & nhờ AI sửa lỗi để đạt 120+ S & W.',
    weekRange: [7, 8, 9]
  },
  {
    id: 'p4',
    shortLabel: 'GĐ 4 • Tuần 10–12',
    title: 'Giai đoạn 4: Xóa lỗi sai & Về đích (Tuần 10–12)',
    goal: 'Làm Mini-Test bấm giờ, dọn sạch Sổ lỗi sai và chốt chuẩn đầu ra ra trường.',
    weekRange: [10, 11, 12]
  }
];

function mkDay(dayNumber, phaseId, week, dayInWeek, title, minutes, tip, tasks, actions) {
  return {
    id: `d${String(dayNumber).padStart(2, '0')}`,
    dayNumber,
    phaseId,
    week,
    dayInWeek,
    title,
    minutes,
    tip,
    tasks,
    actions
  };
}

const ACT = {
  vocab: (theme, label = 'Mở Flashcard SRS') => ({ label, view: 'vocab', vocabTab: 'cards', theme }),
  vocabQuiz: (label = 'Kiểm tra nhanh từ vựng') => ({ label, view: 'vocab', vocabTab: 'quiz' }),
  grammar: (label = 'Xem Sổ tay Ngữ pháp') => ({ label, view: 'vocab', vocabTab: 'grammar' }),
  listen: (part, rate, label) => ({ label, view: 'practice', sub: 'listening', part: String(part), rate }),
  read: (part, label) => ({ label, view: 'practice', sub: 'reading', part: String(part) }),
  speak: (part, label) => ({ label, view: 'practice', sub: 'speaking', part }),
  write: (part, label) => ({ label, view: 'practice', sub: 'writing', part }),
  miniTest: (label = 'Làm Mini-Test 16 câu') => ({ label, view: 'practice', sub: 'minitest' }),
  errors: (label = 'Mở Sổ lỗi sai') => ({ label, view: 'practice', sub: 'errors' }),
  tutor: (label = 'Mở Gia sư AI / Hàng đợi') => ({ label, view: 'tutor' })
};

export const ROADMAP_DAYS = [
  // === PHASE 1: WEEKS 1–3 (Xóa mất gốc) ===
  // Week 1: Từ loại & 6 thì + Office vocab
  mkDay(1, 'p1', 1, 1, 'Khởi động nhẹ: 5 từ đầu tiên & nghe chậm', 18,
    'Mới bắt đầu tuyệt đối không dịch cả câu — chỉ cần nghe quen tai và hiểu vì sao đáp án đúng.',
    [
      'Chọn đúng hệ đào tạo ở màn hình Tổng quan (Đại trà B1 hoặc CLC B2).',
      'Học 5 thẻ từ đầu chủ đề Văn phòng (agenda, postpone, attendee, confirm, notify) — bấm Nghe chậm & đọc to theo.',
      'Nghe 2 câu Part 1 ở tốc độ 0.8x (bật Hiện chữ sau khi chọn) và làm 2 câu Đọc Part 5 đầu tiên.'
    ],
    [ACT.vocab('office', 'Học 5 từ đầu tiên'), ACT.listen(1, 0.8, 'Nghe Part 1 (0.8x)'), ACT.read(5, 'Đọc Part 5')]),
  mkDay(2, 'p1', 1, 2, 'Từ loại Part 5 & nốt nhóm Văn phòng', 22,
    'Mẹo vàng Part 5: nhìn từ ngay TRƯỚC và SAU chỗ trống trước khi nghĩ nghĩa.',
    [
      'Ôn lại 5 từ hôm qua và học tiếp 5 từ cuối chủ đề Văn phòng & Họp.',
      'Đọc kỹ bảng 1: "Mẹo nhận diện Từ loại (Word Forms) trong 5 giây".',
      'Làm tiếp 2 câu Nghe Part 1 (0.8x) và 2 câu Đọc Part 5 tiếp theo.'
    ],
    [ACT.vocab('office', 'Ôn Văn phòng & Họp'), ACT.grammar('Bảng Từ loại Part 5'), ACT.read(5, 'Luyện Part 5')]),
  mkDay(3, 'p1', 1, 3, 'Nhận diện 6 thì cốt lõi & nghe lại Part 1', 25,
    'Đừng học thuộc cả 12 thì ngay — TOEIC B1 chủ yếu xoay quanh 6 thì có dấu hiệu thời gian rõ.',
    [
      'Mở bảng 2: "6 Thì động từ cốt lõi đạt B1–B2" và ghi nhớ từ khóa thời gian (since, by the time, ago).',
      'Làm lại 4 câu Nghe Part 1 ở tốc độ 0.8x, lần này cố gắng KHÔNG bấm Hiện chữ trước khi chọn.',
      'Làm 3 câu Đọc Part 5 và đọc kỹ phần Trọng tâm ngữ pháp.'
    ],
    [ACT.grammar('Bảng 6 Thì cốt lõi'), ACT.listen(1, 0.8, 'Nghe lại Part 1 (0.8x)'), ACT.read(5, 'Đọc Part 5')]),
  mkDay(4, 'p1', 1, 4, 'Từ vựng Hợp đồng (5 từ đầu) & làm quen Part 2', 25,
    'Part 2 chỉ có 3 đáp án và KHÔNG in trên đề — nghe thật kỹ từ đầu tiên (When/Where/Who).',
    [
      'Học 5 thẻ đầu chủ đề Hợp đồng & Thương mại (agreement → warranty).',
      'Nghe 3 câu đầu Part 2 ở tốc độ 0.8x — đoán từ để hỏi (When/Where) trước khi nghe đáp án.',
      'Làm Kiểm tra nhanh từ vựng (8 câu) để xem mình nhớ được bao nhiêu.'
    ],
    [ACT.vocab('contract', 'Học Hợp đồng (1–5)'), ACT.listen(2, 0.8, 'Nghe Part 2 (0.8x)'), ACT.vocabQuiz()]),
  mkDay(5, 'p1', 1, 5, 'Tổng kết Tuần 1: Gỡ câu sai & nghỉ nhẹ', 20,
    'Làm sai là bình thường! Đọc lại giải thích chính là lúc não nhớ lâu nhất.',
    [
      'Học 5 từ còn lại chủ đề Hợp đồng & Thương mại (clause → establish).',
      'Vào Sổ lỗi sai làm lại toàn bộ câu sai của Tuần 1 cho đến khi sạch.',
      'Nghe lại 2 câu Part 1 yêu thích ở tốc độ 1.0x để cảm nhận tai đã bắt kịp chưa.'
    ],
    [ACT.vocab('contract', 'Học Hợp đồng (6–10)'), ACT.errors(), ACT.listen(1, 1.0, 'Thử Part 1 (1.0x)')]),

  // Week 2: Bị động & Although/Despite + Tech vocab
  mkDay(6, 'p1', 2, 1, 'Chủ đề Kỹ thuật & Dự án (5 từ đầu)', 22,
    'Sinh viên Bách khoa gặp lại nhóm từ này rất nhiều trong cả TOEIC lẫn tài liệu chuyên ngành.',
    [
      'Học 5 thẻ đầu chủ đề Kỹ thuật & Dự án (prototype → defective).',
      'Đọc bảng 3: "Câu bị động & Động từ khuyết thiếu" — nhớ quy tắc "be + V3/ed".',
      'Làm 3 câu Đọc Part 5 chú ý câu chủ động vs bị động.'
    ],
    [ACT.vocab('tech', 'Kỹ thuật & Dự án (1–5)'), ACT.grammar('Bảng Câu bị động'), ACT.read(5, 'Luyện Part 5')]),
  mkDay(7, 'p1', 2, 2, 'Nghe Part 2 tránh bẫy lặp từ', 24,
    'Đáp án lặp lại y nguyên một từ trong câu hỏi ở Part 2 rất hay là bẫy sai!',
    [
      'Học 5 từ còn lại chủ đề Kỹ thuật & Dự án (install → reliable).',
      'Luyện 3 câu sau của Part 2 ở tốc độ 0.8x (Who, Would you prefer... or..., Why don’t we).',
      'Đọc phần "Lưu ý bẫy" dưới mỗi câu sau khi chọn.'
    ],
    [ACT.vocab('tech', 'Kỹ thuật & Dự án (6–10)'), ACT.listen(2, 0.8, 'Luyện Part 2 (0.8x)')]),
  mkDay(8, 'p1', 2, 3, 'Cặp ăn điểm: Although vs Despite', 22,
    'Nhớ siêu nhanh: sau chỗ trống là MỆNH ĐỀ (S+V) → Although/Because; là CỤM DANH TỪ → Despite/Because of.',
    [
      'Học kỹ bảng 4: "Although vs Despite & Because vs Because of".',
      'Ôn các thẻ SRS đang đến hạn (bấm Nghe chuẩn để quen giọng Mỹ).',
      'Làm 3 câu Đọc Part 5 và tự giải thích lại quy tắc trước khi bấm chọn.'
    ],
    [ACT.grammar('Although vs Despite'), ACT.vocab('all', 'Ôn Flashcard SRS'), ACT.read(5, 'Đọc Part 5')]),
  mkDay(9, 'p1', 2, 4, 'Từ vựng Nhân sự (5 từ đầu) & ghép câu', 24,
    'Hãy thử đặt 1 câu tiếng Anh ngắn cho mỗi từ mới vừa học — nhớ gấp 3 lần.',
    [
      'Học 5 từ đầu chủ đề Nhân sự & Tuyển dụng (applicant → supervisor).',
      'Thử viết 1 câu đơn cho 1 đề Writing Q1–5 (chỉ để làm quen, chưa cần tính điểm) rồi bấm Kiểm tra nhanh Offline.',
      'Chơi Kiểm tra nhanh từ vựng (8 câu).'
    ],
    [ACT.vocab('hr', 'Nhân sự (1–5)'), ACT.write('q1_5', 'Làm quen Viết Q1'), ACT.vocabQuiz()]),
  mkDay(10, 'p1', 2, 5, 'Tổng kết Tuần 2: Sửa lỗi & đọc chậm', 22,
    'Hoàn thành tuần 2 là bạn đã đi qua gần nửa bộ từ vựng lõi!',
    [
      'Học 5 từ còn lại chủ đề Nhân sự (promotion → evaluate).',
      'Mở Sổ lỗi sai và làm sạch các câu sai tuần này.',
      'Nghe lại 4 câu Part 1 ở tốc độ 0.8x không nhìn chữ.'
    ],
    [ACT.vocab('hr', 'Nhân sự (6–10)'), ACT.errors(), ACT.listen(1, 0.8, 'Ôn Part 1')]),

  // Week 3: MĐQH, Giới từ + Finance & Travel vocab
  mkDay(11, 'p1', 3, 1, 'Mệnh đề quan hệ & từ vựng Tài chính', 25,
    'Gặp cấu trúc "N + ___ + N" chỉ sở hữu → 99% chọn "whose".',
    [
      'Học 5 từ đầu chủ đề Tài chính & Hóa đơn (invoice → revenue).',
      'Đọc bảng 5: "Mệnh đề quan hệ & Rút gọn phân từ (V-ing / V3)".',
      'Làm 3 câu Đọc Part 5 kiểm tra phần liên kết mệnh đề.'
    ],
    [ACT.vocab('finance', 'Tài chính (1–5)'), ACT.grammar('Mệnh đề quan hệ'), ACT.read(5, 'Đọc Part 5')]),
  mkDay(12, 'p1', 3, 2, 'Giới từ by / until / during & nghe Part 2', 25,
    '"by Friday" = nộp TRƯỚC thứ Sáu (deadline); "until Friday" = kéo dài ĐẾN thứ Sáu.',
    [
      'Học 5 từ còn lại chủ đề Tài chính (expense → significantly).',
      'Đọc bảng 7: "Giới từ thời gian & Collocation hay ra thi".',
      'Nghe lại toàn bộ 6 câu Part 2 ở tốc độ 0.8x, chú ý nghe bắt đúng từ khóa thời gian.'
    ],
    [ACT.vocab('finance', 'Tài chính (6–10)'), ACT.grammar('Giới từ & Collocation'), ACT.listen(2, 0.8, 'Nghe lại Part 2')]),
  mkDay(13, 'p1', 3, 3, 'Từ vựng Lịch trình & Công tác (1–5)', 22,
    'Chỉ còn 10 từ nữa là bạn đã lướt xong toàn bộ 60 từ TOEIC cốt lõi!',
    [
      'Học 5 từ đầu chủ đề Lịch trình & Công tác (departure → reservation).',
      'Đọc bảng 6: "Câu điều kiện Loại 1–3" (tập trung kỹ Loại 1).',
      'Làm 3 câu Đọc Part 5 còn lại để hoàn thành lượt 1 bộ 12 câu Part 5.'
    ],
    [ACT.vocab('travel', 'Lịch trình (1–5)'), ACT.grammar('Câu điều kiện'), ACT.read(5, 'Hoàn tất Part 5')]),
  mkDay(14, 'p1', 3, 4, 'Hoàn tất 60 từ lõi & kiểm tra tốc độ nhớ', 25,
    'Đừng lo nếu vẫn quên 10–15 từ — thuật toán SRS sẽ tự nhắc đúng lúc bạn sắp quên.',
    [
      'Học 5 từ cuối chủ đề Lịch trình & Công tác (boarding pass → complimentary).',
      'Làm 2 lượt Kiểm tra nhanh từ vựng (mục tiêu ≥ 6/8 mỗi lượt).',
      'Dùng ô Tra cứu nhanh Offline trong tab Gia sư AI để tự tra 2 mẫu ngữ pháp bạn hay nhầm nhất.'
    ],
    [ACT.vocab('travel', 'Lịch trình (6–10)'), ACT.vocabQuiz(), ACT.tutor('Tra cứu nhanh Offline')]),
  mkDay(15, 'p1', 3, 5, 'Chốt Giai đoạn 1: Dọn sạch Sổ lỗi sai', 25,
    'Chúc mừng bạn đã vượt qua giai đoạn khó nhất của người mất gốc: bắt đầu tạo thói quen!',
    [
      'Vào Sổ lỗi sai và làm đúng lại toàn bộ câu sai 3 tuần đầu.',
      'Chuyển tốc độ Nghe Part 1 lên 1.0x để kiểm tra độ quen tai.',
      'Ôn lại thẻ từ vựng bị đánh dấu "Quên (10p)" hoặc "Cần ôn".'
    ],
    [ACT.errors(), ACT.listen(1, 1.0, 'Nghe Part 1 (1.0x)'), ACT.vocab('all', 'Ôn từ SRS')]),

  // === PHASE 2: WEEKS 4–6 (Gom điểm Nghe – Đọc 350–450+) ===
  // Week 4: Part 2 tốc độ chuẩn & Part 6 điền đoạn
  mkDay(16, 'p2', 4, 1, 'Tăng tốc Part 2 lên 1.0x', 28,
    'Tuần 4 chính thức nghe tốc độ chuẩn thi thật (1.0x) — đừng vội bấm Hiện chữ.',
    [
      'Ôn 10 từ vựng SRS đến hạn.',
      'Nghe toàn bộ 6 câu Part 2 ở tốc độ 1.0x, cố gắng loại trừ 2 đáp án sai rõ.',
      'Xem lại lời thoại & bẫy ở những câu chưa chắc.'
    ],
    [ACT.vocab('all', 'Ôn SRS (10 từ)'), ACT.listen(2, 1.0, 'Nghe Part 2 (1.0x)')]),
  mkDay(17, 'p2', 4, 2, 'Làm quen Đọc Part 6: Email bảo trì thư viện', 28,
    'Part 6 giống Part 5 nhưng cần đọc câu TRƯỚC và câu SAU để chọn câu điền chỗ trống [133].',
    [
      'Đọc kỹ Email 1 của Part 6 (4 câu [131]–[134]) và trả lời từng câu.',
      'Đọc giải thích ngữ pháp của từng chỗ trống, đặc biệt là câu nối mạch lạc [133].',
      'Ôn bảng 4 (Although/Despite) và bảng 7 (Giới từ) nếu làm sai.'
    ],
    [ACT.read(6, 'Đọc Part 6 (Email 1)'), ACT.grammar('Xem lại Ngữ pháp lõi')]),
  mkDay(18, 'p2', 4, 3, 'Part 6 (Đoạn 2): Tuyển thực tập sinh kỹ thuật', 28,
    'Cụm cố định "work under mentors" và "please + V nguyên mẫu" rất hay xuất hiện.',
    [
      'Làm 4 câu tiếp theo của Part 6 ([135]–[138]).',
      'Chép lại 3 cụm từ hay gặp trong thông báo tuyển dụng vào ghi chú cá nhân.',
      'Chơi 1 lượt Kiểm tra nhanh từ vựng.'
    ],
    [ACT.read(6, 'Đọc Part 6 (Đoạn 2)'), ACT.vocabQuiz()]),
  mkDay(19, 'p2', 4, 4, 'Làm quen nghe hội thoại Part 3 (Đoạn 1)', 30,
    'Mẹo Part 3: luôn ĐỌC 3 CÂU HỎI TRƯỚC rồi mới bấm Phát audio để tai tự săn từ khóa.',
    [
      'Đọc trước câu hỏi Hội thoại 1 (Lỗi máy in văn phòng).',
      'Nghe ở tốc độ 0.8x trước 1 lần để nắm ý, sau đó nghe lại 1.0x và chọn 3 đáp án.',
      'Bật Lời thoại song ngữ kiểm tra cách đề paraphrase ("fix" = "repair").'
    ],
    [ACT.listen(3, 1.0, 'Nghe Part 3 (1.0x)'), ACT.errors()]),
  mkDay(20, 'p2', 4, 5, 'Ôn cuối Tuần 4: Quét lại Part 5 & Sổ lỗi', 25,
    'Cứ 1 tuần ôn ngược lại câu cũ sẽ giữ kiến thức chắc gấp đôi.',
    [
      'Ôn 10 câu Part 5 bất kỳ, cố gắng mỗi câu làm dưới 25 giây.',
      'Dọn sạch Sổ lỗi sai hiện tại.',
      'Ôn thẻ SRS nhóm Kỹ thuật & Văn phòng.'
    ],
    [ACT.read(5, 'Luyện nhanh Part 5'), ACT.errors(), ACT.vocab('tech', 'Ôn từ Kỹ thuật')]),

  // Week 5: Part 3 hội thoại 2 + Part 4 thông báo ngắn
  mkDay(21, 'p2', 5, 1, 'Part 3 (Hội thoại 2): Đổi lịch vận chuyển', 30,
    'Chú ý các cụm chuyển ý như "In the meantime" (= trong lúc chờ đợi).',
    [
      'Đọc trước 3 câu hỏi Hội thoại 2 của Part 3.',
      'Bấm Phát audio ở tốc độ 1.0x và hoàn thành 3 câu.',
      'Đọc dịch nghĩa và học thuộc cụm đồng nghĩa delayed = postponed.'
    ],
    [ACT.listen(3, 1.0, 'Part 3 • Hội thoại 2'), ACT.vocab('travel', 'Ôn từ Lịch trình')]),
  mkDay(22, 'p2', 5, 2, 'Làm quen Độc thoại Part 4 (Nhà máy)', 30,
    'Part 4 chỉ có 1 người nói liên tục — nghe kỹ từ nối "but", "however", "due to".',
    [
      'Đọc trước 3 câu hỏi Thông báo 1 (Tham quan nhà máy).',
      'Nghe 1.0x (nếu khó thì nghe 0.8x trước) và chọn đáp án.',
      'Phân biệt câu phủ định "not allowed" vs "welcome to".'
    ],
    [ACT.listen(4, 1.0, 'Part 4 • Thông báo 1')]),
  mkDay(23, 'p2', 5, 3, 'Part 4 (Thông báo 2): Thay đổi cổng sân bay', 30,
    'Cấu trúc "changed from X to Y" → luôn ghi nhớ giá trị MỚI (Y), đừng chọn giá trị cũ X.',
    [
      'Đọc trước 3 câu hỏi Thông báo 2 (Chuyến bay PA 408).',
      'Nghe 1.0x và trả lời 3 câu hỏi.',
      'Ôn 10 từ SRS nhóm Hợp đồng & Tài chính.'
    ],
    [ACT.listen(4, 1.0, 'Part 4 • Thông báo 2'), ACT.vocab('contract', 'Ôn từ Hợp đồng')]),
  mkDay(24, 'p2', 5, 4, 'Luyện đọc hiểu Part 7 đơn: Kỹ năng Scan', 30,
    'Không dịch hết bài Part 7! Đọc câu hỏi → tìm tên/số/ngày → đọc đúng 1 câu chứa thông tin.',
    [
      'Làm 4 câu đầu của Part 7 (Thông báo hội thảo phỏng vấn tiếng Anh).',
      'Sau khi trả lời, nhìn phần tô vàng câu bằng chứng (evidence) để luyện mắt quét nhanh.',
      'Chú ý phân biệt hạn đăng ký (Nov 9) và ngày tổ chức (Nov 12).'
    ],
    [ACT.read(7, 'Đọc Part 7 (Đoạn 1)')]),
  mkDay(25, 'p2', 5, 5, 'Ôn cuối Tuần 5: Dọn lỗi & kiểm tra từ vựng', 25,
    'Chuẩn bị tinh thần tuần sau làm bài thi thử Mini-Test đầu tiên!',
    [
      'Vào Sổ lỗi sai làm lại toàn bộ câu sai Part 3, 4, 7.',
      'Chơi Kiểm tra nhanh từ vựng (8 câu) tốc độ cao.',
      'Nghe lại 1 bài Part 4 bất kỳ ở tốc độ 1.15x để luyện phản xạ.'
    ],
    [ACT.errors(), ACT.vocabQuiz(), ACT.listen(4, 1.15, 'Thử Part 4 (1.15x)')]),

  // Week 6: Part 7 kép + Mini-Test lần 1
  mkDay(26, 'p2', 6, 1, 'Part 7 kép: Email + Lịch trình bảo dưỡng', 32,
    'Đọc hiểu kép luôn yêu cầu nối thông tin từ Email sang Bảng lịch trình.',
    [
      'Làm 4 câu cuối của Part 7 (Email đổi lịch kiểm tra trạm biến áp Hải Vân).',
      'Quan sát kỹ câu bằng chứng tô vàng ở cả phần email lẫn lịch trình.',
      'Ghi nhớ cụm "Due to + N" và "confirm your availability".'
    ],
    [ACT.read(7, 'Part 7 • Đọc kép')]),
  mkDay(27, 'p2', 6, 2, 'Rà soát toàn bộ Part 1–4 ở tốc độ chuẩn', 30,
    'Tập ngồi tập trung nghe liền mạch không tạm dừng để quen áp lực phòng thi.',
    [
      'Luyện lại những câu còn phân vân ở Part 2 và Part 3 (1.0x).',
      'Đọc lướt bảng 1–7 trong Sổ tay Ngữ pháp.',
      'Ôn các thẻ SRS chưa đạt trạng thái "Đã thuộc".'
    ],
    [ACT.listen(2, 1.0, 'Rà lại Part 2'), ACT.grammar('Ôn nhanh 7 bảng')]),
  mkDay(28, 'p2', 6, 3, 'Ôn tổng lực Part 5–6 tốc độ nhanh', 28,
    'Mục tiêu phòng thi: mỗi câu Part 5 làm tối đa 20 giây để dành giờ cho Part 7.',
    [
      'Làm lại các câu Part 5–6 bạn từng chọn sai hoặc đoán mò.',
      'Ôn 10 từ nhóm Tài chính & Nhân sự.',
      'Dọn sạch Sổ lỗi sai trước khi thi thử.'
    ],
    [ACT.read(5, 'Tăng tốc Part 5'), ACT.errors()]),
  mkDay(29, 'p2', 6, 4, 'Thi thử Mini-Test lần 1 (15 phút bấm giờ)', 30,
    'Hãy làm thật nghiêm túc 15 phút để biết điểm nền L&R hiện tại của bạn đang ở đâu.',
    [
      'Bấm bắt đầu Mini-Test 16 câu (8 Nghe + 8 Đọc) và hoàn thành hết trong 15 phút.',
      'Xem điểm quy đổi thang 990 và đối chiếu mục tiêu 450 (B1) / 600 (B2).',
      'Ghi nhận kỹ năng nào yếu hơn (Nghe hay Đọc) để ưu tiên ở Giai đoạn 4.'
    ],
    [ACT.miniTest('Thi Mini-Test lần 1')]),
  mkDay(30, 'p2', 6, 5, 'Chữa đề Mini-Test & hỏi AI câu chưa hiểu', 28,
    'Chữa đề kỹ còn giá trị gấp 3 lần làm thêm đề mới.',
    [
      'Vào Sổ lỗi sai xem lại từng câu vừa sai trong Mini-Test.',
      'Bấm "Nhờ AI giải thích sâu" cho 1–2 câu khó nhất (khi Online có API Key) hoặc đọc kỹ phần giải thích có sẵn.',
      'Tự thưởng nghỉ nhẹ trước khi sang Giai đoạn 3 (Nói & Viết)!'
    ],
    [ACT.errors(), ACT.tutor('Hỏi Gia sư AI')]),

  // === PHASE 3: WEEKS 7–9 (Công thức Nói & Viết 120+) ===
  // Week 7: Speaking Q1–4 & Writing Q1–5
  mkDay(31, 'p3', 7, 1, 'Speaking Q1–2: Đọc thành tiếng rõ âm đuôi', 28,
    'Đọc chậm, rõ âm đuôi -s/-ed và ngắt ở dấu phẩy ăn điểm cao hơn đọc nhanh mà nuốt chữ.',
    [
      'Mở Speaking Q1–2 (Thông báo bảo trì tòa nhà), bấm "Nghe mẫu phát âm" 2 lần.',
      'Bấm giờ 45s chuẩn bị + 45s nói, ghi âm lại giọng đọc của bạn và nghe lại.',
      'Gửi AI chấm phát âm (hoặc bấm Lưu vào Hàng đợi Offline).'
    ],
    [ACT.speak('q1_2', 'Luyện Nói Q1–2'), ACT.tutor('Hàng đợi AI')]),
  mkDay(32, 'p3', 7, 2, 'Speaking Q1–2 (Đề 2) & ngữ điệu câu hỏi', 28,
    'Lên giọng nhẹ cuối câu hỏi Yes/No ("before graduation?"), hạ giọng tự tin cuối câu kể.',
    [
      'Luyện đề Q1–2 số 2 (Quảng cáo hội thảo kỹ thuật).',
      'Ghi âm 2 lượt, nghe lại so sánh với giọng mẫu.',
      'Tự đánh giá điểm ETS để cập nhật thanh tiến độ Tổng quan.'
    ],
    [ACT.speak('q1_2', 'Nói Q1–2 (Đề 2)')]),
  mkDay(33, 'p3', 7, 3, 'Speaking Q3–4: Thuộc khung mô tả tranh', 30,
    'Giữ đúng 4 bước: Bối cảnh → Hành động chính (V-ing) → Đồ vật xung quanh → Cảm nhận chung.',
    [
      'Đọc bảng 8: "Khung công thức Speaking ăn chắc B1/B2".',
      'Luyện Speaking Q3–4 (Nhóm nhân viên văn phòng), bấm giờ 45s chuẩn bị / 30s nói.',
      'Ghi âm và lưu vào Hàng đợi Offline nếu đang không có mạng.'
    ],
    [ACT.grammar('Khung Speaking Q3–4'), ACT.speak('q3_4', 'Luyện Nói Q3–4')]),
  mkDay(34, 'p3', 7, 4, 'Writing Q1–5: Viết 1 câu theo tranh chuẩn ETS', 28,
    'Bắt buộc ĐÚNG 1 CÂU duy nhất, có đủ 2 từ khóa, viết hoa đầu câu và kết thúc bằng dấu chấm.',
    [
      'Hoàn thành cả 3 đề Writing Q1–5 (nhân viên làm việc, sân ga, kỹ sư bảng điện).',
      'Bấm "Kiểm tra nhanh Offline" từng câu cho đến khi đạt 5/5 tiêu chí.',
      'Khi Online, bấm "AI chấm & sửa từng câu" để soi lỗi giới từ và mạo từ.'
    ],
    [ACT.write('q1_5', 'Luyện Viết Q1–5')]),
  mkDay(35, 'p3', 7, 5, 'Ôn Tuần 7: Q3–4 Đề 2 + Kiểm tra từ vựng', 25,
    'Nói thành thạo 1 tranh quán cà phê là bạn đã xử lý gọn mọi tranh bối cảnh trong nhà.',
    [
      'Luyện Speaking Q3–4 đề 2 (Sinh viên ở quán cà phê) và ghi âm.',
      'Ôn 10 từ vựng SRS đến hạn.',
      'Nếu đang Online, vào Gia sư AI bấm "Chấm tất cả" các bài lưu tuần này.'
    ],
    [ACT.speak('q3_4', 'Nói Q3–4 (Đề 2)'), ACT.tutor('Chấm Hàng đợi AI')]),

  // Week 8: Speaking Q5–10 & Writing Q6–7 (Email)
  mkDay(36, 'p3', 8, 1, 'Speaking Q5–7: Khảo sát ngắn không bị đứng hình', 30,
    'Với Q5–6 chỉ có 15s trả lời — nói thẳng đáp án ngay câu đầu rồi thêm 1 lý do ngắn.',
    [
      'Mở Speaking Q5–7 (Khảo sát app học tiếng Anh).',
      'Đọc kỹ khung B1/B2 rồi bấm giờ trả lời liền cả 3 câu Q5, Q6, Q7.',
      'Ghi lại dàn ý câu Q7 và ghi âm nghe lại.'
    ],
    [ACT.speak('q5_7', 'Luyện Nói Q5–7')]),
  mkDay(37, 'p3', 8, 2, 'Speaking Q8–10: Đọc nhanh bảng thông tin', 30,
    'Câu 9 thường gài thông tin SAI — luôn mở đầu lịch sự: "Actually, according to the schedule, ..."',
    [
      'Mở Speaking Q8–10 (Lịch trình hội thảo kỹ thuật Đà Nẵng).',
      'Luyện trả lời Q8, Q9 (đính chính) và Q10 (liệt kê toàn bộ buổi sáng theo thứ tự giờ).',
      'Ghi âm và so sánh với Bài mẫu.'
    ],
    [ACT.speak('q8_10', 'Luyện Nói Q8–10')]),
  mkDay(38, 'p3', 8, 3, 'Writing Q6–7: Thuộc khung Email công sở', 32,
    'Mỗi gạch đầu dòng yêu cầu trong đề Email phải được trả lời thành 1–2 câu rõ ràng.',
    [
      'Đọc bảng 9: "Mẫu Email công sở chuẩn ETS (10 phút)".',
      'Làm Writing Q6–7 đề 1 (Đổi lịch họp nhóm), bấm giờ đúng 10 phút.',
      'Bấm "Kiểm tra nhanh Offline" kiểm tra lời chào, lời kết và độ dài 80–130 từ.'
    ],
    [ACT.grammar('Mẫu Email Writing Q6–7'), ACT.write('q6_7', 'Viết Email (Đề 1)')]),
  mkDay(39, 'p3', 8, 4, 'Writing Q6–7 (Đề 2): Phản hồi thư phỏng vấn', 32,
    'Chú ý cấu trúc hỏi lịch sự: "Could you please let me know..." thay vì hỏi cộc lốc.',
    [
      'Làm Writing Q6–7 đề 2 (Hỏi giấy tờ & quy trình phỏng vấn HR).',
      'Chấm nhanh Offline + gửi AI chấm sửa chi tiết từng câu (hoặc lưu Hàng đợi Offline).',
      'So sánh email của bạn với bài mẫu B1/B2.'
    ],
    [ACT.write('q6_7', 'Viết Email (Đề 2)'), ACT.tutor('Hàng đợi AI')]),
  mkDay(40, 'p3', 8, 5, 'Ôn Tuần 8: Duy trì Nghe – Đọc không bị nguội', 25,
    'Trong tuần luyện Nói/Viết vẫn giữ thói quen nghe tiếng Anh nhẹ để không tụt điểm L&R.',
    [
      'Nghe lại 1 đoạn Part 3 ở tốc độ 1.0x.',
      'Ôn 10 từ vựng SRS và chơi 1 lượt Kiểm tra nhanh.',
      'Kiểm tra Sổ lỗi sai xem có câu nào tồn đọng không.'
    ],
    [ACT.listen(3, 1.0, 'Giữ phản xạ Part 3'), ACT.vocabQuiz(), ACT.errors()]),

  // Week 9: Speaking Q11 & Writing Q8 (Opinion Essay)
  mkDay(41, 'p3', 9, 1, 'Speaking Q11: Dàn ý 4 câu trình bày ý kiến', 30,
    'Đừng nghĩ ý quá sâu! Dùng đúng 2 lý do đơn giản nhất nhưng diễn đạt rõ và có ví dụ.',
    [
      'Mở Speaking Q11 đề 1 (Học online vs học trực tiếp).',
      'Viết nhanh 2 lý do + 1 ví dụ vào ô ghi chú theo khung B1: Firstly → Secondly → For these reasons.',
      'Bấm giờ 45s chuẩn bị / 60s nói và ghi âm nghe lại.'
    ],
    [ACT.speak('q11', 'Luyện Nói Q11 (Đề 1)')]),
  mkDay(42, 'p3', 9, 2, 'Speaking Q11 (Đề 2): Chuẩn ngoại ngữ ra trường', 30,
    'Đề này sát ngay đời sống sinh viên Bách khoa — hãy tận dụng để nói tự tin nhất!',
    [
      'Luyện Speaking Q11 đề 2 (Bắt buộc chứng chỉ tiếng Anh trước khi tốt nghiệp).',
      'Ghi âm và gửi AI chấm thang 200 (hoặc lưu Hàng đợi Offline).',
      'Đọc lại Bài mẫu để nhặt 3 cụm hay dùng (essential requirement, job market, boost employability).'
    ],
    [ACT.speak('q11', 'Nói Q11 (Đề 2)'), ACT.tutor('Hàng đợi AI')]),
  mkDay(43, 'p3', 9, 3, 'Writing Q8: Lập dàn ý 4 đoạn & viết Mở + Thân 1', 35,
    'Mới tập viết bài luận 300 từ đừng ép xong 1 lần — chia làm 2 buổi viết sẽ bớt sợ và chắc ý hơn.',
    [
      'Đọc kỹ bảng 10: "Dàn ý bài luận 300 từ (30 phút)".',
      'Chọn đề Writing Q8 số 1 (Remote Work), viết trước đoạn Mở bài (45 từ) và Thân bài 1 (100 từ).',
      'Ghi nhớ mẫu PEEL: Luận điểm → Giải thích → Ví dụ cụ thể → Kết quả.'
    ],
    [ACT.grammar('Dàn ý Writing Q8'), ACT.write('q8', 'Viết Q8 (Đề 1 — phần 1)')]),
  mkDay(44, 'p3', 9, 4, 'Writing Q8: Hoàn thành Thân 2 + Kết bài (~300 từ)', 35,
    'Dùng đủ ít nhất 3 từ nối logic: Firstly, Secondly, For example, However, In conclusion.',
    [
      'Mở lại bài Writing Q8 đề 1, viết tiếp Thân bài 2 + Kết bài đạt tối thiểu 260–300 từ.',
      'Bấm "Kiểm tra nhanh Offline" để đảm bảo đạt đủ số từ, 3+ đoạn văn và câu kết luận.',
      'Gửi AI chấm sửa từng lỗi ngữ pháp & so sánh với bài mẫu 300+ từ.'
    ],
    [ACT.write('q8', 'Hoàn tất Q8 (Đề 1)'), ACT.tutor('Xem phản hồi AI')]),
  mkDay(45, 'p3', 9, 5, 'Tổng kết Tuần 9: Chấm toàn bộ Hàng đợi AI', 30,
    'Bạn đã hoàn thành ĐỦ 4 KỸ NĂNG theo chuẩn ETS — rất đáng tự hào!',
    [
      'Vào Gia sư AI bấm "Chấm tất cả" các bài Nói/Viết đang chờ khi có mạng.',
      'Đọc kỹ bảng Lỗi → Sửa và chép lại 5 lỗi ngữ pháp bạn hay lặp lại nhất.',
      'Cập nhật mục tiêu & kiểm tra biểu đồ 3 cột ở màn hình Tổng quan.'
    ],
    [ACT.tutor('Chấm Hàng đợi AI'), { label: 'Xem Tổng quan', view: 'dashboard' }]),

  // === PHASE 4: WEEKS 10–12 (Xóa lỗi sai & Về đích) ===
  // Week 10: Thực chiến Writing Q8 đề 2 + rà Nghe/Đọc
  mkDay(46, 'p4', 10, 1, 'Writing Q8 (Đề 2): Thực tập vs điểm GPA (bấm giờ)', 38,
    'Lần này thử viết trọn vẹn trong đúng 30 phút bằng đồng hồ đếm ngược ngay trên app.',
    [
      'Mở Writing Q8 đề 2, bấm giờ 30 phút và viết trọn bài 4 đoạn (~280–300 từ).',
      'Kiểm tra nhanh Offline đạt 4–5/5 tiêu chí.',
      'Gửi Gia sư AI chấm sửa (hoặc lưu Hàng đợi).'
    ],
    [ACT.write('q8', 'Bấm giờ Q8 (Đề 2)')]),
  mkDay(47, 'p4', 10, 2, 'Tốc chiến Listening Part 1–4 ở 1.0x', 32,
    'Lắng nghe liên tục và tập trung vào câu bị động/đồng nghĩa.',
    [
      'Làm lại các câu còn nhầm trong Part 2, 3, 4 ở tốc độ 1.0x.',
      'Không bấm Hiện chữ cho đến khi trả lời xong cả nhóm 3 câu.',
      'Ghi chú từ đồng nghĩa mới nghe được.'
    ],
    [ACT.listen(3, 1.0, 'Luyện Part 3'), ACT.listen(4, 1.0, 'Luyện Part 4')]),
  mkDay(48, 'p4', 10, 3, 'Tốc chiến Reading Part 5–7 & Sổ lỗi sai', 32,
    'Tập nhìn câu bằng chứng tô vàng ở Part 7 để tăng tốc độ scan lên gấp đôi.',
    [
      'Quét nhanh lại các câu Part 5 & Part 6 hay nhầm thì và từ loại.',
      'Vào Sổ lỗi sai xóa sạch mọi câu tồn đọng.',
      'Làm 1 lượt Kiểm tra nhanh từ vựng.'
    ],
    [ACT.read(6, 'Ôn nhanh Part 6'), ACT.errors(), ACT.vocabQuiz()]),
  mkDay(49, 'p4', 10, 4, 'Thi thử Mini-Test lần 2 (15 phút bấm giờ)', 30,
    'So sánh điểm lần 2 với lần 1 ở Tuần 6 — bạn sẽ thấy sự tiến bộ rõ rệt!',
    [
      'Làm Mini-Test 16 câu trong đúng 15 phút tập trung.',
      'Kiểm tra bảng lịch sử thi thử ở màn hình Mini-Test.',
      'Lưu lại câu sai để chữa kỹ vào ngày mai.'
    ],
    [ACT.miniTest('Thi Mini-Test lần 2')]),
  mkDay(50, 'p4', 10, 5, 'Sửa kỹ Mini-Test + luyện lại Speaking Q3–4', 30,
    'Sau mỗi bài thi thử luôn dành ít nhất 1 buổi để sửa sâu lỗi sai.',
    [
      'Dọn sạch Sổ lỗi sai phát sinh từ Mini-Test lần 2.',
      'Chọn 1 đề Speaking Q3–4 bấm giờ nói trôi chảy 30s không nhìn khung mẫu.',
      'Nghe lại bản ghi âm kiểm tra âm cuối -s/-ed.'
    ],
    [ACT.errors(), ACT.speak('q3_4', 'Ôn Nói Q3–4')]),

  // Week 11: Tăng cường điểm yếu & phản xạ phòng thi
  mkDay(51, 'p4', 11, 1, 'Củng cố Speaking Q8–10 + Q11 trôi chảy', 32,
    'Mẹo giữ điểm B1/B2 Speaking: tránh im lặng quá 3 giây, dùng từ nối "Well, Actually, First, Finally".',
    [
      'Luyện lại Speaking Q8–10 (đính chính lịch trình) đúng thời gian.',
      'Luyện lại Speaking Q11 (60s) và tự chấm theo tiêu chí ETS.',
      'Gửi AI nghe và nhận xét nếu Online.'
    ],
    [ACT.speak('q8_10', 'Ôn Nói Q8–10'), ACT.speak('q11', 'Ôn Nói Q11')]),
  mkDay(52, 'p4', 11, 2, 'Tốc chiến Writing Q1–5 + Q6–7 không nhìn mẫu', 32,
    'Trong phòng thi Q1–5 chỉ có 8 phút cho 5 tranh (~90 giây/câu) — rèn tốc độ ngay hôm nay.',
    [
      'Viết lại 3 câu Q1–5 trong vòng 5 phút, bấm Kiểm tra nhanh Offline đều đạt 5/5.',
      'Viết lại 1 email Q6–7 trong 10 phút không mở bài mẫu.',
      'Đọc kỹ nhận xét & sửa lỗi.'
    ],
    [ACT.write('q1_5', 'Tốc chiến Q1–5'), ACT.write('q6_7', 'Tốc chiến Email')]),
  mkDay(53, 'p4', 11, 3, 'Nghe nâng cao 1.15x để vào thi thấy chậm hẳn', 28,
    'Mẹo cực hiệu quả: luyện tai ở 1.15x trước ngày thi giúp nghe băng thật 1.0x cực kỳ rõ ràng!',
    [
      'Nghe lại Part 1 và Part 2 ở tốc độ 1.15x.',
      'Nghe 1 bài Part 4 ở tốc độ 1.15x để tăng khả năng bắt từ khóa.',
      'Ôn các thẻ từ vựng chưa thuộc hẳn.'
    ],
    [ACT.listen(2, 1.15, 'Part 2 (1.15x)'), ACT.listen(4, 1.15, 'Part 4 (1.15x)')]),
  mkDay(54, 'p4', 11, 4, 'Tổng ôn 60 từ vựng cốt lõi qua SRS & Quiz', 25,
    'Mục tiêu trước tuần cuối: 50+/60 từ đạt trạng thái Đã thuộc.',
    [
      'Chơi liên tiếp 2 lượt Kiểm tra nhanh từ vựng (mục tiêu ≥ 7/8).',
      'Ôn lại tất cả các thẻ SRS có trạng thái "Đang học lại" hoặc "Cần ôn".',
      'Đọc lướt lại bảng 1, 2, 4, 7 trong Sổ tay Ngữ pháp.'
    ],
    [ACT.vocab('all', 'Tổng ôn 60 từ'), ACT.vocabQuiz(), ACT.grammar('Ôn nhanh Ngữ pháp')]),
  mkDay(55, 'p4', 11, 5, 'Nhờ Gia sư AI rà điểm yếu cá nhân', 25,
    'Tận dụng AI để gom chiến thuật riêng cho từng kỹ năng trước tuần về đích.',
    [
      'Mở Chat Gia sư AI và hỏi mẹo khắc phục kỹ năng có % thấp nhất trên Tổng quan.',
      'Chấm nốt mọi bài còn sót trong Hàng đợi AI Offline.',
      'Kiểm tra ngày thi đếm ngược trong mục Cài đặt.'
    ],
    [ACT.tutor('Chat chiến thuật với AI'), { label: 'Cài đặt ngày thi', view: 'settings' }]),

  // Week 12: Về đích & tâm lý phòng thi
  mkDay(56, 'p4', 12, 1, 'Mini-Test lần 3 — Chốt phong độ L&R', 30,
    'Tập trung tuyệt đối và quản lý thời gian bình tĩnh như đang ngồi phòng thi thật.',
    [
      'Hoàn thành Mini-Test 16 câu trong đúng 15 phút.',
      'Kiểm tra thanh tiến độ Nghe + Đọc đã chạm mốc 450 (B1) / 600 (B2) chưa.',
      'Đọc giải thích ngay câu nào còn do dự.'
    ],
    [ACT.miniTest('Thi Mini-Test lần 3')]),
  mkDay(57, 'p4', 12, 2, 'Tổng duyệt khung Speaking B1/B2', 25,
    'Chỉ cần thuộc mượt khung câu, vào phòng thi bạn sẽ bình tĩnh vượt trội!',
    [
      'Đọc to một lượt khung Q3–4 (mô tả tranh), Q8–10 (đính chính) và Q11 (nêu ý kiến).',
      'Tập nói lại 1 đề Q3–4 và 1 đề Q11 thật tự tin, rõ ràng.'
    ],
    [ACT.grammar('Thuộc khung Speaking'), ACT.speak('q11', 'Tổng duyệt Q11')]),
  mkDay(58, 'p4', 12, 3, 'Tổng duyệt khung Writing Email & Essay', 25,
    'Kiểm tra lại danh sách 5 lỗi ngữ pháp bạn hay mắc nhất (chia thì, số ít/số nhiều, giới từ, dấu câu, mạo từ).',
    [
      'Đọc lướt lại mẫu mở/kết Email Q6–7 và 4 đoạn Essay Q8.',
      'Xem lại các bài đã được AI chấm trong Hàng đợi hoặc đọc 1 bài mẫu 300 từ.'
    ],
    [ACT.grammar('Thuộc khung Writing'), ACT.write('q6_7', 'Xem mẫu Email')]),
  mkDay(59, 'p4', 12, 4, 'Xóa sạch Sổ lỗi sai lần cuối', 20,
    'Không nhồi từ mới nữa — giữ đầu óc thoáng và tự tin.',
    [
      'Mở Sổ lỗi sai và đảm bảo còn 0 câu tồn đọng.',
      'Nghe nhẹ 2 câu Part 1 ở 1.0x để giữ cảm giác tai.'
    ],
    [ACT.errors(), ACT.listen(1, 1.0, 'Khởi động tai nhẹ')]),
  mkDay(60, 'p4', 12, 5, 'Hoàn thành lộ trình 12 tuần — Sẵn sàng thi!', 15,
    'Chuẩn bị giấy tờ tùy thân hợp lệ, ngủ đủ giấc và giữ tâm lý thoải mái trước giờ thi!',
    [
      'Xem lại bảng tiến độ 4 kỹ năng ở màn hình Tổng quan.',
      'Kiểm tra lại quy định hồ sơ nộp chuẩn đầu ra tại khoa/phòng đào tạo ĐH Bách khoa Đà Nẵng.',
      'Chúc bạn tự tin lấy bằng ra trường đúng hạn!'
    ],
    [{ label: 'Xem Tổng quan', view: 'dashboard' }, { label: 'Sao lưu tiến độ', view: 'settings' }])
];

export function getRoadmapSummary(doneMap = {}) {
  const safeMap = doneMap && typeof doneMap === 'object' ? doneMap : {};
  const totalDays = ROADMAP_DAYS.length;
  const completedDays = ROADMAP_DAYS.filter((d) => Boolean(safeMap[d.id])).length;
  const pct = totalDays > 0 ? Math.round((completedDays / totalDays) * 100) : 0;
  const currentDay = ROADMAP_DAYS.find((d) => !safeMap[d.id]) || ROADMAP_DAYS[totalDays - 1];
  const allCompleted = completedDays === totalDays;

  const phaseProgress = {};
  for (const ph of ROADMAP_PHASES) {
    const days = ROADMAP_DAYS.filter((d) => d.phaseId === ph.id);
    const done = days.filter((d) => Boolean(safeMap[d.id])).length;
    phaseProgress[ph.id] = {
      done,
      total: days.length,
      pct: days.length > 0 ? Math.round((done / days.length) * 100) : 0
    };
  }

  return {
    totalDays,
    completedDays,
    pct,
    allCompleted,
    currentDay,
    currentWeek: currentDay.week,
    currentPhaseId: currentDay.phaseId,
    phaseProgress
  };
}
