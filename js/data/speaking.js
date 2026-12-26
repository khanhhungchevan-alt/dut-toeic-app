export const SPEAKING_PROMPTS = [
  {
    id: 'sp_q1_1',
    part: 'q1_2',
    partLabel: 'Speaking Q1–2 • Đọc thành tiếng',
    title: 'Thông báo bảo trì tòa nhà',
    prepSec: 45,
    speakSec: 45,
    prompt: 'Đọc to đoạn thông báo sau với phát âm rõ ràng, ngắt nghỉ đúng cụm từ và ngữ điệu tự nhiên.',
    text: 'Attention all passengers and staff. The main escalator leading to the second-floor departure lounge will be closed for routine maintenance from nine A.M. until noon this Wednesday. During this time, please use the elevators located behind the information desk or the stairs next to Gate Four. We appreciate your patience and apologize for any temporary inconvenience.',
    templateB1: 'Mẹo B1: Đọc chậm vừa phải, ngắt ngắn ở dấu phẩy/chấm, phát âm rõ đuôi -s/-ed: "passengers", "closed", "elevators", "stairs".',
    templateB2: 'Mẹo B2: Nhấn trọng âm vào từ khóa (main escalator, routine maintenance, Wednesday, Gate Four), nối âm nhẹ và giữ hơi đều cuối câu.',
    sampleAnswer: 'Nghe mẫu phát âm bằng nút "Nghe mẫu" phía trên, chú ý ngắt cụm: "The main escalator / leading to the second-floor departure lounge / will be closed for routine maintenance / from nine A.M. until noon this Wednesday."'
  },
  {
    id: 'sp_q1_2',
    part: 'q1_2',
    partLabel: 'Speaking Q1–2 • Đọc thành tiếng',
    title: 'Quảng cáo hội thảo kỹ thuật',
    prepSec: 45,
    speakSec: 45,
    prompt: 'Đọc to đoạn quảng cáo ngắn sau, nhấn vào các thông tin số liệu và ngày giờ.',
    text: 'Are you looking to sharpen your presentation skills before graduation? Join our weekend workshop hosted by the Engineering Career Center on Saturday, October eighteenth. Participants will practice speaking in front of real recruiters, receive personalized feedback, and enjoy complimentary lunch. Register online before Friday to reserve your seat, as only fifty spots are available.',
    templateB1: 'Mẹo B1: Luyện trước các từ dài: "presentation", "graduation", "participants", "personalized", "complimentary".',
    templateB2: 'Mẹo B2: Lên giọng nhẹ ở cuối câu hỏi Yes/No ("before graduation?"), hạ giọng tự tin ở câu cuối.',
    sampleAnswer: 'Nhấn rõ: "weekend workshop", "Saturday, October eighteenth", "real recruiters", "personalized feedback", và "only fifty spots".'
  },
  {
    id: 'sp_q3_1',
    part: 'q3_4',
    partLabel: 'Speaking Q3–4 • Mô tả tranh',
    title: 'Nhóm nhân viên thảo luận tại văn phòng',
    illustration: 'sp_office_team',
    prepSec: 45,
    speakSec: 30,
    prompt: 'Mô tả bức tranh sau trong 30 giây (bối cảnh, số người, hành động, đồ vật xung quanh và cảm nhận chung).',
    templateB1: 'This picture shows [số người] at [địa điểm]. In the center, they are [V-ing]. On the table, there is/are [đồ vật]. In the background, I can see [chi tiết]. Overall, they look very focused and friendly.',
    templateB2: 'This photo was taken inside a bright office. Three colleagues are gathered around a wooden desk, discussing information on an open laptop. On the left, there is a large window, while a round clock hangs on the right wall. The atmosphere seems collaborative and productive.',
    sampleAnswer: 'This picture shows three office workers sitting around a desk next to a large window. In the center, one person is pointing at an open laptop while the other two are listening carefully. There is a white coffee mug on the right side of the table and a clock hanging on the wall behind them. Overall, they seem focused and appear to be working together on a project.'
  },
  {
    id: 'sp_q3_2',
    part: 'q3_4',
    partLabel: 'Speaking Q3–4 • Mô tả tranh',
    title: 'Sinh viên học bài tại quán cà phê',
    illustration: 'sp_cafe_laptop',
    prepSec: 45,
    speakSec: 30,
    prompt: 'Mô tả bức tranh sau trong 30 giây bằng thì hiện tại tiếp diễn (is/are + V-ing).',
    templateB1: 'This picture was taken in a cafe. There is a student sitting at a table. He/She is using a laptop and drinking coffee. Behind him/her, there is a menu board and a green plant. It looks quiet and comfortable.',
    templateB2: 'The scene captures a calm cafe interior where a young student is focused on a laptop at a wooden table. Next to the computer lies a closed notebook and a steaming cup of coffee. In the background, a dark menu board hangs on the left and a potted plant brightens the corner.',
    sampleAnswer: 'This picture shows a student sitting alone at a wooden table inside a cozy cafe. He is working on an open laptop, and there is a hot cup of coffee next to him and a green notebook on the right. On the wall behind him, I can see a cafe menu board, a hanging lamp, and a potted plant. Overall, it looks like a quiet place to study.'
  },
  {
    id: 'sp_q5_1',
    part: 'q5_7',
    partLabel: 'Speaking Q5–7 • Trả lời khảo sát',
    title: 'Khảo sát thói quen học tiếng Anh & công nghệ',
    prepSec: 3,
    speakSec: 30,
    prompt: 'Giả định bạn nhận được cuộc gọi khảo sát về cách sinh viên tự học tiếng Anh. Trả lời lần lượt 3 câu hỏi (Câu 5–6: 15s, Câu 7: 30s).',
    questions: [
      'Q5 (15s): How often do you use mobile apps to study English, and when do you usually use them?',
      'Q6 (15s): What feature do you like most in an English learning app?',
      'Q7 (30s): Do you prefer studying English alone online or in a small group at school? Why?'
    ],
    templateB1: 'Q5: I use mobile apps [every day / 4 times a week], usually [in the evening / on the bus].\nQ6: I like [flashcards / AI feedback] most because it is easy and useful.\nQ7: I prefer [studying alone / in a group]. First, ... Second, ... So I learn better this way.',
    templateB2: 'Q5: Personally, I study on mobile apps nearly every day, mostly for 20 minutes before bed.\nQ6: The feature I value most is instant error correction, since it saves time and keeps me motivated.\nQ7: Although group study builds speaking confidence, I prefer self-studying online because I can control my pace and focus directly on my weak skills like TOEIC Listening and Writing.',
    sampleAnswer: 'For Question 7: I prefer studying English alone online for two main reasons. First, it gives me flexible timing, which fits my busy engineering class schedule. Second, I can replay listening tracks and review vocabulary flashcards as many times as I need without slowing others down. Overall, online self-study helps me progress faster.'
  },
  {
    id: 'sp_q8_1',
    part: 'q8_10',
    partLabel: 'Speaking Q8–10 • Thông tin có sẵn',
    title: 'Lịch trình hội thảo kỹ thuật tại Đà Nẵng',
    prepSec: 45,
    speakSec: 30,
    prompt: 'Xem bảng thông tin hội thảo dưới đây và trả lời 3 câu hỏi qua điện thoại.',
    infoTitle: 'DANANG TECH CAREER FAIR — SATURDAY, NOV 14 (Building A)',
    infoTable: [
      ['08:30 – 09:30', 'Check-in & CV Drop-off', 'Main Lobby (Free tote bag)'],
      ['09:45 – 11:00', 'Keynote: AI in Engineering', 'Hall A1 (Dr. Minh Tran)'],
      ['11:15 – 12:00', 'Mock Interviews (IT & Elec.)', 'Room A202 — Note: Pre-registration required'],
      ['13:30 – 15:00', 'Company Booths & Q&A', 'Courtyard (18 companies)']
    ],
    questions: [
      'Q8 (15s): What time does the event start, and where should I check in?',
      'Q9 (15s): I heard the Mock Interviews session requires no registration. Is that right?',
      'Q10 (30s): Could you tell me all the morning sessions and their locations?'
    ],
    templateB1: 'Q8: The event starts at [time], and you should check in at [place].\nQ9: Actually, according to the schedule, pre-registration IS required for Mock Interviews.\nQ10: Sure! There are three morning sessions. First, ... from ... to ... Second, ... Finally, ...',
    templateB2: 'Q9 tip: Luôn mở đầu lịch sự khi đính chính thông tin sai: "I’m afraid there has been a misunderstanding. According to the schedule, ..."\nQ10 tip: Liệt kê theo thứ tự giờ, kèm tên buổi, giờ và địa điểm đầy đủ.',
    sampleAnswer: 'For Question 10: Certainly! There are three sessions in the morning. First, Check-in and CV Drop-off takes place from 8:30 to 9:30 in the Main Lobby. Next, the keynote talk on AI in Engineering runs from 9:45 to 11:00 in Hall A1 with Dr. Minh Tran. Finally, Mock Interviews for IT and Electrical students are held from 11:15 to 12:00 in Room A202, and pre-registration is required.'
  },
  {
    id: 'sp_q11_1',
    part: 'q11',
    partLabel: 'Speaking Q11 • Trình bày ý kiến',
    title: 'Học online so với học trực tiếp tại lớp',
    prepSec: 45,
    speakSec: 60,
    prompt: 'Do you agree or disagree with the following statement: "Online classes are more effective than traditional classroom learning for university students"? Give specific reasons and examples.',
    templateB1: 'I [agree / disagree] with this statement because of two main reasons.\nFirst, [lý do 1]. For example, [ví dụ ngắn].\nSecond, [lý do 2]. This helps students [kết quả].\nFor these reasons, I believe [nhắc lại quan điểm].',
    templateB2: 'In my opinion, [traditional learning / online learning] is more effective for university students. The main reason is that [lý do 1]. For instance, [ví dụ]. Moreover, [lý do 2], which directly improves [kết quả]. While the other option has some benefits, overall I strongly favor [quan điểm].',
    sampleAnswer: 'I disagree with the statement that online classes are more effective than traditional classrooms. First, in-person classes allow students to interact directly with professors and classmates. For example, when working on engineering labs or difficult math problems, getting immediate feedback makes a huge difference. Second, being on campus helps students stay focused without distractions from phones or social media at home. While online courses are convenient for review, I believe traditional classrooms still lead to deeper learning.'
  },
  {
    id: 'sp_q11_2',
    part: 'q11',
    partLabel: 'Speaking Q11 • Trình bày ý kiến',
    title: 'Bắt buộc chuẩn ngoại ngữ trước khi tốt nghiệp',
    prepSec: 45,
    speakSec: 60,
    prompt: 'Some universities require students to pass an international English exam before graduating. Do you think this is a good policy? Explain your opinion.',
    templateB1: 'I think this is a good policy for two reasons.\nFirst, English helps graduates find better jobs. Many companies require TOEIC scores.\nSecond, students can read technical documents and learn new skills online.\nTherefore, I support this graduation requirement.',
    templateB2: 'I strongly believe that requiring an English certificate before graduation brings long-term advantages. Firstly, it boosts graduates’ employability in international companies across Vietnam. Secondly, English proficiency opens access to updated engineering research and global courses. Although preparing for the exam takes effort, the career benefits clearly outweigh the challenge.',
    sampleAnswer: 'Yes, I believe this is a very good policy. First, English has become an essential requirement in today’s job market, especially for engineering graduates who want to work for international companies. Having a TOEIC certificate makes a résumé much more competitive. Second, strong reading and listening skills allow students to access the latest technical documentation and online courses easily. Although studying for the exam can be stressful in the final year, it truly prepares us for our future careers.'
  }
];
