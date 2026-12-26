export const WRITING_PROMPTS = [
  {
    id: 'wr_q1_1',
    part: 'q1_5',
    type: 'picture_sentence',
    partLabel: 'Writing Q1–5 • Viết câu theo tranh',
    title: 'Nhân viên làm việc tại bàn',
    illustration: 'wr_laptop_desk',
    keywords: ['type', 'lamp'],
    timeMin: 2,
    prompt: 'Viết ĐÚNG 1 CÂU hoàn chỉnh mô tả bức tranh, bắt buộc chứa cả 2 từ khóa (có thể chia thì/số nhiều).',
    templateB1: 'A man/woman is [verb-ing] ... next to/near a [noun].',
    sampleAnswer: 'The worker is typing on a laptop at a desk beside a bright lamp.'
  },
  {
    id: 'wr_q1_2',
    part: 'q1_5',
    type: 'picture_sentence',
    partLabel: 'Writing Q1–5 • Viết câu theo tranh',
    title: 'Hành khách đợi tàu ở sân ga',
    illustration: 'wr_train_station',
    keywords: ['passenger', 'wait'],
    timeMin: 2,
    prompt: 'Viết ĐÚNG 1 CÂU mô tả bức tranh sử dụng cả hai từ khóa "passenger" và "wait".',
    templateB1: 'The [plural noun] are [verb-ing] ... as the train arrives.',
    sampleAnswer: 'Two passengers are waiting on the platform as an express train arrives.'
  },
  {
    id: 'wr_q1_3',
    part: 'q1_5',
    type: 'picture_sentence',
    partLabel: 'Writing Q1–5 • Viết câu theo tranh',
    title: 'Kỹ sư kiểm tra bảng điều khiển',
    illustration: 'wr_engineer_inspect',
    keywords: ['inspect', 'panel'],
    timeMin: 2,
    prompt: 'Viết ĐÚNG 1 CÂU mô tả bức tranh sử dụng cả hai từ khóa "inspect" và "panel".',
    templateB1: 'An engineer wearing a helmet is inspecting [object] with [tool].',
    sampleAnswer: 'A female engineer is inspecting the control panel while holding a tablet.'
  },
  {
    id: 'wr_q6_1',
    part: 'q6_7',
    type: 'email_response',
    partLabel: 'Writing Q6–7 • Trả lời email',
    title: 'Phản hồi yêu cầu đổi lịch họp nhóm',
    timeMin: 10,
    prompt: `Đọc email sau và viết email trả lời (khoảng 80–130 từ):\n\nFrom: Quang Nguyen <quang.n@danangtech.vn>\nSubject: Rescheduling Friday Project Meeting\n\nHi,\nOur team is supposed to meet this Friday at 9:00 A.M. to review the circuit prototype. However, I have to attend a safety seminar that morning. Could we move the meeting to another time next week? Please also let me know which room is available and whether you need any updated files beforehand.\nThanks,\nQuang`,
    tasks: [
      'Đồng ý đổi lịch và đề xuất ngày/giờ cụ thể tuần sau.',
      'Thông báo phòng họp còn trống.',
      'Yêu cầu 1 tài liệu hoặc file cập nhật cần mang theo.'
    ],
    taskKeywords: [
      ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'next week', 'p.m', 'a.m', 'meet'],
      ['room', 'hall', 'lab', 'office', 'floor', 'available'],
      ['file', 'report', 'slide', 'diagram', 'document', 'send', 'attach', 'before', 'bring']
    ],
    templateB1: 'Dear [Name],\n\nThank you for your email. No problem about Friday morning.\nCould we move our meeting to [Day] at [Time]? I checked and [Room] is available.\nAlso, please send me [file/report] before the meeting so our team can review it.\n\nBest regards,\n[Your Name]',
    sampleAnswer: `Dear Quang,\n\nThank you for letting me know about your seminar on Friday morning. Rescheduling our meeting is no problem at all.\n\nWould next Tuesday at 2:00 P.M. work for you? I checked the booking system, and Room 304 on the third floor is available at that time.\n\nIn addition, could you please send me the updated test results and circuit diagram by Monday evening? That way, everyone can review the latest data before our discussion.\n\nBest regards,\nMinh`
  },
  {
    id: 'wr_q6_2',
    part: 'q6_7',
    type: 'email_response',
    partLabel: 'Writing Q6–7 • Trả lời email',
    title: 'Hỏi thông tin khóa thực tập / tuyển dụng',
    timeMin: 10,
    prompt: `Đọc tin nhắn từ phòng Nhân sự và viết email phản hồi (khoảng 80–130 từ):\n\nFrom: HR Department <hr@centralsoft.vn>\nSubject: Invitation to Technical Interview\n\nDear Candidate,\nWe are pleased to invite you to an interview for the Junior Engineer position next Wednesday at 10:00 A.M. at our Da Nang office. Please confirm your attendance and let us know if you have any questions about the interview process or required documents.\nBest,\nHR Team`,
    tasks: [
      'Cảm ơn và xác nhận sẽ tham dự đúng giờ.',
      'Đặt ít nhất 2 câu hỏi về quy trình phỏng vấn hoặc giấy tờ cần mang.',
      'Dùng lời chào & lời kết chuyên nghiệp.'
    ],
    taskKeywords: [
      ['confirm', 'attend', 'happy', 'pleased', 'thank', 'wednesday', '10:00'],
      ['question', 'bring', 'document', 'cv', 'resume', 'transcript', 'certificate', 'process', 'long', 'online']
    ],
    templateB1: 'Dear HR Team,\n\nThank you for the interview invitation. I am writing to confirm that I will attend on Wednesday at 10:00 A.M.\nI have two short questions. First, what documents should I bring? Second, how long will the interview last?\nThank you for your time.\n\nSincerely,\n[Your Name]',
    sampleAnswer: `Dear HR Team,\n\nThank you very much for inviting me to interview for the Junior Engineer position. I am happy to confirm that I will attend next Wednesday at 10:00 A.M. at your Da Nang office.\n\nI have two quick questions before the interview. First, should I bring printed copies of my university transcript and TOEIC certificate in addition to my CV? Second, could you let me know how long the interview will take and whether there will be a short technical test?\n\nI look forward to meeting your team.\n\nSincerely,\nAnh Khoa`
  },
  {
    id: 'wr_q8_1',
    part: 'q8',
    type: 'opinion_essay',
    partLabel: 'Writing Q8 • Bài luận quan điểm',
    title: 'Làm việc từ xa (Remote Work) hay tại văn phòng?',
    timeMin: 30,
    targetWords: 300,
    prompt: 'Do you agree or disagree with the following statement? "Working remotely is more beneficial than working in a traditional office." Use specific reasons and examples to support your opinion. (Mục tiêu: ~300 từ)',
    templateB1: `• Mở bài (2–3 câu): Giới thiệu chủ đề + nêu rõ đồng ý/không đồng ý.\n• Thân bài 1 (4–5 câu): Firstly, ... For example, ... Therefore, ...\n• Thân bài 2 (4–5 câu): Secondly, ... For instance, ... As a result, ...\n• Kết bài (2 câu): In conclusion, ...`,
    sampleAnswer: `In recent years, remote work has become much more common thanks to reliable internet connections, cloud platforms, and modern collaboration software. In my opinion, working remotely is more beneficial than working in a traditional office for both employees and companies.

Firstly, remote work saves a significant amount of time and money spent commuting every day. In rapidly growing cities such as Da Nang or Ho Chi Minh City, employees often spend one to two hours stuck in heavy traffic during rush hours. For example, instead of rushing through morning congestion and paying for fuel, a software engineer who works from home can use that extra time to exercise, prepare a healthy breakfast, or finish urgent project tasks early in the day. As a result, workers experience far less stress, feel more motivated, and enjoy a much healthier work-life balance.

Secondly, flexible workspaces frequently increase individual productivity and focus. In a traditional office, frequent interruptions from coworkers, loud conversations, and constant phone calls can easily break concentration when solving technical problems. By contrast, working from a quiet home desk allows employees to organize their schedules thoughtfully and complete complex reports or designs more accurately. Moreover, companies benefit financially because they can reduce office rental fees, utility bills, and maintenance costs, while also recruiting talented professionals from other cities without requiring relocation.

Of course, remote work does require strong self-discipline, clear written communication, and reliable digital tools so that team members do not feel isolated. However, with well-planned weekly video meetings, shared task boards, and transparent deadlines, teams can still cooperate smoothly and build trust across distances.

In conclusion, because remote work reduces daily commuting stress, improves deep concentration, and lowers operating costs for organizations, I strongly believe it offers far greater long-term advantages than working in a traditional office.`
  },
  {
    id: 'wr_q8_2',
    part: 'q8',
    type: 'opinion_essay',
    partLabel: 'Writing Q8 • Bài luận quan điểm',
    title: 'Nên ưu tiên thực tập hay điểm số GPA?',
    timeMin: 30,
    targetWords: 300,
    prompt: 'Some people believe university students should focus mainly on getting high grades, while others think gaining work experience through internships is more important. Which view do you agree with and why? (Mục tiêu: ~300 từ)',
    templateB1: `• Mở bài: Nêu 2 luồng ý kiến + chọn lập trường của bạn.\n• Thân bài 1: Lợi ích thực tế (kỹ năng nghề nghiệp, giao tiếp).\n• Thân bài 2: Cơ hội việc làm & kết nối sau khi ra trường.\n• Kết bài: Tổng kết + nhắc lại quan điểm.`,
    sampleAnswer: `University students often debate whether they should dedicate most of their energy to achieving high grades or gaining real-world experience through internships. While strong academic results are certainly helpful for scholarships and graduate programs, I firmly believe that internships are more important for preparing graduates for competitive modern careers.

Firstly, internships teach practical technical and communication skills that university textbooks rarely cover in full detail. In a traditional lecture hall, students mostly focus on theory, calculations, and written examinations. However, inside an actual company or engineering factory, interns learn how to use industry-standard tools, diagnose unexpected production problems, and collaborate with teammates under strict real-world deadlines. For example, an engineering student who completes a six-month internship already knows how to read live project schedules, follow workplace safety procedures, and write clear English status emails, which immediately sets them apart from candidates with zero practical experience.

Secondly, relevant work experience greatly improves employment opportunities after graduation. Most employers prefer to hire graduates who can contribute productively within a short time rather than spending months teaching basic office habits and teamwork skills. Furthermore, performing reliably during an internship helps students build a valuable professional network with mentors and managers, and in many cases it leads directly to a full-time job offer even before graduation day. It also helps young people confirm whether a particular industry genuinely fits their long-term interests and strengths.

Certainly, students should not neglect their university coursework completely, because maintaining a solid academic foundation demonstrates responsibility, analytical thinking, and discipline. Nevertheless, once core grades and graduation requirements are securely met, real workplace practice provides far greater long-term value.

In conclusion, because internships build practical job readiness, expand professional networks, and open direct career paths, I believe university students should prioritize gaining hands-on work experience alongside their studies.`
  }
];
