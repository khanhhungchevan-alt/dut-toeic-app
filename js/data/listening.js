export const LISTENING_QUESTIONS = [
  // PART 1 (4 questions with inline SVGs)
  {
    id: 'l_p1_1',
    part: 1,
    partLabel: 'Part 1 • Mô tả tranh',
    title: 'Công trường xây dựng',
    illustration: 'p1_site_blueprint',
    question: 'Nghe 4 mô tả A, B, C, D và chọn câu mô tả đúng nhất bức tranh.',
    options: [
      'The engineers are reviewing a plan at a table.',
      'The workers are climbing onto the roof.',
      'The crane is lifting a wooden box.',
      'The men are removing their helmets outdoors.'
    ],
    answer: 0,
    hideOptionsUntilAnswered: true,
    transcript: '(A) The engineers are reviewing a plan at a table.\n(B) The workers are climbing onto the roof.\n(C) The crane is lifting a wooden box.\n(D) The men are removing their helmets outdoors.',
    translation: '(A) Hai kỹ sư đang xem bản vẽ trên bàn. (Đúng)\n(B) Công nhân đang trèo lên mái nhà.\n(C) Cần cẩu đang nhấc một thùng gỗ.\n(D) Hai người đàn ông đang cởi mũ bảo hộ.',
    explanation: 'Trong hình, hai kỹ sư vẫn đội mũ bảo hộ và đứng cạnh bàn có bản vẽ xanh. Đáp án (A) dùng đúng động từ "are reviewing a plan".',
    trap: 'Bẫy hành động sai ở (B), (C), (D): nhắc tới vật có thật trong hình (roof, crane, helmets) nhưng gắn sai hành động.'
  },
  {
    id: 'l_p1_2',
    part: 1,
    partLabel: 'Part 1 • Mô tả tranh',
    title: 'Cuộc họp thuyết trình',
    illustration: 'p1_meeting_chart',
    question: 'Nghe 4 mô tả A, B, C, D và chọn câu đúng nhất.',
    options: [
      'Everyone is standing near the window.',
      'The presenter is pointing at a chart on the board.',
      'The attendees are folding up their chairs.',
      'The whiteboard is being cleaned with a cloth.'
    ],
    answer: 1,
    hideOptionsUntilAnswered: true,
    transcript: '(A) Everyone is standing near the window.\n(B) The presenter is pointing at a chart on the board.\n(C) The attendees are folding up their chairs.\n(D) The whiteboard is being cleaned with a cloth.',
    translation: '(B) Người thuyết trình đang chỉ vào biểu đồ trên bảng.',
    explanation: 'Người đứng bên trái dùng que chỉ vào biểu đồ cột trên bảng trắng, trong khi ba người còn lại ngồi trước bàn họp.',
    trap: 'Bẫy "is being cleaned" (thể bị động tiếp diễn) rất hay xuất hiện ở Part 1 để đánh lừa nếu không có người đang lau bảng.'
  },
  {
    id: 'l_p1_3',
    part: 1,
    partLabel: 'Part 1 • Mô tả tranh',
    title: 'Quầy lễ tân khách sạn',
    illustration: 'p1_hotel_desk',
    question: 'Nghe 4 mô tả A, B, C, D và chọn câu đúng nhất.',
    options: [
      'A guest is standing at the reception desk with a suitcase.',
      'A clerk is watering a potted plant.',
      'Luggage is being loaded into a taxi.',
      'The lobby is completely empty.'
    ],
    answer: 0,
    hideOptionsUntilAnswered: true,
    transcript: '(A) A guest is standing at the reception desk with a suitcase.\n(B) A clerk is watering a potted plant.\n(C) Luggage is being loaded into a taxi.\n(D) The lobby is completely empty.',
    translation: '(A) Một vị khách đang đứng tại quầy lễ tân cùng chiếc vali.',
    explanation: 'Bức tranh có vị khách đứng cạnh vali đỏ trước quầy "RECEPTION" và nhân viên lễ tân phía sau màn hình máy tính.',
    trap: 'Chậu cây có xuất hiện nhưng không ai tưới nước — tránh chọn câu chỉ đúng danh từ mà sai động từ.'
  },
  {
    id: 'l_p1_4',
    part: 1,
    partLabel: 'Part 1 • Mô tả tranh',
    title: 'Kiểm kê kho hàng',
    illustration: 'p1_warehouse_boxes',
    question: 'Nghe 4 mô tả A, B, C, D và chọn câu đúng nhất.',
    options: [
      'Boxes have been stacked neatly on shelves.',
      'A worker is driving a forklift down the aisle.',
      'All the shelves are empty.',
      'Merchandise is being unloaded outside.'
    ],
    answer: 0,
    hideOptionsUntilAnswered: true,
    transcript: '(A) Boxes have been stacked neatly on shelves.\n(B) A worker is driving a forklift down the aisle.\n(C) All the shelves are empty.\n(D) Merchandise is being unloaded outside.',
    translation: '(A) Các thùng hàng đã được xếp gọn gàng trên kệ.',
    explanation: 'Cấu trúc "have been stacked" mô tả trạng thái các thùng carton đã nằm ngay ngắn trên kệ sắt 3 tầng.',
    trap: 'Phân biệt trạng thái hoàn thành ("have been stacked") với hành động đang diễn ra ("is being unloaded").'
  },

  // PART 2 (6 questions)
  {
    id: 'l_p2_1',
    part: 2,
    partLabel: 'Part 2 • Hỏi – Đáp',
    title: 'Câu hỏi thời gian (When)',
    audioText: 'When will the final project report be submitted?',
    question: 'Nghe câu hỏi và chọn lời đáp phù hợp nhất.',
    options: [
      'By Friday afternoon.',
      'Yes, I submitted the form yesterday.',
      'In the third-floor laboratory.'
    ],
    answer: 0,
    hideOptionsUntilAnswered: true,
    transcript: 'Q: When will the final project report be submitted?\n(A) By Friday afternoon.\n(B) Yes, I submitted the form yesterday.\n(C) In the third-floor laboratory.',
    translation: 'Hỏi: Khi nào báo cáo đồ án cuối cùng sẽ được nộp?\nĐáp (A): Trước chiều thứ Sáu.',
    explanation: 'Câu hỏi "When" không bao giờ trả lời bằng "Yes/No". (C) là địa điểm (trả lời cho "Where").',
    trap: 'Bẫy lặp từ "submitted" trong câu (B) và bẫy Yes/No cho câu hỏi Wh-.'
  },
  {
    id: 'l_p2_2',
    part: 2,
    partLabel: 'Part 2 • Hỏi – Đáp',
    title: 'Câu hỏi địa điểm (Where)',
    audioText: 'Where should I place the new laboratory equipment?',
    question: 'Nghe câu hỏi và chọn lời đáp phù hợp nhất.',
    options: [
      'Next Tuesday at ten.',
      'Near the back door of Room 204.',
      'Because the budget was approved.'
    ],
    answer: 1,
    hideOptionsUntilAnswered: true,
    transcript: 'Q: Where should I place the new laboratory equipment?\n(A) Next Tuesday at ten.\n(B) Near the back door of Room 204.\n(C) Because the budget was approved.',
    translation: 'Hỏi: Tôi nên đặt thiết bị phòng thí nghiệm mới ở đâu?\nĐáp (B): Gần cửa sau của phòng 204.',
    explanation: '"Where" yêu cầu vị trí cụ thể → "Near the back door of Room 204."',
    trap: 'Phân biệt nhanh: (A) trả lời When, (C) trả lời Why.'
  },
  {
    id: 'l_p2_3',
    part: 2,
    partLabel: 'Part 2 • Hỏi – Đáp',
    title: 'Câu trả lời gián tiếp',
    audioText: 'Did Ms. Tran confirm the meeting with the suppliers?',
    question: 'Nghe câu hỏi và chọn lời đáp tự nhiên nhất.',
    options: [
      'She will send an email later this morning.',
      'The meeting room is very bright.',
      'Two boxes of paper.'
    ],
    answer: 0,
    hideOptionsUntilAnswered: true,
    transcript: 'Q: Did Ms. Tran confirm the meeting with the suppliers?\n(A) She will send an email later this morning.\n(B) The meeting room is very bright.\n(C) Two boxes of paper.',
    translation: 'Hỏi: Cô Trần đã xác nhận cuộc họp với nhà cung cấp chưa?\nĐáp (A): Cô ấy sẽ gửi email vào cuối sáng nay.',
    explanation: 'Trong TOEIC Part 2 hiện đại, rất nhiều câu trả lời không nói thẳng Yes/No mà trả lời gián tiếp bằng thông tin liên quan.',
    trap: 'Bẫy lặp lại từ "meeting" trong (B) nhưng lạc nghĩa.'
  },
  {
    id: 'l_p2_4',
    part: 2,
    partLabel: 'Part 2 • Hỏi – Đáp',
    title: 'Câu hỏi người phụ trách (Who)',
    audioText: 'Who is responsible for updating the client database?',
    question: 'Nghe câu hỏi và chọn lời đáp phù hợp nhất.',
    options: [
      'Last month before the conference.',
      'Mr. Minh from the IT department.',
      'Yes, it is very accurate.'
    ],
    answer: 1,
    hideOptionsUntilAnswered: true,
    transcript: 'Q: Who is responsible for updating the client database?\n(A) Last month before the conference.\n(B) Mr. Minh from the IT department.\n(C) Yes, it is very accurate.',
    translation: 'Hỏi: Ai chịu trách nhiệm cập nhật cơ sở dữ liệu khách hàng?\nĐáp (B): Anh Minh ở phòng CNTT.',
    explanation: '"Who" luôn nhắm tới tên người, chức danh hoặc bộ phận phụ trách.',
    trap: 'Loại ngay (C) vì bắt đầu bằng "Yes" và (A) vì nói về thời gian.'
  },
  {
    id: 'l_p2_5',
    part: 2,
    partLabel: 'Part 2 • Hỏi – Đáp',
    title: 'Câu hỏi lựa chọn (Or)',
    audioText: 'Would you prefer to review the draft today or tomorrow?',
    question: 'Nghe câu hỏi và chọn lời đáp phù hợp nhất.',
    options: [
      'Yes, I would love to.',
      'Today would be better for me.',
      'About fifteen pages long.'
    ],
    answer: 1,
    hideOptionsUntilAnswered: true,
    transcript: 'Q: Would you prefer to review the draft today or tomorrow?\n(A) Yes, I would love to.\n(B) Today would be better for me.\n(C) About fifteen pages long.',
    translation: 'Hỏi: Bạn muốn xem bản thảo hôm nay hay ngày mai?\nĐáp (B): Hôm nay sẽ thuận tiện hơn cho tôi.',
    explanation: 'Câu hỏi lựa chọn A or B thì chọn một phương án (hoặc cả hai/không cái nào), không trả lời Yes/No.',
    trap: 'Rất nhiều thí sinh bị bẫy bởi "Yes, I would..." sau "Would you...".'
  },
  {
    id: 'l_p2_6',
    part: 2,
    partLabel: 'Part 2 • Hỏi – Đáp',
    title: 'Câu hỏi đề xuất (Why don’t we)',
    audioText: 'Why don’t we invite the interns to the safety workshop?',
    question: 'Nghe câu hỏi và chọn lời đáp phù hợp nhất.',
    options: [
      'That’s a great idea. I’ll notify them.',
      'Because the traffic was heavy.',
      'Every Monday morning.'
    ],
    answer: 0,
    hideOptionsUntilAnswered: true,
    transcript: 'Q: Why don’t we invite the interns to the safety workshop?\n(A) That’s a great idea. I’ll notify them.\n(B) Because the traffic was heavy.\n(C) Every Monday morning.',
    translation: 'Hỏi: Sao chúng ta không mời các thực tập sinh tham gia buổi tập huấn an toàn nhỉ?\nĐáp (A): Ý hay đấy. Tôi sẽ báo cho họ.',
    explanation: '"Why don’t we + V?" là lời ĐỀ XUẤT chứ không phải câu hỏi nguyên nhân.',
    trap: 'Thấy "Why" mà chọn ngay "Because..." là bẫy kinh điển của Part 2!'
  },

  // PART 3 (2 conversations x 3 questions = 6 questions)
  {
    id: 'l_p3_1',
    part: 3,
    partLabel: 'Part 3 • Hội thoại',
    groupId: 'p3_g1',
    title: 'Hội thoại 1: Lỗi hệ thống máy in văn phòng',
    dialogueLines: [
      { speaker: 'W', text: 'Hi David, have you tried using the color printer on the second floor today?' },
      { speaker: 'M', text: 'Actually, I tried printing the project slides ten minutes ago, but it showed a paper jam error.' },
      { speaker: 'W', text: 'Oh, I need forty handouts for the client meeting at two o’clock. Could we use the one in the design room?' },
      { speaker: 'M', text: 'Sure, let’s head there now. I’ll also email the IT helpdesk so they can fix this printer before tomorrow.' }
    ],
    question: 'What problem is the man mentioning?',
    options: [
      'The meeting room is double-booked.',
      'The printer has a paper jam error.',
      'His laptop battery died.',
      'The client arrived too early.'
    ],
    answer: 1,
    transcript: 'W: Hi David, have you tried using the color printer on the second floor today?\nM: Actually, I tried printing the project slides ten minutes ago, but it showed a paper jam error.\nW: Oh, I need forty handouts for the client meeting at two o’clock. Could we use the one in the design room?\nM: Sure, let’s head there now. I’ll also email the IT helpdesk so they can fix this printer before tomorrow.',
    translation: 'Người nam nói máy in màu ở tầng 2 báo lỗi kẹt giấy (paper jam error).',
    explanation: 'Nghe trực tiếp từ khóa "showed a paper jam error".',
    trap: 'Đọc trước 3 câu hỏi trước khi băng chạy giúp bạn bắt đúng từ khóa.'
  },
  {
    id: 'l_p3_2',
    part: 3,
    partLabel: 'Part 3 • Hội thoại',
    groupId: 'p3_g1',
    title: 'Hội thoại 1: Lỗi hệ thống máy in văn phòng',
    dialogueLines: [
      { speaker: 'W', text: 'Hi David, have you tried using the color printer on the second floor today?' },
      { speaker: 'M', text: 'Actually, I tried printing the project slides ten minutes ago, but it showed a paper jam error.' },
      { speaker: 'W', text: 'Oh, I need forty handouts for the client meeting at two o’clock. Could we use the one in the design room?' },
      { speaker: 'M', text: 'Sure, let’s head there now. I’ll also email the IT helpdesk so they can fix this printer before tomorrow.' }
    ],
    question: 'Why does the woman need the handouts?',
    options: [
      'For a job interview.',
      'For a client meeting at 2:00 P.M.',
      'For a safety inspection.',
      'For a staff birthday party.'
    ],
    answer: 1,
    transcript: 'W: Oh, I need forty handouts for the client meeting at two o’clock.',
    translation: 'Cô ấy cần 40 bản tài liệu phát tay cho cuộc họp khách hàng lúc 2 giờ.',
    explanation: 'Thông tin xuất hiện ở câu trả lời thứ hai của người nữ.',
    trap: 'Chú ý nghe giờ hẹn "two o’clock" (dễ nhầm với "ten minutes ago").'
  },
  {
    id: 'l_p3_3',
    part: 3,
    partLabel: 'Part 3 • Hội thoại',
    groupId: 'p3_g1',
    title: 'Hội thoại 1: Lỗi hệ thống máy in văn phòng',
    dialogueLines: [
      { speaker: 'W', text: 'Hi David, have you tried using the color printer on the second floor today?' },
      { speaker: 'M', text: 'Actually, I tried printing the project slides ten minutes ago, but it showed a paper jam error.' },
      { speaker: 'W', text: 'Oh, I need forty handouts for the client meeting at two o’clock. Could we use the one in the design room?' },
      { speaker: 'M', text: 'Sure, let’s head there now. I’ll also email the IT helpdesk so they can fix this printer before tomorrow.' }
    ],
    question: 'What will the man do after going to the design room?',
    options: [
      'Order new ink cartridges.',
      'Cancel the client meeting.',
      'Email the IT helpdesk to request a repair.',
      'Postpone the project slides.'
    ],
    answer: 2,
    transcript: 'M: I’ll also email the IT helpdesk so they can fix this printer before tomorrow.',
    translation: 'Anh ấy sẽ gửi email cho bộ phận hỗ trợ CNTT để sửa máy in trước ngày mai.',
    explanation: 'Câu hỏi "What will the man do..." thường nằm ở lượt lời cuối cùng.',
    trap: 'Paraphrase: "fix this printer" → "request a repair".'
  },
  {
    id: 'l_p3_4',
    part: 3,
    partLabel: 'Part 3 • Hội thoại',
    groupId: 'p3_g2',
    title: 'Hội thoại 2: Đổi lịch vận chuyển vật tư',
    dialogueLines: [
      { speaker: 'M', text: 'Good morning, Lan. Did the steel pipes for the Da Nang site arrive this morning?' },
      { speaker: 'W', text: 'Not yet. The supplier called to say heavy rain delayed their truck on the highway.' },
      { speaker: 'M', text: 'That might slow down the assembly team. When do they expect to reach the gate?' },
      { speaker: 'W', text: 'They promised delivery by four thirty today. In the meantime, I’ll ask the team to finish wiring the control panels.' }
    ],
    question: 'What is the reason for the delivery delay?',
    options: [
      'An incorrect shipping address.',
      'Heavy rain on the highway.',
      'A shortage of drivers.',
      'Customs paperwork issues.'
    ],
    answer: 1,
    transcript: 'W: The supplier called to say heavy rain delayed their truck on the highway.',
    translation: 'Mưa lớn làm chậm xe tải chở ống thép trên đường cao tốc.',
    explanation: 'Người nữ giải thích trực tiếp nguyên nhân "heavy rain delayed their truck".',
    trap: 'Ghi nhớ từ đồng nghĩa: delayed = postponed / late.'
  },
  {
    id: 'l_p3_5',
    part: 3,
    partLabel: 'Part 3 • Hội thoại',
    groupId: 'p3_g2',
    title: 'Hội thoại 2: Đổi lịch vận chuyển vật tư',
    dialogueLines: [
      { speaker: 'M', text: 'Good morning, Lan. Did the steel pipes for the Da Nang site arrive this morning?' },
      { speaker: 'W', text: 'Not yet. The supplier called to say heavy rain delayed their truck on the highway.' },
      { speaker: 'M', text: 'That might slow down the assembly team. When do they expect to reach the gate?' },
      { speaker: 'W', text: 'They promised delivery by four thirty today. In the meantime, I’ll ask the team to finish wiring the control panels.' }
    ],
    question: 'When is the shipment expected to arrive?',
    options: [
      'By 10:30 A.M.',
      'By 4:30 P.M. today.',
      'Early tomorrow morning.',
      'Next Monday.'
    ],
    answer: 1,
    transcript: 'W: They promised delivery by four thirty today.',
    translation: 'Nhà cung cấp hứa giao hàng trước 4 giờ 30 chiều nay.',
    explanation: 'Cụm "four thirty today" = 4:30 P.M. today.',
    trap: 'Nghe kỹ mốc thời gian và trạng từ "today".'
  },
  {
    id: 'l_p3_6',
    part: 3,
    partLabel: 'Part 3 • Hội thoại',
    groupId: 'p3_g2',
    title: 'Hội thoại 2: Đổi lịch vận chuyển vật tư',
    dialogueLines: [
      { speaker: 'M', text: 'Good morning, Lan. Did the steel pipes for the Da Nang site arrive this morning?' },
      { speaker: 'W', text: 'Not yet. The supplier called to say heavy rain delayed their truck on the highway.' },
      { speaker: 'M', text: 'That might slow down the assembly team. When do they expect to reach the gate?' },
      { speaker: 'W', text: 'They promised delivery by four thirty today. In the meantime, I’ll ask the team to finish wiring the control panels.' }
    ],
    question: 'What will the assembly team do while waiting?',
    options: [
      'Go home early.',
      'Unload another truck.',
      'Finish wiring the control panels.',
      'Repaint the warehouse gate.'
    ],
    answer: 2,
    transcript: 'W: In the meantime, I’ll ask the team to finish wiring the control panels.',
    translation: 'Trong lúc chờ đợi, họ sẽ hoàn thành việc đi dây bảng điều khiển.',
    explanation: '"In the meantime" nghĩa là "trong lúc chờ đợi" — khớp với "while waiting" trong câu hỏi.',
    trap: 'Học thuộc cụm paraphrase "In the meantime" = "while waiting".'
  },

  // PART 4 (2 short talks x 3 questions = 6 questions)
  {
    id: 'l_p4_1',
    part: 4,
    partLabel: 'Part 4 • Độc thoại',
    groupId: 'p4_g1',
    title: 'Thông báo 1: Hướng dẫn tham quan nhà máy',
    audioText: 'Welcome everyone to Hoa Khanh Precision Manufacturing. Before we enter the main production floor, please put on the safety glasses and yellow vests placed on the rack beside you. Photography is not allowed near the robotic assembly line, but you are welcome to take pictures in the lobby exhibition area. Our guided tour will take about forty-five minutes and finish in Conference Room B, where refreshments and a question-and-answer session will begin at eleven fifteen.',
    question: 'What must visitors wear before entering the production floor?',
    options: [
      'Raincoats and boots.',
      'Safety glasses and yellow vests.',
      'Employee name badges only.',
      'Business suits and ties.'
    ],
    answer: 1,
    transcript: 'Welcome everyone to Hoa Khanh Precision Manufacturing. Before we enter the main production floor, please put on the safety glasses and yellow vests placed on the rack beside you. Photography is not allowed near the robotic assembly line, but you are welcome to take pictures in the lobby exhibition area. Our guided tour will take about forty-five minutes and finish in Conference Room B, where refreshments and a question-and-answer session will begin at eleven fifteen.',
    translation: 'Khách tham quan phải đeo kính bảo hộ và mặc áo phản quang màu vàng trước khi vào khu sản xuất.',
    explanation: '"please put on the safety glasses and yellow vests" — từ đồng nghĩa với "wear".',
    trap: 'Chú ý động từ cụm "put on" được diễn đạt lại thành "wear".'
  },
  {
    id: 'l_p4_2',
    part: 4,
    partLabel: 'Part 4 • Độc thoại',
    groupId: 'p4_g1',
    title: 'Thông báo 1: Hướng dẫn tham quan nhà máy',
    audioText: 'Welcome everyone to Hoa Khanh Precision Manufacturing. Before we enter the main production floor, please put on the safety glasses and yellow vests placed on the rack beside you. Photography is not allowed near the robotic assembly line, but you are welcome to take pictures in the lobby exhibition area. Our guided tour will take about forty-five minutes and finish in Conference Room B, where refreshments and a question-and-answer session will begin at eleven fifteen.',
    question: 'Where are visitors allowed to take photographs?',
    options: [
      'Near the robotic assembly line.',
      'Inside the warehouse.',
      'In the lobby exhibition area.',
      'Nowhere in the building.'
    ],
    answer: 2,
    transcript: 'Photography is not allowed near the robotic assembly line, but you are welcome to take pictures in the lobby exhibition area.',
    translation: 'Chỉ được chụp ảnh tại khu trưng bày ở sảnh chính.',
    explanation: 'Nghe kỹ từ nối đối lập "but": không được phép ở dây chuyền robot, nhưng được phép ở sảnh.',
    trap: 'Rất hay nhầm câu phủ định "not allowed" thành "allowed" nếu nghe vội.'
  },
  {
    id: 'l_p4_3',
    part: 4,
    partLabel: 'Part 4 • Độc thoại',
    groupId: 'p4_g1',
    title: 'Thông báo 1: Hướng dẫn tham quan nhà máy',
    audioText: 'Welcome everyone to Hoa Khanh Precision Manufacturing. Before we enter the main production floor, please put on the safety glasses and yellow vests placed on the rack beside you. Photography is not allowed near the robotic assembly line, but you are welcome to take pictures in the lobby exhibition area. Our guided tour will take about forty-five minutes and finish in Conference Room B, where refreshments and a question-and-answer session will begin at eleven fifteen.',
    question: 'What will happen in Conference Room B at 11:15?',
    options: [
      'A final exam.',
      'Refreshments and a Q&A session.',
      'Equipment delivery.',
      'Parking validation.'
    ],
    answer: 1,
    transcript: 'finish in Conference Room B, where refreshments and a question-and-answer session will begin at eleven fifteen.',
    translation: 'Có tiệc trà nhẹ và phần hỏi đáp lúc 11:15 tại phòng họp B.',
    explanation: '"question-and-answer session" thường viết gọn thành "Q&A session".',
    trap: 'Phân biệt "forty-five minutes" (thời lượng) với "eleven fifteen" (giờ bắt đầu).'
  },
  {
    id: 'l_p4_4',
    part: 4,
    partLabel: 'Part 4 • Độc thoại',
    groupId: 'p4_g2',
    title: 'Thông báo 2: Thay đổi cổng lên tàu bay',
    audioText: 'Attention passengers traveling on Pacific Air flight PA 408 to Hanoi. Due to scheduled aircraft maintenance, your departure gate has been changed from Gate 5 to Gate 9, located at the end of Terminal A. Boarding will now begin at six thirty P.M., twenty minutes later than originally printed on your boarding pass. Passengers who need assistance are invited to board first.',
    question: 'Why was the departure gate changed?',
    options: [
      'Bad weather in Hanoi.',
      'Scheduled aircraft maintenance.',
      'A late crew arrival.',
      'Security drills.'
    ],
    answer: 1,
    transcript: 'Attention passengers traveling on Pacific Air flight PA 408 to Hanoi. Due to scheduled aircraft maintenance, your departure gate has been changed from Gate 5 to Gate 9, located at the end of Terminal A. Boarding will now begin at six thirty P.M., twenty minutes later than originally printed on your boarding pass. Passengers who need assistance are invited to board first.',
    translation: 'Vì lý do bảo dưỡng máy bay theo lịch trình.',
    explanation: 'Cụm "Due to + N" chỉ nguyên nhân chính của thông báo.',
    trap: 'Học chắc cụm: Due to = Because of.'
  },
  {
    id: 'l_p4_5',
    part: 4,
    partLabel: 'Part 4 • Độc thoại',
    groupId: 'p4_g2',
    title: 'Thông báo 2: Thay đổi cổng lên tàu bay',
    audioText: 'Attention passengers traveling on Pacific Air flight PA 408 to Hanoi. Due to scheduled aircraft maintenance, your departure gate has been changed from Gate 5 to Gate 9, located at the end of Terminal A. Boarding will now begin at six thirty P.M., twenty minutes later than originally printed on your boarding pass. Passengers who need assistance are invited to board first.',
    question: 'Where should passengers go to board flight PA 408?',
    options: [
      'Gate 5.',
      'Gate 9 in Terminal A.',
      'Terminal B.',
      'The ticket counter.'
    ],
    answer: 1,
    transcript: 'your departure gate has been changed from Gate 5 to Gate 9, located at the end of Terminal A.',
    translation: 'Cổng mới là Cổng 9 ở cuối Nhà ga A.',
    explanation: 'Cấu trúc "changed from X to Y" → luôn lấy giá trị MỚI (Y = Gate 9).',
    trap: 'Đừng chọn cổng cũ (Gate 5) vừa nghe được đầu tiên.'
  },
  {
    id: 'l_p4_6',
    part: 4,
    partLabel: 'Part 4 • Độc thoại',
    groupId: 'p4_g2',
    title: 'Thông báo 2: Thay đổi cổng lên tàu bay',
    audioText: 'Attention passengers traveling on Pacific Air flight PA 408 to Hanoi. Due to scheduled aircraft maintenance, your departure gate has been changed from Gate 5 to Gate 9, located at the end of Terminal A. Boarding will now begin at six thirty P.M., twenty minutes later than originally printed on your boarding pass. Passengers who need assistance are invited to board first.',
    question: 'What time will boarding now start?',
    options: [
      '6:10 P.M.',
      '6:20 P.M.',
      '6:30 P.M.',
      '6:50 P.M.'
    ],
    answer: 2,
    transcript: 'Boarding will now begin at six thirty P.M., twenty minutes later than originally printed on your boarding pass.',
    translation: 'Giờ lên máy bay mới là 6:30 tối.',
    explanation: 'Thông báo nêu trực tiếp "begin at six thirty P.M." (trễ 20 phút so với giờ cũ 6:10).',
    trap: 'Phân biệt giờ mới (6:30) với khoảng thời gian trễ (twenty minutes later).'
  }
];
