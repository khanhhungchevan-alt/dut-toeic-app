export const VOCAB_THEMES = [
  { id: 'all', label: 'Tất cả (60)' },
  { id: 'office', label: 'Văn phòng & Họp' },
  { id: 'contract', label: 'Hợp đồng & Thương mại' },
  { id: 'tech', label: 'Kỹ thuật & Dự án' },
  { id: 'hr', label: 'Nhân sự & Tuyển dụng' },
  { id: 'finance', label: 'Tài chính & Hóa đơn' },
  { id: 'travel', label: 'Lịch trình & Công tác' }
];

export const VOCAB_CARDS = [
  // Office (10)
  { id: 'v_01', theme: 'office', word: 'agenda', ipa: '/əˈdʒen.də/', pos: 'n', meaningVi: 'chương trình cuộc họp', example: 'Please review the meeting agenda before 9 A.M.', exampleVi: 'Vui lòng xem trước chương trình cuộc họp trước 9 giờ sáng.', family: 'agenda item' },
  { id: 'v_02', theme: 'office', word: 'postpone', ipa: '/poʊstˈpoʊn/', pos: 'v', meaningVi: 'trì hoãn, dời lại', example: 'The manager decided to postpone the workshop until Friday.', exampleVi: 'Quản lý quyết định dời buổi hội thảo sang thứ Sáu.', family: 'postponement (n)' },
  { id: 'v_03', theme: 'office', word: 'attendee', ipa: '/əˌtenˈdiː/', pos: 'n', meaningVi: 'người tham dự', example: 'Every attendee received a printed handbook.', exampleVi: 'Mỗi người tham dự đều nhận một sổ tay bản in.', family: 'attend (v), attendance (n)' },
  { id: 'v_04', theme: 'office', word: 'confirm', ipa: '/kənˈfɜːrm/', pos: 'v', meaningVi: 'xác nhận', example: 'Please confirm your reservation by email.', exampleVi: 'Vui lòng xác nhận đặt chỗ qua email.', family: 'confirmation (n), confirmed (adj)' },
  { id: 'v_05', theme: 'office', word: 'notify', ipa: '/ˈnoʊ.tɪ.faɪ/', pos: 'v', meaningVi: 'thông báo', example: 'We will notify all students about the room change.', exampleVi: 'Chúng tôi sẽ thông báo tất cả sinh viên về việc đổi phòng.', family: 'notification (n), notice (n)' },
  { id: 'v_06', theme: 'office', word: 'distribute', ipa: '/dɪˈstrɪb.juːt/', pos: 'v', meaningVi: 'phân phát, phân phối', example: 'Interns helped distribute handouts before the talk.', exampleVi: 'Thực tập sinh hỗ trợ phát tài liệu trước buổi nói chuyện.', family: 'distribution (n), distributor (n)' },
  { id: 'v_07', theme: 'office', word: 'approve', ipa: '/əˈpruːv/', pos: 'v', meaningVi: 'phê duyệt, chấp thuận', example: 'The director must approve all travel requests.', exampleVi: 'Giám đốc phải phê duyệt mọi đề xuất công tác.', family: 'approval (n), approved (adj)' },
  { id: 'v_08', theme: 'office', word: 'efficient', ipa: '/ɪˈfɪʃ.ənt/', pos: 'adj', meaningVi: 'hiệu quả, năng suất cao', example: 'This new workflow is much more efficient.', exampleVi: 'Quy trình làm việc mới này hiệu quả hơn nhiều.', family: 'efficiency (n), efficiently (adv)' },
  { id: 'v_09', theme: 'office', word: 'submit', ipa: '/səbˈmɪt/', pos: 'v', meaningVi: 'nộp, đệ trình', example: 'Submit your final report before the deadline.', exampleVi: 'Hãy nộp báo cáo cuối kỳ trước hạn chót.', family: 'submission (n)' },
  { id: 'v_10', theme: 'office', word: 'available', ipa: '/əˈveɪ.lə.bəl/', pos: 'adj', meaningVi: 'có sẵn, rảnh', example: 'Room 302 is available tomorrow afternoon.', exampleVi: 'Phòng 302 còn trống vào chiều mai.', family: 'availability (n)' },

  // Contract (10)
  { id: 'v_11', theme: 'contract', word: 'agreement', ipa: '/əˈɡriː.mənt/', pos: 'n', meaningVi: 'thỏa thuận, hợp đồng', example: 'Both parties signed the agreement yesterday.', exampleVi: 'Cả hai bên đã ký thỏa thuận vào hôm qua.', family: 'agree (v), agreeable (adj)' },
  { id: 'v_12', theme: 'contract', word: 'comply', ipa: '/kəmˈplaɪ/', pos: 'v', meaningVi: 'tuân thủ', example: 'All suppliers must comply with safety rules.', exampleVi: 'Mọi nhà cung cấp phải tuân thủ quy định an toàn.', family: 'compliance (n), compliant (adj)' },
  { id: 'v_13', theme: 'contract', word: 'negotiate', ipa: '/nɪˈɡoʊ.ʃi.eɪt/', pos: 'v', meaningVi: 'đàm phán, thương lượng', example: 'We are trying to negotiate a lower price.', exampleVi: 'Chúng tôi đang cố đàm phán mức giá thấp hơn.', family: 'negotiation (n), negotiable (adj)' },
  { id: 'v_14', theme: 'contract', word: 'renew', ipa: '/rɪˈnuː/', pos: 'v', meaningVi: 'gia hạn', example: 'Do not forget to renew your library card.', exampleVi: 'Đừng quên gia hạn thẻ thư viện.', family: 'renewal (n), renewable (adj)' },
  { id: 'v_15', theme: 'contract', word: 'warranty', ipa: '/ˈwɔːr.ən.ti/', pos: 'n', meaningVi: 'bảo hành', example: 'The laptop includes a two-year warranty.', exampleVi: 'Máy tính xách tay kèm theo bảo hành hai năm.', family: 'under warranty' },
  { id: 'v_16', theme: 'contract', word: 'clause', ipa: '/klɔːz/', pos: 'n', meaningVi: 'điều khoản', example: 'Read the payment clause very carefully.', exampleVi: 'Hãy đọc thật kỹ điều khoản thanh toán.', family: 'contract clause' },
  { id: 'v_17', theme: 'contract', word: 'obligate', ipa: '/ˈɑːb.lɪ.ɡeɪt/', pos: 'v', meaningVi: 'bắt buộc, ràng buộc', example: 'The contract obligates us to deliver on time.', exampleVi: 'Hợp đồng ràng buộc chúng tôi phải giao đúng hạn.', family: 'obligation (n), obligatory (adj)' },
  { id: 'v_18', theme: 'contract', word: 'expire', ipa: '/ɪkˈspaɪr/', pos: 'v', meaningVi: 'hết hạn', example: 'My English certificate will expire in two years.', exampleVi: 'Chứng chỉ tiếng Anh của tôi sẽ hết hạn sau hai năm.', family: 'expiration (n), expired (adj)' },
  { id: 'v_19', theme: 'contract', word: 'resolve', ipa: '/rɪˈzɑːlv/', pos: 'v', meaningVi: 'giải quyết', example: 'Support staff resolved the issue quickly.', exampleVi: 'Nhân viên hỗ trợ đã giải quyết sự cố nhanh chóng.', family: 'resolution (n)' },
  { id: 'v_20', theme: 'contract', word: 'establish', ipa: '/ɪˈstæb.lɪʃ/', pos: 'v', meaningVi: 'thiết lập, thành lập', example: 'They plan to establish a branch in Da Nang.', exampleVi: 'Họ dự định mở chi nhánh tại Đà Nẵng.', family: 'establishment (n)' },

  // Tech & Engineering (10)
  { id: 'v_21', theme: 'tech', word: 'prototype', ipa: '/ˈproʊ.tə.taɪp/', pos: 'n', meaningVi: 'nguyên mẫu, bản mẫu thử', example: 'Engineers tested the new sensor prototype.', exampleVi: 'Các kỹ sư đã kiểm thử nguyên mẫu cảm biến mới.', family: 'test a prototype' },
  { id: 'v_22', theme: 'tech', word: 'inspect', ipa: '/ɪnˈspekt/', pos: 'v', meaningVi: 'kiểm tra, thanh tra', example: 'Inspect the machine before starting production.', exampleVi: 'Hãy kiểm tra máy móc trước khi bắt đầu sản xuất.', family: 'inspection (n), inspector (n)' },
  { id: 'v_23', theme: 'tech', word: 'maintenance', ipa: '/ˈmeɪn.tən.əns/', pos: 'n', meaningVi: 'bảo trì, bảo dưỡng', example: 'The server is down for routine maintenance.', exampleVi: 'Máy chủ tạm ngưng để bảo trì định kỳ.', family: 'maintain (v)' },
  { id: 'v_24', theme: 'tech', word: 'assemble', ipa: '/əˈsem.bəl/', pos: 'v', meaningVi: 'lắp ráp', example: 'Workers assemble the solar panels on site.', exampleVi: 'Công nhân lắp ráp các tấm pin mặt trời tại hiện trường.', family: 'assembly (n)' },
  { id: 'v_25', theme: 'tech', word: 'defective', ipa: '/dɪˈfek.tɪv/', pos: 'adj', meaningVi: 'bị lỗi, hỏng hóc', example: 'Please return any defective parts immediately.', exampleVi: 'Vui lòng hoàn trả ngay mọi linh kiện bị lỗi.', family: 'defect (n)' },
  { id: 'v_26', theme: 'tech', word: 'install', ipa: '/ɪnˈstɔːl/', pos: 'v', meaningVi: 'lắp đặt, cài đặt', example: 'Technicians will install the update tonight.', exampleVi: 'Kỹ thuật viên sẽ cài đặt bản cập nhật tối nay.', family: 'installation (n)' },
  { id: 'v_27', theme: 'tech', word: 'accurate', ipa: '/ˈæk.jər.ət/', pos: 'adj', meaningVi: 'chính xác', example: 'The digital gauge provides accurate readings.', exampleVi: 'Đồng hồ đo điện tử cho kết quả chính xác.', family: 'accuracy (n), accurately (adv)' },
  { id: 'v_28', theme: 'tech', word: 'implement', ipa: '/ˈɪm.plə.ment/', pos: 'v', meaningVi: 'triển khai, áp dụng', example: 'We will implement the new safety plan next week.', exampleVi: 'Chúng tôi sẽ triển khai kế hoạch an toàn mới tuần tới.', family: 'implementation (n)' },
  { id: 'v_29', theme: 'tech', word: 'specification', ipa: '/ˌspes.ə.fəˈkeɪ.ʃən/', pos: 'n', meaningVi: 'thông số kỹ thuật', example: 'The product meets all design specifications.', exampleVi: 'Sản phẩm đáp ứng mọi thông số thiết kế.', family: 'specify (v), specific (adj)' },
  { id: 'v_30', theme: 'tech', word: 'reliable', ipa: '/rɪˈlaɪ.ə.bəl/', pos: 'adj', meaningVi: 'đáng tin cậy, ổn định', example: 'We need a reliable backup power system.', exampleVi: 'Chúng tôi cần hệ thống điện dự phòng đáng tin cậy.', family: 'rely (v), reliability (n)' },

  // HR (10)
  { id: 'v_31', theme: 'hr', word: 'applicant', ipa: '/ˈæp.lɪ.kənt/', pos: 'n', meaningVi: 'ứng viên nộp đơn', example: 'Each applicant must submit a résumé online.', exampleVi: 'Mỗi ứng viên phải nộp CV trực tuyến.', family: 'apply (v), application (n)' },
  { id: 'v_32', theme: 'hr', word: 'qualified', ipa: '/ˈkwɑː.lə.faɪd/', pos: 'adj', meaningVi: 'đủ năng lực, đủ tiêu chuẩn', example: 'She is highly qualified for the engineer role.', exampleVi: 'Cô ấy rất đủ năng lực cho vị trí kỹ sư.', family: 'qualify (v), qualification (n)' },
  { id: 'v_33', theme: 'hr', word: 'recruit', ipa: '/rɪˈkruːt/', pos: 'v', meaningVi: 'tuyển dụng', example: 'The company plans to recruit ten interns.', exampleVi: 'Công ty dự định tuyển mười thực tập sinh.', family: 'recruitment (n), recruiter (n)' },
  { id: 'v_34', theme: 'hr', word: 'stipend', ipa: '/ˈstaɪ.pend/', pos: 'n', meaningVi: 'tiền phụ cấp, học bổng', example: 'Interns receive a monthly travel stipend.', exampleVi: 'Thực tập sinh nhận phụ cấp đi lại hằng tháng.', family: 'monthly stipend' },
  { id: 'v_35', theme: 'hr', word: 'supervisor', ipa: '/ˈsuː.pər.vaɪ.zər/', pos: 'n', meaningVi: 'người giám sát, cấp trên', example: 'Report any hazard to your supervisor.', exampleVi: 'Báo ngay mọi nguy cơ mất an toàn cho cấp trên.', family: 'supervise (v), supervision (n)' },
  { id: 'v_36', theme: 'hr', word: 'promotion', ipa: '/prəˈmoʊ.ʃən/', pos: 'n', meaningVi: 'sự thăng chức / khuyến mãi', example: 'He earned a promotion after two years.', exampleVi: 'Anh ấy được thăng chức sau hai năm.', family: 'promote (v)' },
  { id: 'v_37', theme: 'hr', word: 'résumé', ipa: '/ˈrez.ə.meɪ/', pos: 'n', meaningVi: 'sơ yếu lý lịch (CV)', example: 'Bring two printed copies of your résumé.', exampleVi: 'Hãy mang theo hai bản in CV của bạn.', family: 'update a résumé' },
  { id: 'v_38', theme: 'hr', word: 'mandatory', ipa: '/ˈmæn.də.tɔːr.i/', pos: 'adj', meaningVi: 'bắt buộc', example: 'Safety training is mandatory for new staff.', exampleVi: 'Đào tạo an toàn là bắt buộc với nhân viên mới.', family: 'mandate (v/n)' },
  { id: 'v_39', theme: 'hr', word: 'benefit', ipa: '/ˈben.ə.fɪt/', pos: 'n', meaningVi: 'phúc lợi, lợi ích', example: 'Health insurance is a key employee benefit.', exampleVi: 'Bảo hiểm y tế là phúc lợi quan trọng cho nhân viên.', family: 'beneficial (adj)' },
  { id: 'v_40', theme: 'hr', word: 'evaluate', ipa: '/ɪˈvæl.ju.eɪt/', pos: 'v', meaningVi: 'đánh giá', example: 'Managers evaluate team performance quarterly.', exampleVi: 'Quản lý đánh giá hiệu suất nhóm theo quý.', family: 'evaluation (n)' },

  // Finance (10)
  { id: 'v_41', theme: 'finance', word: 'invoice', ipa: '/ˈɪn.vɔɪs/', pos: 'n', meaningVi: 'hóa đơn yêu cầu thanh toán', example: 'Please pay the invoice within thirty days.', exampleVi: 'Vui lòng thanh toán hóa đơn trong vòng 30 ngày.', family: 'issue an invoice' },
  { id: 'v_42', theme: 'finance', word: 'budget', ipa: '/ˈbʌdʒ.ɪt/', pos: 'n', meaningVi: 'ngân sách', example: 'The project stayed under budget this year.', exampleVi: 'Dự án giữ đúng dưới mức ngân sách năm nay.', family: 'budgetary (adj)' },
  { id: 'v_43', theme: 'finance', word: 'reimburse', ipa: '/ˌriː.ɪmˈbɜːrs/', pos: 'v', meaningVi: 'hoàn tiền chi phí', example: 'The firm will reimburse your hotel bill.', exampleVi: 'Công ty sẽ hoàn lại chi phí khách sạn cho bạn.', family: 'reimbursement (n)' },
  { id: 'v_44', theme: 'finance', word: 'receipt', ipa: '/rɪˈsiːt/', pos: 'n', meaningVi: 'biên lai', example: 'Keep the receipt to claim a refund.', exampleVi: 'Giữ lại biên lai để yêu cầu hoàn tiền.', family: 'receive (v)' },
  { id: 'v_45', theme: 'finance', word: 'revenue', ipa: '/ˈrev.ə.nuː/', pos: 'n', meaningVi: 'doanh thu', example: 'Annual revenue increased by twelve percent.', exampleVi: 'Doanh thu năm tăng mười hai phần trăm.', family: 'sales revenue' },
  { id: 'v_46', theme: 'finance', word: 'expense', ipa: '/ɪkˈspens/', pos: 'n', meaningVi: 'chi phí, khoản chi', example: 'Travel expenses should be reported monthly.', exampleVi: 'Chi phí đi lại cần báo cáo hằng tháng.', family: 'expensive (adj)' },
  { id: 'v_47', theme: 'finance', word: 'estimate', ipa: '/ˈes.tə.mət/', pos: 'n', meaningVi: 'bản dự toán, ước tính', example: 'Ask the contractor for a written estimate.', exampleVi: 'Hãy xin nhà thầu một bản dự toán bằng văn bản.', family: 'estimation (n)' },
  { id: 'v_48', theme: 'finance', word: 'refund', ipa: '/ˈriː.fʌnd/', pos: 'n', meaningVi: 'tiền hoàn lại', example: 'Customers may request a full refund within 14 days.', exampleVi: 'Khách có thể yêu cầu hoàn tiền đủ trong 14 ngày.', family: 'refundable (adj)' },
  { id: 'v_49', theme: 'finance', word: 'discount', ipa: '/ˈdɪs.kaʊnt/', pos: 'n', meaningVi: 'giảm giá, chiết khấu', example: 'Students receive a ten percent discount.', exampleVi: 'Sinh viên được giảm giá mười phần trăm.', family: 'discounted (adj)' },
  { id: 'v_50', theme: 'finance', word: 'significantly', ipa: '/sɪɡˈnɪf.ə.kənt.li/', pos: 'adv', meaningVi: 'đáng kể', example: 'Energy costs dropped significantly after upgrades.', exampleVi: 'Chi phí điện giảm đáng kể sau khi nâng cấp.', family: 'significant (adj), significance (n)' },

  // Travel & Schedule (10)
  { id: 'v_51', theme: 'travel', word: 'departure', ipa: '/dɪˈpɑːr.tʃər/', pos: 'n', meaningVi: 'sự khởi hành', example: 'Check the monitor for your departure gate.', exampleVi: 'Xem màn hình để biết cổng khởi hành.', family: 'depart (v)' },
  { id: 'v_52', theme: 'travel', word: 'itinerary', ipa: '/aɪˈtɪn.ə.rer.i/', pos: 'n', meaningVi: 'lịch trình chuyến đi', example: 'I emailed you the updated trip itinerary.', exampleVi: 'Tôi đã gửi email lịch trình chuyến đi cập nhật.', family: 'travel itinerary' },
  { id: 'v_53', theme: 'travel', word: 'accommodation', ipa: '/əˌkɑː.məˈdeɪ.ʃən/', pos: 'n', meaningVi: 'chỗ ở, lưu trú', example: 'The package includes hotel accommodation.', exampleVi: 'Gói dịch vụ bao gồm chỗ ở khách sạn.', family: 'accommodate (v)' },
  { id: 'v_54', theme: 'travel', word: 'delay', ipa: '/dɪˈleɪ/', pos: 'n', meaningVi: 'sự chậm trễ', example: 'Heavy fog caused a two-hour delay.', exampleVi: 'Sương mù dày gây chậm trễ hai giờ.', family: 'delayed (adj)' },
  { id: 'v_55', theme: 'travel', word: 'reservation', ipa: '/ˌrez.ərˈveɪ.ʃən/', pos: 'n', meaningVi: 'sự đặt chỗ trước', example: 'You need a reservation for the Friday seminar.', exampleVi: 'Bạn cần đặt chỗ trước cho hội thảo thứ Sáu.', family: 'reserve (v)' },
  { id: 'v_56', theme: 'travel', word: 'boarding pass', ipa: '/ˈbɔːr.dɪŋ pæs/', pos: 'n', meaningVi: 'thẻ lên tàu bay', example: 'Please show your boarding pass at Gate 9.', exampleVi: 'Vui lòng xuất trình thẻ lên máy bay tại Cổng 9.', family: 'board (v)' },
  { id: 'v_57', theme: 'travel', word: 'convenient', ipa: '/kənˈviː.ni.ənt/', pos: 'adj', meaningVi: 'thuận tiện', example: 'The campus bus stop is very convenient.', exampleVi: 'Trạm xe buýt trường rất thuận tiện.', family: 'convenience (n)' },
  { id: 'v_58', theme: 'travel', word: 'temporarily', ipa: '/ˌtem.pəˈrer.ə.li/', pos: 'adv', meaningVi: 'tạm thời', example: 'The parking garage is temporarily closed.', exampleVi: 'Nhà xe đang tạm thời đóng cửa.', family: 'temporary (adj)' },
  { id: 'v_59', theme: 'travel', word: 'proceed', ipa: '/prəˈsiːd/', pos: 'v', meaningVi: 'tiến hành, di chuyển tiếp', example: 'Passengers should proceed to Terminal A.', exampleVi: 'Hành khách hãy di chuyển sang Nhà ga A.', family: 'procedure (n)' },
  { id: 'v_60', theme: 'travel', word: 'complimentary', ipa: '/ˌkɑːm.pləˈmen.tər.i/', pos: 'adj', meaningVi: 'miễn phí (quà tặng kèm)', example: 'Breakfast is complimentary for hotel guests.', exampleVi: 'Bữa sáng miễn phí cho khách lưu trú khách sạn.', family: 'complimentary ticket' }
];

export const GRAMMAR_GUIDES = [
  {
    id: 'g_1',
    category: 'Reading Part 5',
    title: 'Mẹo nhận diện Từ loại (Word Forms) trong 5 giây',
    summary: 'Nhìn từ ngay trước & sau chỗ trống thay vì dịch cả câu.',
    points: [
      'a/an/the + (adv) + adj + N — VD: a very detailed proposal',
      'S + adv + V hoặc V + O + adv — VD: explained clearly',
      'be / seem / become / remain + adj — VD: remain open',
      'Tính từ sở hữu (my/your/our/their) + N — VD: your patience',
      'Đuôi hay gặp: -tion/-ment/-ness (N) • -ful/-ive/-al/-able (Adj) • -ly (Adv)'
    ]
  },
  {
    id: 'g_2',
    category: 'Reading Part 5',
    title: '6 Thì động từ cốt lõi đạt B1–B2',
    summary: 'Nắm dấu hiệu thời gian đi kèm để chọn thì không sai.',
    points: [
      'Hiện tại đơn (always, every, regularly): sự thật / lịch trình.',
      'Hiện tại hoàn thành (since, for, recently, already, yet): kéo dài tới hiện tại.',
      'Quá khứ đơn (yesterday, last week, ago, in 2024).',
      'Quá khứ hoàn thành (by the time + QKĐ, had + V3/ed).',
      'Tương lai đơn (will + V) & Tương lai hoàn thành (by + mốc tương lai, will have + V3/ed).'
    ]
  },
  {
    id: 'g_3',
    category: 'Reading Part 5',
    title: 'Câu bị động & Động từ khuyết thiếu',
    summary: 'Kiểm tra chủ ngữ tự làm hay bị tác động, và phía sau có tân ngữ không.',
    points: [
      'Công thức: be + V3/ed (VD: must be submitted, will be held).',
      'Sau chỗ trống là giới từ (by/in/to/before) hoặc hết câu → 80% là bị động.',
      'Part 1: "have been + V3" = trạng thái xong rồi; "is being + V3" = đang có người làm.'
    ]
  },
  {
    id: 'g_4',
    category: 'Reading Part 5–6',
    title: 'Although vs Despite & Because vs Because of',
    summary: 'Câu hỏi "ăn điểm miễn phí" hầu như đề nào cũng có 1–2 câu.',
    points: [
      'Liên từ (+ Mệnh đề S + V): although, even though, because, since, while.',
      'Giới từ (+ Cụm danh từ / V-ing): despite, in spite of, because of, due to, during.',
      'Trạng từ nối (đứng đầu câu sau dấu chấm/chấm phẩy + dấu phẩy): However, Therefore, Moreover.'
    ]
  },
  {
    id: 'g_5',
    category: 'Reading Part 5',
    title: 'Mệnh đề quan hệ & Rút gọn phân từ',
    summary: 'Chọn who / which / whose / where và rút gọn V-ing / V3.',
    points: [
      'Người → who (làm chủ ngữ), whom (làm tân ngữ). Vật → which.',
      'Sở hữu (N + ____ + N) → whose (VD: the supplier whose parts...).',
      'Rút gọn chủ động → V-ing (Passengers waiting for...).',
      'Rút gọn bị động → V3/ed (documents attached below).'
    ]
  },
  {
    id: 'g_6',
    category: 'Reading Part 5',
    title: 'Câu điều kiện Loại 1–3 & Đảo ngữ cơ bản',
    summary: 'Phối hợp chuẩn giữa mệnh đề If và mệnh đề chính.',
    points: [
      'Loại 1: If + hiện tại đơn, will/can + V (rất hay gặp ở email công sở).',
      'Loại 2: If + quá khứ đơn (were), would + V.',
      'Loại 3: If + had V3/ed, would have V3/ed.',
      'Đảo ngữ Loại 1: Should + S + V, ... (= If S should V).'
    ]
  },
  {
    id: 'g_7',
    category: 'Reading Part 5–6',
    title: 'Giới từ thời gian & Collocation hay ra thi',
    summary: 'Tránh nhầm by/until và các cụm từ cố định công sở.',
    points: [
      'by + deadline (trước/hạn chót: submit by Friday).',
      'until + thời điểm (kéo dài đến khi: open until 9 P.M.).',
      'during + danh từ (trong suốt sự kiện); while + S + V.',
      'Cụm cố định: comply with, responsible for, look forward to + V-ing, prior to + N, work under a supervisor.'
    ]
  },
  {
    id: 'g_8',
    category: 'Speaking Q3–4 & Q11',
    title: 'Khung công thức Speaking "ăn chắc" B1/B2',
    summary: 'Giữ mạch nói liên tục, không bị đứng hình khi bấm giờ.',
    points: [
      'Q3–4 (Mô tả tranh 30s): Bối cảnh (This photo shows...) → Trung tâm (is/are V-ing) → Vị trí đồ vật (on the left/right/in the background) → Cảm nhận (Overall, it looks...).',
      'Q11 (Ý kiến 60s): Nêu lập trường → Firstly + ví dụ → Secondly + kết quả → In conclusion (nhắc lại quan điểm).'
    ]
  },
  {
    id: 'g_9',
    category: 'Writing Q6–7',
    title: 'Mẫu Email công sở chuẩn ETS (10 phút)',
    summary: 'Đảm bảo đủ 4 phần: Chào – Mở mục đích – Trả lời từng yêu cầu – Kết.',
    points: [
      'Mở: Dear Mr./Ms. [Tên], / Thank you for your email regarding...',
      'Thân: Chia đoạn theo đúng 2–3 gạch đầu dòng yêu cầu của đề.',
      'Hỏi thông tin: Could you please let me know... / I would appreciate it if...',
      'Kết: Best regards, / Sincerely, + [Tên bạn]. Mục tiêu 80–130 từ.'
    ]
  },
  {
    id: 'g_10',
    category: 'Writing Q8',
    title: 'Dàn ý bài luận 300 từ (30 phút)',
    summary: 'Cấu trúc 4 đoạn rõ ràng giúp tối ưu điểm B2.',
    points: [
      'Đoạn 1 (Mở, 40–50 từ): Paraphrase đề + "In my opinion, I agree/disagree because..."',
      'Đoạn 2 (Thân 1, 100 từ): Firstly → Giải thích → For example (ví dụ cụ thể) → As a result.',
      'Đoạn 3 (Thân 2, 100 từ): Secondly → Giải thích → For instance → Therefore.',
      'Đoạn 4 (Kết, 40–50 từ): In conclusion, tóm tắt 2 lý do + khẳng định lại quan điểm.'
    ]
  }
];
