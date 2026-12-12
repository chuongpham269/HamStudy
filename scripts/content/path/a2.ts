import { q } from "../types";
import type { PathUnitContent } from "./types";

export const A2: PathUnitContent[] = [
  {
    order: 1,
    title: "Kể chuyện quá khứ",
    description: "Thì quá khứ đơn: động từ có quy tắc, bất quy tắc, was/were.",
    grammar: {
      md: `## Thì quá khứ đơn (Past simple)

Dùng cho việc **đã xảy ra và kết thúc** trong quá khứ: *yesterday, last week, in 2020, two days ago*.

**was / were**: I / he / she / it **was** · you / we / they **were**
- *The film **was** great. We **were** at home.*

**Động từ thường**
- Có quy tắc: thêm **-ed** — *play → played, live → lived, stop → stopped, study → studied*.
- Bất quy tắc phải học thuộc: *go → **went**, see → **saw**, eat → **ate**, buy → **bought**, have → **had**, take → **took**.*

**Phủ định / câu hỏi** dùng **did** + động từ nguyên mẫu:
- *I **didn't go** out. **Did** you **see** him? — Yes, I did.*

> Sau *did / didn't* luôn là động từ nguyên mẫu: *Did you **go**?* (không *Did you went?*).`,
      questions: [
        q("We ___ to Nha Trang last summer.", ["go", "goed", "went", "gone"], 2, "go → went (bất quy tắc)."),
        q("The weather ___ terrible yesterday.", ["is", "was", "were", "be"], 1, "The weather (số ít) → was."),
        q("I ___ breakfast this morning.", ["didn't have", "didn't had", "don't had", "not have"], 0, "didn't + nguyên mẫu."),
        q("___ you see the match on Sunday?", ["Do", "Were", "Did", "Was"], 2, "Câu hỏi quá khứ với động từ thường: Did."),
        q("She ___ English for two years when she was a child.", ["studyed", "studied", "studies", "study"], 1, "study → studied."),
      ],
    },
    vocab: [
      ["trip", "chuyến đi", "Our trip to Sapa was amazing."],
      ["travel", "đi du lịch", "They travelled by train."],
      ["visit", "thăm, tham quan", "We visited a museum."],
      ["beach", "bãi biển", "We swam at the beach."],
      ["hotel", "khách sạn", "The hotel was near the sea."],
      ["ticket", "vé", "I bought two tickets online."],
      ["luggage", "hành lý", "My luggage was very heavy."],
      ["arrive", "đến nơi", "We arrived at 10 p.m."],
      ["leave", "rời đi", "The bus left at 7 a.m."],
      ["souvenir", "quà lưu niệm", "I bought a souvenir for my mum."],
    ],
    vocabQuestions: [
      q("The opposite of \"arrive\" is ___.", ["leave", "visit", "stay", "travel"], 0, "arrive ↔ leave."),
      q("Bags and suitcases you take on a trip are your ___.", ["tickets", "luggage", "souvenirs", "hotels"], 1, "luggage = hành lý."),
      q("You need a ___ to get on the train.", ["souvenir", "beach", "ticket", "hotel"], 2, "Cần vé để lên tàu."),
      q("Chọn từ có nghĩa \"quà lưu niệm\".", ["present", "souvenir", "luggage", "postcard"], 1, "souvenir = quà lưu niệm."),
    ],
    listening: {
      title: "A weekend in Da Lat",
      lines: [
        "Tom: Hi, Vy! How was your weekend?",
        "Vy: It was great, thanks. I went to Da Lat with my sister.",
        "Tom: Lovely! How did you get there?",
        "Vy: We took the night bus. We left at ten and arrived at six in the morning.",
        "Tom: What did you do?",
        "Vy: On Saturday we visited the flower gardens and had lunch at the market. In the evening it was really cold!",
        "Tom: Did you go to the lake?",
        "Vy: Yes, we rode bikes around the lake on Sunday morning. But it rained in the afternoon, so we stayed in a café.",
        "Tom: Did you buy anything?",
        "Vy: Only some strawberry jam for my mum.",
      ],
      questions: [
        q("Who did Vy go to Da Lat with?", ["Tom", "Her mum", "Her sister", "Her friends"], 2, "\"I went to Da Lat with my sister.\""),
        q("When did they arrive?", ["At 10 p.m.", "At 6 a.m.", "At noon", "On Sunday"], 1, "\"arrived at six in the morning\""),
        q("Why did they stay in a café on Sunday afternoon?", ["It was cold.", "It rained.", "They were tired.", "The lake was closed."], 1, "\"it rained in the afternoon, so we stayed in a café\""),
        q("What did Vy buy?", ["Flowers", "A souvenir T-shirt", "Strawberry jam", "Coffee"], 2, "\"some strawberry jam for my mum\""),
      ],
    },
    reading: {
      title: "My first time on a plane",
      paragraphs: [
        "Last year I travelled by plane for the first time. I was twelve and I was very excited. My family flew from Hanoi to Phu Quoc for a holiday.",
        "We arrived at the airport two hours early. My father showed our tickets and we put our luggage on a belt. Then we waited near the gate. I looked at the big planes through the window.",
        "The flight took only two hours. I sat next to the window and saw the clouds below us. A flight attendant gave me a small cake and some orange juice.",
        "When we landed, the air was hot and the sea was very blue. It was the best holiday of my life, and now I want to fly again!",
      ],
      questions: [
        q("How old was the writer?", ["Ten", "Eleven", "Twelve", "Twenty"], 2, "\"I was twelve\""),
        q("Where did the family fly to?", ["Hanoi", "Phu Quoc", "Da Lat", "Hue"], 1, "\"from Hanoi to Phu Quoc\""),
        q("How long was the flight?", ["One hour", "Two hours", "Four hours", "Six hours"], 1, "\"The flight took only two hours.\""),
        q("What did the writer see from the window during the flight?", ["The sea", "Clouds", "Big planes", "Mountains"], 1, "\"saw the clouds below us\""),
      ],
    },
  },
  {
    order: 2,
    title: "So sánh",
    description: "So sánh hơn và so sánh nhất. Nghe: VOA Movie Night · Đọc: VOA.",
    grammar: { reuse: "So sánh hơn và so sánh nhất" },
    vocab: [
      ["cheap", "rẻ", "This phone is cheaper than that one."],
      ["comfortable", "thoải mái", "The new sofa is more comfortable."],
      ["exciting", "thú vị, hấp dẫn", "It was the most exciting film of the year."],
      ["boring", "nhàm chán", "The second film was more boring."],
      ["crowded", "đông đúc", "Saturday is the most crowded day."],
      ["quiet", "yên tĩnh", "The village is quieter than the city."],
      ["popular", "phổ biến, được ưa chuộng", "Football is the most popular sport here."],
      ["traditional", "truyền thống", "They wore traditional clothes."],
      ["celebrate", "kỷ niệm, ăn mừng", "We celebrate Tet in January or February."],
      ["fireworks", "pháo hoa", "There were fireworks at midnight."],
    ],
    vocabQuestions: [
      q("The opposite of \"boring\" is ___.", ["quiet", "exciting", "crowded", "cheap"], 1, "boring ↔ exciting."),
      q("There were too many people. It was very ___.", ["crowded", "quiet", "comfortable", "traditional"], 0, "crowded = đông đúc."),
      q("People often ___ New Year with fireworks.", ["visit", "celebrate", "travel", "arrive"], 1, "celebrate = ăn mừng."),
      q("Chọn từ có nghĩa \"thoải mái\".", ["comfortable", "popular", "expensive", "exciting"], 0, "comfortable = thoải mái."),
    ],
    listening: { voa: "lle2-19" },
    reading: { voa: "independence-day" },
  },
  {
    order: 3,
    title: "Kế hoạch tương lai",
    description: "will, be going to và hiện tại tiếp diễn cho tương lai. Nghe: VOA.",
    grammar: { reuse: "Cách nói về tương lai" },
    vocab: [
      ["plan", "kế hoạch; lên kế hoạch", "What are your plans for the weekend?"],
      ["future", "tương lai", "I want to be a doctor in the future."],
      ["job", "công việc", "She is looking for a new job."],
      ["career", "sự nghiệp", "He wants a career in music."],
      ["decide", "quyết định", "I can't decide what to study."],
      ["hope", "hy vọng", "I hope it will be sunny tomorrow."],
      ["probably", "có lẽ", "I'll probably stay at home."],
      ["appointment", "cuộc hẹn", "I have a dentist appointment on Monday."],
      ["graduate", "tốt nghiệp", "She will graduate next year."],
      ["interview", "phỏng vấn", "He has a job interview tomorrow."],
    ],
    vocabQuestions: [
      q("I'm meeting the doctor at 3 p.m. I have an ___.", ["interview", "appointment", "career", "plan"], 1, "appointment = cuộc hẹn."),
      q("After four years at university, you ___.", ["graduate", "decide", "hope", "interview"], 0, "graduate = tốt nghiệp."),
      q("\"I'll ___ be late.\" (có lẽ)", ["probably", "never", "always", "hope"], 0, "probably = có lẽ."),
      q("Chọn từ có nghĩa \"sự nghiệp\".", ["job", "career", "plan", "future"], 1, "career = sự nghiệp."),
    ],
    listening: { voa: "lle1-34" },
    reading: {
      title: "Plans after school",
      paragraphs: [
        "In June, Minh will finish high school. Many of his friends are going to study at university, but Minh has a different plan.",
        "\"I'm going to work for one year first,\" he says. \"My uncle has a small travel company in Hoi An. I'm starting there in July. I'll help tourists and practise my English every day.\"",
        "Minh's parents were worried at first. They wanted him to go to university right away. But now they think a year of work is a good idea. \"He will learn a lot about real life,\" says his mother.",
        "Next year, Minh hopes to study tourism in Da Nang. \"I'll probably be a better student after a year of work,\" he says. \"I'll know exactly what I want.\"",
      ],
      questions: [
        q("What is Minh going to do after high school?", ["Go to university", "Work for one year", "Travel abroad", "Study tourism in Hoi An"], 1, "\"I'm going to work for one year first.\""),
        q("When is he starting his job?", ["In June", "In July", "Next year", "In September"], 1, "\"I'm starting there in July.\""),
        q("How did his parents feel at first?", ["Happy", "Worried", "Angry", "Excited"], 1, "\"Minh's parents were worried at first.\""),
        q("What does Minh hope to study next year?", ["English", "Business", "Tourism", "Medicine"], 2, "\"Minh hopes to study tourism in Da Nang.\""),
      ],
    },
  },
  {
    order: 4,
    title: "Bao nhiêu là đủ?",
    description: "Từ chỉ số lượng: some, any, much, many, a lot of, a few, a little, too, enough.",
    grammar: { reuse: "Từ chỉ số lượng (some, any, much, many…)" },
    vocab: [
      ["healthy", "lành mạnh, tốt cho sức khỏe", "Fruit is a healthy snack."],
      ["sugar", "đường", "Don't put too much sugar in your tea."],
      ["salt", "muối", "Add a little salt."],
      ["snack", "đồ ăn vặt", "I had a snack after school."],
      ["diet", "chế độ ăn", "She has a healthy diet."],
      ["exercise", "tập thể dục", "You need more exercise."],
      ["enough", "đủ", "Do you get enough sleep?"],
      ["junk food", "đồ ăn nhanh, kém dinh dưỡng", "Junk food is bad for your health."],
      ["habit", "thói quen", "Eating late is a bad habit."],
      ["energy", "năng lượng", "Breakfast gives you energy."],
    ],
    vocabQuestions: [
      q("Chips, sweets and fizzy drinks are ___.", ["healthy food", "junk food", "vegetables", "a diet"], 1, "junk food = đồ ăn kém dinh dưỡng."),
      q("I'm tired. I don't have any ___ today.", ["energy", "diet", "salt", "habit"], 0, "energy = năng lượng."),
      q("Running every day is a good ___.", ["snack", "habit", "sugar", "salt"], 1, "habit = thói quen."),
      q("Chọn từ có nghĩa \"đủ\".", ["enough", "too", "much", "many"], 0, "enough = đủ."),
    ],
    listening: {
      title: "Talking to the doctor",
      lines: [
        "Doctor: So, Mr. Long, how much sleep do you get?",
        "Mr. Long: Not much. About five hours a night. I work late.",
        "Doctor: That isn't enough. You need about seven or eight hours. And how many cups of coffee do you drink?",
        "Mr. Long: Quite a lot. Maybe five a day, with a lot of sugar.",
        "Doctor: That's too much. Try to have only one or two, and use a little sugar. Do you do any exercise?",
        "Mr. Long: Not really. I don't have much free time.",
        "Doctor: Even a few minutes a day helps. Can you walk to work?",
        "Mr. Long: Yes, my office isn't far. It's about fifteen minutes on foot.",
        "Doctor: Perfect. Start with that, and come back in a month.",
      ],
      questions: [
        q("How many hours does Mr. Long sleep?", ["About five", "About seven", "About eight", "About fifteen"], 0, "\"About five hours a night.\""),
        q("How many cups of coffee does the doctor suggest?", ["None", "One or two", "Five", "As many as he likes"], 1, "\"Try to have only one or two.\""),
        q("Why doesn't Mr. Long exercise?", ["He is ill.", "He doesn't have much free time.", "He doesn't like sport.", "His office is far."], 1, "\"I don't have much free time.\""),
        q("What does the doctor ask him to do?", ["Stop drinking tea", "Walk to work", "Go to the gym", "Sleep at the office"], 1, "\"Can you walk to work?… Start with that.\""),
      ],
    },
    reading: {
      title: "Is your lunch box healthy?",
      paragraphs: [
        "Many students in big cities buy lunch near their school. It is quick, but a lot of this food has too much salt, sugar or oil.",
        "A school in Da Nang started a lunch box project. Every Friday, students bring food from home and talk about it in class. Teachers do not give marks; they just ask questions: Is there enough fruit? Are there any vegetables? How much rice is there?",
        "At first, a few students only had sweets and instant noodles. After two months, things changed. Most lunch boxes now have some vegetables and a little meat or fish, and many students bring a piece of fruit.",
        "\"I feel I have more energy in the afternoon,\" says Thao, a student in grade 8. \"And I spend less money!\"",
      ],
      questions: [
        q("What is the problem with a lot of food near schools?", ["It is expensive.", "It has too much salt, sugar or oil.", "It is slow.", "It is cold."], 1, "\"a lot of this food has too much salt, sugar or oil\""),
        q("What happens every Friday?", ["Teachers give marks.", "Students bring food from home.", "Students buy lunch outside.", "The school cooks lunch."], 1, "\"Every Friday, students bring food from home…\""),
        q("What did a few students have at first?", ["Fruit and fish", "Sweets and instant noodles", "Rice and vegetables", "Nothing"], 1, "\"a few students only had sweets and instant noodles\""),
        q("What does Thao say about the project?", ["She feels more tired.", "She has more energy and spends less money.", "She doesn't like vegetables.", "Lunch takes more time."], 1, "\"I have more energy… And I spend less money!\""),
      ],
    },
  },
  {
    order: 5,
    title: "Trải nghiệm của bạn",
    description: "Quá khứ đơn và hiện tại hoàn thành. Nghe: VOA A Good Habit.",
    grammar: { reuse: "Quá khứ đơn và hiện tại hoàn thành" },
    vocab: [
      ["ever", "đã từng (câu hỏi)", "Have you ever run a marathon?"],
      ["never", "chưa bao giờ", "I have never been to Japan."],
      ["already", "đã … rồi", "I've already finished my homework."],
      ["yet", "chưa (phủ định/câu hỏi)", "Have you eaten yet?"],
      ["just", "vừa mới", "She has just arrived."],
      ["marathon", "cuộc chạy marathon", "He ran a marathon in 4 hours."],
      ["train", "luyện tập", "She trains every morning."],
      ["achieve", "đạt được", "You can achieve your goal."],
      ["goal", "mục tiêu", "My goal is to speak English well."],
      ["experience", "trải nghiệm, kinh nghiệm", "It was a great experience."],
    ],
    vocabQuestions: [
      q("I have ___ eaten durian. I don't want to try it.", ["ever", "never", "yet", "already"], 1, "never = chưa bao giờ."),
      q("Have you finished your work ___?", ["already", "just", "yet", "ever"], 2, "yet ở cuối câu hỏi."),
      q("Athletes ___ hard before a race.", ["achieve", "train", "goal", "arrive"], 1, "train = luyện tập."),
      q("Chọn từ có nghĩa \"mục tiêu\".", ["goal", "habit", "experience", "marathon"], 0, "goal = mục tiêu."),
    ],
    listening: { voa: "lle1-51" },
    reading: {
      title: "Have you ever tried a new sport?",
      paragraphs: [
        "Last month our school newspaper asked students: \"Have you ever tried a new sport?\" Here are three answers.",
        "Hoang, 16: \"Yes! I started rock climbing in March. I've climbed at an indoor centre about ten times. At first my arms hurt a lot, but now I feel much stronger.\"",
        "Mai, 15: \"I've never tried a new sport, but I've watched a lot of badminton on TV. My brother has just bought two rackets, so maybe I'll try it this summer.\"",
        "Quan, 17: \"I joined a swimming club two years ago. I've already won two school competitions. Swimming has changed my life — I sleep better and I'm happier.\"",
      ],
      questions: [
        q("When did Hoang start rock climbing?", ["Two years ago", "In March", "This summer", "Last week"], 1, "\"I started rock climbing in March.\""),
        q("Why might Mai try badminton this summer?", ["She has watched it on TV.", "Her brother has just bought rackets.", "Her school has a club.", "Hoang asked her."], 1, "\"My brother has just bought two rackets…\""),
        q("How many competitions has Quan won?", ["None", "One", "Two", "Ten"], 2, "\"I've already won two school competitions.\""),
        q("Which student has never tried a new sport?", ["Hoang", "Mai", "Quan", "All of them"], 1, "Mai: \"I've never tried a new sport.\""),
      ],
    },
  },
  {
    order: 6,
    title: "Của ai? Hỏi và trả lời",
    description: "Who's hay whose, đại từ sở hữu và câu hỏi Wh-.",
    grammar: { reuse: "Who's hay whose?" },
    vocab: [
      ["belong to", "thuộc về", "This bag belongs to Nam."],
      ["borrow", "mượn", "Can I borrow your pen?"],
      ["lend", "cho mượn", "I can lend you my bike."],
      ["lost", "bị mất, thất lạc", "I lost my keys yesterday."],
      ["find", "tìm thấy", "Did you find your phone?"],
      ["wallet", "ví tiền", "There's money in the wallet."],
      ["owner", "chủ sở hữu", "Who is the owner of this car?"],
      ["return", "trả lại", "Please return the book on Friday."],
      ["pet", "thú cưng", "Do you have a pet?"],
      ["share", "chia sẻ, dùng chung", "My sister and I share a room."],
    ],
    vocabQuestions: [
      q("Can you ___ me your umbrella? I'll give it back tomorrow.", ["borrow", "lend", "return", "belong"], 1, "lend = cho mượn; borrow = mượn."),
      q("The person who has something is its ___.", ["pet", "owner", "wallet", "friend"], 1, "owner = chủ sở hữu."),
      q("I ___ my phone! I can't find it anywhere.", ["lost", "found", "shared", "returned"], 0, "lost = làm mất."),
      q("Chọn cụm có nghĩa \"thuộc về\".", ["belong to", "look for", "give back", "take off"], 0, "belong to = thuộc về."),
    ],
    listening: {
      title: "The lost and found box",
      lines: [
        "Teacher: OK, class, the lost and found box is full again. Whose is this blue water bottle?",
        "Student A: It's mine! Thank you, Ms. Lien.",
        "Teacher: And who's the owner of this black jacket?",
        "Student B: I think it's Duy's. He wore it on Monday.",
        "Teacher: Duy isn't here today. Can you give it to him tomorrow?",
        "Student B: Sure.",
        "Teacher: Now, there's a wallet with some money in it. Whose wallet is it?",
        "Student C: Is it brown? Oh no, that's mine! I lost it last week.",
        "Teacher: Please be more careful, Hieu. And this umbrella? No one? OK, it stays in the box.",
      ],
      questions: [
        q("Whose is the blue water bottle?", ["Duy's", "Student A's", "Ms. Lien's", "Hieu's"], 1, "Student A: \"It's mine!\""),
        q("Why can't Duy take his jacket today?", ["He lost it.", "He isn't at school today.", "It isn't his.", "He doesn't want it."], 1, "\"Duy isn't here today.\""),
        q("When did Hieu lose his wallet?", ["Yesterday", "On Monday", "Last week", "Today"], 2, "\"I lost it last week.\""),
        q("What happens to the umbrella?", ["Hieu takes it.", "The teacher keeps it at home.", "It stays in the box.", "Duy takes it."], 2, "\"it stays in the box\""),
      ],
    },
    reading: {
      title: "A library of things",
      paragraphs: [
        "Do you need a drill for one hour? A tent for one weekend? In some cities, you don't have to buy them. You can borrow them from a \"library of things\".",
        "A library of things works like a book library. Members pay a small fee, then they borrow tools, games, camping equipment or kitchen machines, and return them after a few days.",
        "The idea is simple: many things belong to people who use them only once or twice a year. If neighbours share them, everyone saves money and space, and there is less waste.",
        "A group of young people in Ho Chi Minh City opened a small library of things last year. \"Our most popular item is a sewing machine,\" says the owner, Phuong. \"Whose idea was it? My grandmother's! She always lent her tools to the neighbours.\"",
      ],
      questions: [
        q("What can you do at a library of things?", ["Buy new tools", "Borrow things you need", "Sell old books", "Fix your machines"], 1, "\"You can borrow them from a library of things.\""),
        q("Why is the idea useful?", ["Things are cheaper in shops.", "People use many things only once or twice a year.", "Libraries need more members.", "Tools are dangerous."], 1, "\"many things belong to people who use them only once or twice a year\""),
        q("What is the most popular item in Phuong's library?", ["A tent", "A drill", "A sewing machine", "A board game"], 2, "\"Our most popular item is a sewing machine.\""),
        q("Whose idea was the library?", ["Phuong's", "Phuong's grandmother's", "The neighbours'", "The city's"], 1, "\"Whose idea was it? My grandmother's!\""),
      ],
    },
    writing: "Mô tả một lễ hội ở Việt Nam",
    speaking: "Thú cưng và gia đình",
  },
];
