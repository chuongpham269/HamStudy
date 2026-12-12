import { q } from "../types";
import type { PathUnitContent } from "./types";

export const C1: PathUnitContent[] = [
  {
    order: 1,
    title: "Đảo ngữ để nhấn mạnh",
    description: "Never have I…, Not only… but also, Hardly… when, Only then…, Little did they know…",
    grammar: {
      md: `## Đảo ngữ (Inversion)

Khi câu bắt đầu bằng **trạng từ / cụm từ phủ định hoặc hạn chế**, đảo **trợ động từ lên trước chủ ngữ** (như câu hỏi). Dùng trong văn trang trọng hoặc để nhấn mạnh.

- **Never / Rarely / Seldom**: ***Never have I seen** such a beautiful sunset.*
- **Not only … but (also)**: ***Not only did she win**, but she also broke the record.*
- **Hardly / Scarcely … when** · **No sooner … than** (vừa… thì): ***Hardly had we arrived when** it started to rain. **No sooner had** he sat down **than** the phone rang.*
- **Only + thời gian / cách thức**: ***Only then did I realise** my mistake. **Only by working** together **can we** solve this.*
- **Not until …**: ***Not until** the end **did** we **understand** the plot.*
- **Little**: ***Little did they know** what was coming.*
- **Under no circumstances / On no account**: ***Under no circumstances should** you open this door.*

> Động từ thường cần **do/does/did**: *Rarely **does he** complain* (không *Rarely he complains* hay *Rarely complains he*).`,
      questions: [
        q("Never ___ such a rude person.", ["I have met", "have I met", "I met", "met I"], 1, "Never đầu câu → đảo trợ động từ."),
        q("Not only ___ late, but he also forgot his notes.", ["he arrived", "arrived he", "did he arrive", "he did arrive"], 2, "Not only + did + S + V."),
        q("Hardly had the show started ___ the lights went out.", ["than", "when", "then", "that"], 1, "Hardly … when."),
        q("No sooner had I left the house ___ it began to pour.", ["when", "than", "that", "then"], 1, "No sooner … than."),
        q("Only after the meeting ___ the truth.", ["I learned", "learned I", "did I learn", "I did learn"], 2, "Only after… → đảo ngữ với did."),
        q("Under no circumstances ___ the patient be left alone.", ["should", "does", "is", "would"], 0, "Under no circumstances should…"),
      ],
    },
    vocab: [
      ["unprecedented", "chưa từng có", "The pandemic caused unprecedented disruption."],
      ["remarkable", "đáng chú ý, phi thường", "She made a remarkable recovery."],
      ["breakthrough", "bước đột phá", "Scientists have made a major breakthrough."],
      ["scarcely", "hầu như không", "I could scarcely believe my eyes."],
      ["acknowledge", "thừa nhận", "He acknowledged that he had made a mistake."],
      ["underestimate", "đánh giá thấp", "Never underestimate your opponent."],
      ["setback", "trở ngại, bước lùi", "The injury was a serious setback."],
      ["persevere", "kiên trì", "She persevered despite many failures."],
      ["acclaim", "sự hoan nghênh", "The film received critical acclaim."],
      ["milestone", "cột mốc", "Graduating was a milestone in my life."],
    ],
    vocabQuestions: [
      q("Something that has never happened before is ___.", ["remarkable", "unprecedented", "acknowledged", "scarce"], 1, "unprecedented = chưa từng có."),
      q("To continue trying despite difficulties is to ___.", ["underestimate", "persevere", "acknowledge", "acclaim"], 1, "persevere = kiên trì."),
      q("A problem that delays your progress is a ___.", ["milestone", "breakthrough", "setback", "acclaim"], 2, "setback = trở ngại."),
      q("Chọn từ có nghĩa \"bước đột phá\".", ["breakthrough", "breakdown", "outbreak", "setback"], 0, "breakthrough = đột phá."),
    ],
    listening: {
      title: "The marathon that almost didn't happen",
      lines: [
        "Interviewer: You finished your first ultramarathon last month — a hundred kilometres through the mountains. How did it feel?",
        "Runner: Honestly, never have I felt so exhausted and so proud at the same time.",
        "Interviewer: I understand there was a setback during training.",
        "Runner: Yes. Only three months before the race did I find out I had a stress fracture in my foot. Not only did I have to stop running, but the doctor also told me I might not be ready in time.",
        "Interviewer: What did you do?",
        "Runner: I swam and cycled every day to keep my fitness. Little did I know that it would actually make me stronger.",
        "Interviewer: And the race itself?",
        "Runner: Hardly had we started when it began to rain heavily. At kilometre sixty I almost gave up. Only by focusing on one checkpoint at a time did I manage to keep going.",
        "Interviewer: Any advice for other runners?",
        "Runner: Under no circumstances should you ignore pain. And never underestimate how much your mind matters.",
      ],
      questions: [
        q("When did the runner discover the injury?", ["During the race", "Three months before the race", "A year before", "After the race"], 1, "\"Only three months before the race did I find out…\""),
        q("How did the runner keep fit while injured?", ["By running slowly", "By swimming and cycling", "By resting completely", "By lifting weights"], 1, "\"I swam and cycled every day\""),
        q("What happened at the start of the race?", ["The runner fell.", "It began to rain heavily.", "The route was changed.", "The runner got lost."], 1, "\"Hardly had we started when it began to rain heavily.\""),
        q("How did the runner manage to keep going?", ["By listening to music", "By focusing on one checkpoint at a time", "By running with friends", "By taking painkillers"], 1, "\"Only by focusing on one checkpoint at a time…\""),
        q("What is the runner's advice?", ["Always run through pain", "Never ignore pain, and don't underestimate the mind", "Train only by swimming", "Avoid mountain races"], 1, "\"Under no circumstances should you ignore pain… never underestimate how much your mind matters.\""),
      ],
    },
    reading: {
      title: "The accidental discovery of penicillin",
      paragraphs: [
        "In September 1928, the Scottish scientist Alexander Fleming returned to his London laboratory after a summer holiday. Little did he know that a careless mistake was about to change the history of medicine.",
        "Before leaving, Fleming had stacked several dishes of bacteria on a bench instead of cleaning them. On his return, he noticed that one dish had been contaminated by a mould. Remarkably, the bacteria surrounding the mould had been destroyed. Not only had the mould stopped the bacteria from growing, but it seemed to kill them.",
        "Fleming named the substance penicillin and published his findings in 1929. Yet the discovery attracted scarcely any attention. Producing penicillin in useful quantities proved extremely difficult, and Fleming himself eventually moved on to other research.",
        "Only in the early 1940s, when a team at Oxford led by Howard Florey and Ernst Chain found a way to purify and mass-produce the drug, did penicillin become the breakthrough it is now acknowledged to be. In 1945 the three men shared the Nobel Prize, and antibiotics went on to save tens of millions of lives.",
      ],
      questions: [
        q("Why was the dish contaminated?", ["Fleming did it deliberately.", "He had left dishes uncleaned before his holiday.", "A colleague made a mistake.", "The laboratory was flooded."], 1, "\"Fleming had stacked several dishes… instead of cleaning them.\""),
        q("What did Fleming notice about the mould?", ["It made the bacteria grow faster.", "The bacteria around it had been destroyed.", "It changed colour.", "It was harmless."], 1, "\"the bacteria surrounding the mould had been destroyed\""),
        q("How did the scientific world react in 1929?", ["With great excitement", "It paid scarcely any attention.", "It rejected the findings as false.", "It immediately produced the drug."], 1, "\"the discovery attracted scarcely any attention\""),
        q("What did Florey and Chain achieve?", ["They discovered penicillin.", "They found a way to purify and mass-produce it.", "They proved Fleming wrong.", "They invented vaccines."], 1, "\"found a way to purify and mass-produce the drug\""),
        q("The word \"acknowledged\" in the last paragraph is closest in meaning to ___.", ["doubted", "recognised", "forgotten", "invented"], 1, "acknowledged = được công nhận."),
      ],
    },
  },
  {
    order: 2,
    title: "Câu chẻ: nhấn mạnh thông tin",
    description: "It is/was … that…, What … is/was…, All I want is…, The reason why…",
    grammar: {
      md: `## Câu chẻ (Cleft sentences)

Tách câu thành hai phần để **làm nổi bật** một thông tin.

**It + be + phần nhấn mạnh + that/who …**
- Gốc: *Minh broke the window yesterday.*
- ***It was Minh who** broke the window.* (nhấn mạnh người)
- ***It was yesterday that** Minh broke the window.* (nhấn mạnh thời gian)

**What-cleft: What + mệnh đề + be + phần nhấn mạnh**
- ***What I need is** a long holiday.*
- ***What surprised me was** how calm she stayed.*
- Nhấn mạnh hành động: ***What he did was** (to) call the police.*

**Các dạng khác**
- ***All I want is** some peace and quiet.* (Tất cả những gì tôi muốn là…)
- ***The thing that** annoys me **is** the noise.*
- ***The reason (why)** I left **was that** I felt undervalued.*
- ***The place where** we met **was** a small café.*

> Động từ *be* trong what-cleft thường chia số ít: *What we need **is** more teachers.*`,
      questions: [
        q("___ was my grandmother who taught me to cook.", ["What", "It", "That", "This"], 1, "It + be + người + who…"),
        q("What I really need ___ a good night's sleep.", ["are", "is", "be", "being"], 1, "What-cleft: be chia số ít."),
        q("It was in 2015 ___ they first met.", ["when it", "which", "that", "what"], 2, "It was + thời gian + that…"),
        q("What she did ___ resign immediately.", ["was", "did", "is to", "that"], 0, "What + S + did + was (to) V."),
        q("\"I only want you to listen.\" → All I want ___ for you to listen.", ["are", "is", "that", "it is"], 1, "All I want is…"),
        q("The reason I'm late ___ the train was cancelled.", ["is because of", "is that", "because", "is why"], 1, "The reason … is that…"),
      ],
    },
    vocab: [
      ["emphasise", "nhấn mạnh", "She emphasised the need for safety."],
      ["clarify", "làm rõ", "Could you clarify what you mean?"],
      ["misconception", "quan niệm sai lầm", "It's a common misconception that bats are blind."],
      ["fundamental", "cơ bản, nền tảng", "There's a fundamental difference between them."],
      ["perceive", "nhận thức, cảm nhận", "How do others perceive you?"],
      ["genuine", "thật lòng, chính hiệu", "She showed genuine interest."],
      ["frustrating", "gây bực bội", "It's frustrating when the internet is slow."],
      ["appreciate", "trân trọng, cảm kích", "I really appreciate your help."],
      ["undervalued", "bị đánh giá thấp", "Teachers often feel undervalued."],
      ["crucial", "cực kỳ quan trọng", "Sleep is crucial for learning."],
    ],
    vocabQuestions: [
      q("A belief that is wrong but widely held is a ___.", ["misconception", "perception", "clarification", "fundamental"], 0, "misconception = quan niệm sai."),
      q("Could you ___ that point? I didn't quite understand.", ["emphasise", "clarify", "perceive", "appreciate"], 1, "clarify = làm rõ."),
      q("If people don't recognise your value at work, you feel ___.", ["genuine", "crucial", "undervalued", "appreciated"], 2, "undervalued = bị đánh giá thấp."),
      q("Chọn từ có nghĩa \"cực kỳ quan trọng\".", ["crucial", "cruel", "casual", "critical of"], 0, "crucial = cực kỳ quan trọng."),
    ],
    listening: {
      title: "Why I left the corporate world",
      lines: [
        "Host: Your talk is called \"Why I left the corporate world\". So, what made you leave?",
        "Speaker: People assume it was the long hours. Actually, it wasn't the hours that bothered me. What I found frustrating was that nobody asked for my ideas.",
        "Host: You felt undervalued?",
        "Speaker: Exactly. The reason I stayed for six years was that the salary was good. But what I wanted was to feel that my work mattered.",
        "Host: And now you run a small social enterprise.",
        "Speaker: Yes, we train young people from rural areas in digital skills. It was my first trainee, a girl from Ha Giang, who convinced me I'd made the right choice.",
        "Host: How?",
        "Speaker: What she did was build a website for her family's tea farm. Within a year their sales had doubled. All I'd done was give her a laptop and a few lessons.",
        "Host: That's inspiring. Any regrets?",
        "Speaker: The only thing I regret is not leaving sooner.",
      ],
      questions: [
        q("According to the speaker, what was the real reason she was unhappy?", ["The long hours", "Nobody asked for her ideas", "The low salary", "Her boss"], 1, "\"What I found frustrating was that nobody asked for my ideas.\""),
        q("Why did she stay for six years?", ["She liked her colleagues.", "The salary was good.", "She had no other options.", "She was promoted often."], 1, "\"The reason I stayed for six years was that the salary was good.\""),
        q("What does her social enterprise do?", ["Sells tea", "Trains young rural people in digital skills", "Builds schools", "Gives loans to farmers"], 1, "\"we train young people from rural areas in digital skills\""),
        q("What did her first trainee do?", ["Opened a café", "Built a website for her family's tea farm", "Became a teacher", "Moved to the city"], 1, "\"What she did was build a website for her family's tea farm.\""),
        q("What is her only regret?", ["Leaving her job", "Not leaving sooner", "Choosing Ha Giang", "Not earning more"], 1, "\"The only thing I regret is not leaving sooner.\""),
      ],
    },
    reading: {
      title: "Ten thousand hours? Not quite",
      paragraphs: [
        "It was a 2008 bestseller that made the \"10,000-hour rule\" famous: the idea that roughly ten thousand hours of practice will make anyone an expert. The rule spread quickly, appearing in business seminars and parenting blogs alike. What few readers realised, however, was that the research behind it said something rather different.",
        "The original study, by psychologist Anders Ericsson, looked at violinists at a music academy in Berlin. What distinguished the best players was not simply the number of hours they had practised, but the kind of practice. Ericsson called it \"deliberate practice\": focused work on specific weaknesses, usually with feedback from a teacher.",
        "Ericsson himself later complained that the rule was a misconception. Ten thousand was merely an average for one group at one age; some experts needed far fewer hours, others far more. More importantly, it is quality rather than quantity that matters. Playing the same pieces you already know, however many times, will not make you significantly better.",
        "The lesson for language learners is clear. What counts is not how long you spend with a textbook open, but whether you are regularly pushing beyond what you can comfortably do and getting genuine feedback on your mistakes.",
      ],
      questions: [
        q("What made the 10,000-hour rule famous?", ["Ericsson's original study", "A 2008 bestseller", "A business seminar", "A parenting blog"], 1, "\"It was a 2008 bestseller that made the 10,000-hour rule famous.\""),
        q("According to Ericsson's study, what distinguished the best violinists?", ["The number of hours", "The kind of practice", "Natural talent", "Their age"], 1, "\"not simply the number of hours… but the kind of practice\""),
        q("What is \"deliberate practice\"?", ["Playing pieces you already know", "Focused work on specific weaknesses with feedback", "Practising for many hours a day", "Practising in groups"], 1, "\"focused work on specific weaknesses, usually with feedback\""),
        q("Why did Ericsson call the rule a misconception?", ["10,000 was only an average, and quality matters more.", "Experts need more than 10,000 hours.", "His study was about athletes.", "Practice does not help."], 0, "Đoạn 3: 10.000 chỉ là trung bình; chất lượng quan trọng hơn số lượng."),
        q("What advice does the writer give language learners?", ["Spend more hours with textbooks", "Push beyond your comfort zone and get feedback", "Study for exactly 10,000 hours", "Avoid making mistakes"], 1, "Đoạn cuối."),
      ],
    },
  },
  {
    order: 3,
    title: "Suy đoán và phỏng đoán",
    description: "must / can't / might + have V3; be bound to, be likely to; suy luận từ bằng chứng.",
    grammar: {
      md: `## Động từ khuyết thiếu để suy đoán

**Về hiện tại**
- **must** (chắc chắn đúng): *She's not answering. She **must be** asleep.*
- **can't** (chắc chắn sai): *That **can't be** Tom — he's in Japan.*
- **may / might / could** (có thể): *He **might be** stuck in traffic.*

**Về quá khứ: modal + have + V3**
- *The ground is wet. It **must have rained** last night.*
- *She **can't have seen** me, or she would have said hello.*
- *They **might have taken** the wrong road.*
- **should have / shouldn't have** — trách / tiếc: *You **should have told** me!*
- **needn't have** — đã làm nhưng không cần: *You **needn't have brought** food; we had plenty.*

**Các cấu trúc khác**
- **be bound to** (chắc chắn sẽ): *It's **bound to** rain — it always does on holidays.*
- **be (un)likely to**: *Prices **are likely to** rise.*
- **There's every chance that…** / **In all likelihood, …**

> *mustn't* nghĩa là **cấm**, không dùng để suy đoán phủ định → dùng *can't*.`,
      questions: [
        q("The lights are off. They ___ gone out.", ["must have", "can't have", "should have", "needn't have"], 0, "Suy đoán chắc chắn về quá khứ."),
        q("He ___ stolen the money — he was with me all evening.", ["must have", "can't have", "might have", "should have"], 1, "Chắc chắn không xảy ra."),
        q("I'm not sure where Lan is. She ___ at the library.", ["must be", "can't be", "might be", "mustn't be"], 2, "Không chắc chắn → might."),
        q("You ___ booked a taxi — I could have driven you.", ["mustn't have", "needn't have", "can't have", "shouldn't"], 1, "Đã làm nhưng không cần thiết."),
        q("With all that traffic, they're ___ to be late.", ["bound", "must", "likely be", "sure being"], 0, "be bound to = chắc chắn sẽ."),
        q("That ___ be true! It's impossible.", ["mustn't", "can't", "needn't", "shouldn't"], 1, "Suy đoán phủ định dùng can't, không dùng mustn't."),
      ],
    },
    vocab: [
      ["evidence", "chứng cứ", "The police found new evidence."],
      ["suspect", "nghi phạm; nghi ngờ", "The suspect was arrested."],
      ["deduce", "suy luận", "From the footprints, she deduced he was tall."],
      ["plausible", "hợp lý, có vẻ đúng", "That's a plausible explanation."],
      ["mysterious", "bí ẩn", "He disappeared in mysterious circumstances."],
      ["conclude", "kết luận", "The report concluded that the fire was an accident."],
      ["speculate", "suy đoán", "It's too early to speculate about the cause."],
      ["witness", "nhân chứng", "A witness saw the car leave."],
      ["vanish", "biến mất", "The ship vanished without a trace."],
      ["artefact", "hiện vật", "Ancient artefacts were found at the site."],
    ],
    vocabQuestions: [
      q("A person who saw a crime or accident is a ___.", ["suspect", "witness", "detective", "victim"], 1, "witness = nhân chứng."),
      q("An explanation that seems reasonable is ___.", ["mysterious", "plausible", "vanished", "speculative"], 1, "plausible = hợp lý."),
      q("To disappear suddenly is to ___.", ["deduce", "vanish", "conclude", "witness"], 1, "vanish = biến mất."),
      q("Chọn từ có nghĩa \"hiện vật\".", ["artefact", "artist", "article", "artificial"], 0, "artefact = hiện vật."),
    ],
    listening: {
      title: "The missing painting",
      lines: [
        "Detective: So the painting was here at closing time, at six o'clock, and gone by eight the next morning?",
        "Manager: That's right. The alarm didn't go off.",
        "Detective: Then the thief must have known the code. Or the alarm can't have been switched on.",
        "Manager: I switched it on myself. I'm certain.",
        "Detective: Who else knows the code?",
        "Manager: Only three people: me, the head of security, and the cleaner, Mr. Son.",
        "Detective: Look at this window. There are scratches, but they're on the inside. Someone may have tried to make it look like a break-in.",
        "Manager: You mean it might have been one of us?",
        "Detective: It's likely, yes. Mr. Son was on holiday this week, so he can't have done it — unless he came back early.",
        "Manager: Then it must have been… oh no.",
      ],
      questions: [
        q("When did the painting disappear?", ["Before six o'clock", "Between six in the evening and eight in the morning", "During the day", "Last week"], 1, "\"here at closing time, at six o'clock, and gone by eight the next morning\""),
        q("Why does the detective think the thief knew the code?", ["The alarm didn't go off.", "A witness saw it.", "The door was open.", "The manager told him."], 0, "\"The alarm didn't go off… the thief must have known the code.\""),
        q("What is unusual about the scratches on the window?", ["They are very old.", "They are on the inside.", "There are none.", "They are on the roof."], 1, "\"they're on the inside\""),
        q("Why can't Mr. Son have done it (probably)?", ["He doesn't know the code.", "He was on holiday.", "He was with the detective.", "He is too old."], 1, "\"Mr. Son was on holiday this week, so he can't have done it\""),
        q("Who does the manager realise is the likely thief at the end?", ["Mr. Son", "The head of security", "A visitor", "The detective"], 1, "Chỉ còn trưởng bộ phận an ninh biết mã."),
      ],
    },
    reading: {
      title: "What happened to the people of Easter Island?",
      paragraphs: [
        "When Dutch sailors reached Easter Island in 1722, they found a small population living among nearly a thousand giant stone statues. How could such a society have moved statues weighing up to eighty tonnes, and why did its population seem so small? For centuries, visitors could only speculate.",
        "For many years the most popular theory was one of self-destruction. The islanders, it was argued, must have cut down all the trees to transport statues, causing soil erosion, famine and war. The story became a famous warning about environmental collapse.",
        "Recent research, however, suggests a more complicated picture. Rats that arrived with the first settlers may have eaten the seeds of the palm trees, preventing new forests from growing. Studies of ancient tools and food remains indicate that the population was probably never as large as once believed, and that islanders adapted cleverly to poor soil. Experiments have even shown that the statues could have been \"walked\" upright using ropes, without needing large amounts of wood.",
        "What is beyond doubt is that the real catastrophe came after European contact. Diseases and the slave raids of the 1860s reduced the population to barely a hundred people. The islanders, in other words, cannot have been solely responsible for their own decline.",
      ],
      questions: [
        q("What did the Dutch sailors find in 1722?", ["A large city", "A small population and many giant statues", "An empty island", "Thick forests"], 1, "\"a small population living among nearly a thousand giant stone statues\""),
        q("What did the old \"self-destruction\" theory claim?", ["Rats destroyed the island.", "Islanders cut down all the trees, causing collapse.", "Europeans destroyed the statues.", "The island was always empty."], 1, "Đoạn 2."),
        q("According to recent research, what may have stopped forests regrowing?", ["Volcanoes", "Rats eating palm seeds", "Cold weather", "Statues"], 1, "\"Rats… may have eaten the seeds of the palm trees\""),
        q("What have experiments shown about the statues?", ["They were carried by boats.", "They could have been \"walked\" upright using ropes.", "They were built in place.", "They needed huge amounts of wood."], 1, "\"the statues could have been walked upright using ropes\""),
        q("What does the writer conclude?", ["The islanders alone caused their decline.", "The islanders cannot have been solely responsible for their decline.", "The mystery will never be solved.", "The Dutch built the statues."], 1, "\"cannot have been solely responsible for their own decline\""),
      ],
    },
  },
  {
    order: 4,
    title: "Mệnh đề phân từ",
    description: "Rút gọn mệnh đề bằng V-ing, V3 và having V3; tránh lỗi phân từ treo.",
    grammar: {
      md: `## Mệnh đề phân từ (Participle clauses)

Giúp câu **ngắn gọn, trang trọng** hơn, thay cho mệnh đề có *when, because, after, which/who…*

**V-ing (chủ động, cùng lúc hoặc nguyên nhân)**
- *Walking home, I saw an accident.* (= While I was walking home…)
- *Feeling tired, she went to bed early.* (= Because she felt tired…)

**Having + V3 (chủ động, xảy ra trước)**
- ***Having finished** the report, he went home.* (= After he had finished…)

**V3 (bị động)**
- ***Built** in 1902, the bridge is still in use.* (= The bridge, which was built in 1902,…)
- ***Asked** about the delay, the minister refused to comment.*

**Rút gọn mệnh đề quan hệ**
- *The woman **sitting** next to me was a doctor.* (= who was sitting)
- *Most of the goods **made** in this factory are exported.* (= which are made)

> **Lỗi phân từ treo**: chủ ngữ của mệnh đề chính phải là người/vật thực hiện hành động phân từ.
> ~~Walking into the room, the lights went off.~~ → *Walking into the room, **I** noticed the lights go off.*`,
      questions: [
        q("___ the door, she found a letter on the floor.", ["Opened", "Opening", "Having opened to", "To open"], 1, "Chủ động, cùng lúc → V-ing."),
        q("___ in 1890, the hotel is the oldest in the city.", ["Building", "Having built", "Built", "Build"], 2, "Bị động → V3."),
        q("___ all his money, he had to borrow from friends.", ["Spending", "Having spent", "Spent", "Being spent"], 1, "Xảy ra trước → Having V3."),
        q("The man ___ to the manager is my uncle.", ["talks", "talking", "talked", "is talking"], 1, "Rút gọn mệnh đề quan hệ chủ động."),
        q("Which sentence is correct?", ["Driving to work, a deer ran across the road.", "Driving to work, I saw a deer run across the road.", "Driven to work, I saw a deer.", "Having drove to work, a deer appeared."], 1, "Tránh phân từ treo: chủ ngữ phải là người lái xe."),
        q("Products ___ online are often cheaper.", ["selling", "sold", "having sold", "sell"], 1, "Rút gọn mệnh đề quan hệ bị động."),
      ],
    },
    vocab: [
      ["migrate", "di cư", "Many birds migrate south in winter."],
      ["habitat", "môi trường sống", "Forests are the habitat of many species."],
      ["endangered", "có nguy cơ tuyệt chủng", "The saola is an endangered animal."],
      ["species", "loài", "Thousands of species live in the reef."],
      ["conservation", "sự bảo tồn", "Conservation projects protect wildlife."],
      ["decline", "suy giảm", "The number of tigers has declined."],
      ["threat", "mối đe dọa", "Plastic is a threat to sea life."],
      ["poaching", "săn trộm", "Poaching has reduced elephant numbers."],
      ["ecosystem", "hệ sinh thái", "Mangroves protect the coastal ecosystem."],
      ["thrive", "phát triển mạnh", "These plants thrive in wet soil."],
    ],
    vocabQuestions: [
      q("The natural home of an animal or plant is its ___.", ["species", "habitat", "ecosystem", "threat"], 1, "habitat = môi trường sống."),
      q("Animals at risk of disappearing completely are ___.", ["endangered", "migrating", "thriving", "poached"], 0, "endangered = có nguy cơ tuyệt chủng."),
      q("Illegal hunting of protected animals is called ___.", ["conservation", "poaching", "migration", "decline"], 1, "poaching = săn trộm."),
      q("Chọn từ có nghĩa \"phát triển mạnh\".", ["thrive", "decline", "threaten", "migrate"], 0, "thrive = phát triển mạnh."),
    ],
    listening: {
      title: "Saving the mangroves",
      lines: [
        "Presenter: We're in Ca Mau, at the southern tip of Vietnam, with Dr. Hien, a conservation scientist. Dr. Hien, what's happening here?",
        "Dr. Hien: Having lost nearly half of its mangrove forests in the last fifty years, this coast is now very exposed. Cut down for shrimp farms, the trees no longer protect the land from storms and erosion.",
        "Presenter: And your project?",
        "Dr. Hien: Working with local farmers, we're replanting mangroves around their shrimp ponds. Shrimp raised among mangroves actually need fewer chemicals, so farmers can sell them at a higher price.",
        "Presenter: So the farmers benefit too.",
        "Dr. Hien: Exactly. Seeing the results on their neighbours' farms, more families have joined every year. The forest planted in 2015 is already home to several bird species that had disappeared from the area.",
        "Presenter: What's the biggest threat now?",
        "Dr. Hien: Rising sea levels. Compared with the speed of climate change, our progress is still slow.",
      ],
      questions: [
        q("How much of the mangrove forest has been lost in fifty years?", ["About a quarter", "Nearly half", "Almost all", "Very little"], 1, "\"lost nearly half of its mangrove forests\""),
        q("Why were the mangroves cut down?", ["For timber", "For shrimp farms", "For roads", "For tourism"], 1, "\"Cut down for shrimp farms\""),
        q("Why can farmers sell mangrove shrimp at a higher price?", ["They are bigger.", "They need fewer chemicals.", "They are exported.", "They grow faster."], 1, "\"need fewer chemicals, so farmers can sell them at a higher price\""),
        q("Why have more families joined the project?", ["The government pays them.", "They saw results on their neighbours' farms.", "They were forced to.", "Tourists asked them."], 1, "\"Seeing the results on their neighbours' farms…\""),
        q("What does Dr. Hien see as the biggest threat now?", ["Poaching", "Rising sea levels", "Lack of money", "Too many birds"], 1, "\"Rising sea levels.\""),
      ],
    },
    reading: {
      title: "The return of the wolves",
      paragraphs: [
        "Hunted to extinction in the area by the 1920s, grey wolves were absent from Yellowstone National Park for seventy years. In 1995, having debated the idea for two decades, American authorities released fourteen wolves brought from Canada. What followed has become one of the best-known examples of how a single species can reshape an entire ecosystem.",
        "Without predators, elk had multiplied, grazing heavily along rivers. Young trees such as willow and aspen rarely survived long enough to grow. Once the wolves returned, the elk not only declined in number but also changed their behaviour, avoiding open valleys where they could easily be hunted.",
        "Freed from constant grazing, trees began to recover along riverbanks. Their roots stabilised the soil, and beavers, depending on willow for food and building material, returned in larger numbers. The dams built by beavers created ponds, providing habitats for fish, frogs and birds.",
        "Some scientists warn that the story has been simplified. Other factors, including drought and the activities of bears and human hunters, also influenced elk numbers. Nevertheless, the Yellowstone experiment showed that protecting top predators can help ecosystems thrive in ways no one fully predicted.",
      ],
      questions: [
        q("How long were wolves absent from Yellowstone?", ["Twenty years", "Fifty years", "Seventy years", "A century"], 2, "\"absent from Yellowstone National Park for seventy years\""),
        q("What happened to young trees before the wolves returned?", ["They grew very fast.", "They rarely survived because of elk grazing.", "They were cut down by people.", "They were eaten by beavers."], 1, "\"Young trees… rarely survived long enough to grow.\""),
        q("Besides declining in number, how did elk change?", ["They became more aggressive.", "They avoided open valleys.", "They moved to Canada.", "They ate only grass."], 1, "\"avoiding open valleys where they could easily be hunted\""),
        q("Why did beavers return in larger numbers?", ["They were released by authorities.", "Willow trees, which they depend on, recovered.", "Wolves protected them.", "The rivers became deeper."], 1, "\"beavers, depending on willow for food and building material, returned\""),
        q("What warning do some scientists give?", ["Wolves are dangerous to visitors.", "The story has been simplified; other factors mattered too.", "The experiment failed.", "Elk will disappear completely."], 1, "Đoạn cuối."),
      ],
    },
  },
  {
    order: 5,
    title: "Văn phong học thuật",
    description: "Danh từ hóa, câu bị động khách quan, cụm danh từ dài và từ vựng trang trọng.",
    grammar: {
      md: `## Văn phong học thuật (Academic style)

**1. Danh từ hóa (Nominalisation)** — biến động từ/tính từ thành danh từ để câu khách quan, súc tích:
- *Prices **increased** rapidly, which **worried** consumers.* → *The rapid **increase** in prices caused **concern** among consumers.*
- *If we **reduce** waste…* → *A **reduction** in waste…*

**2. Bị động và chủ ngữ giả để khách quan hóa**
- *We found that…* → ***It was found that…***
- *People believe that…* → ***It is widely believed that…*** / *Coffee **is believed to have originated** in Ethiopia.*

**3. Cụm danh từ mở rộng**
- *a **significant long-term** reduction **in carbon emissions from private vehicles***

**4. Từ trang trọng thay cho cụm động từ thân mật**
- find out → **discover** · look into → **investigate** · go up → **rise / increase** · get rid of → **eliminate** · put off → **postpone**

**5. Tránh** rút gọn (*don't → do not*), ngôi thứ nhất quá nhiều, và từ cảm tính (*really, a lot of, huge*).`,
      questions: [
        q("Choose the most academic version: \"The number of tourists went up a lot.\"", ["The number of tourists went up a lot.", "There was a significant increase in the number of tourists.", "Loads more tourists came.", "Tourists really increased."], 1, "Danh từ hóa + từ trang trọng."),
        q("\"People think that the drug is safe.\" → It ___ that the drug is safe.", ["thinks", "is thought", "was thinking", "has thought"], 1, "It is thought that…"),
        q("The noun form of \"analyse\" is ___.", ["analytic", "analysis", "analysing", "analyst"], 1, "analyse → analysis."),
        q("Which is the formal equivalent of \"look into\"?", ["investigate", "discover", "postpone", "eliminate"], 0, "look into = investigate."),
        q("The painting ___ to have been created in the 15th century.", ["believes", "is believed", "has believed", "believing"], 1, "S + is believed + to have V3."),
        q("\"Because the economy grew, unemployment fell.\" → The ___ of the economy led to a fall in unemployment.", ["grow", "growing", "growth", "grown"], 2, "Danh từ hóa: grow → growth."),
      ],
    },
    vocab: [
      ["hypothesis", "giả thuyết", "The data support the hypothesis."],
      ["methodology", "phương pháp luận", "The study's methodology was criticised."],
      ["correlation", "sự tương quan", "There is a correlation between sleep and memory."],
      ["causation", "quan hệ nhân quả", "Correlation does not imply causation."],
      ["sample", "mẫu (nghiên cứu)", "The sample included 2,000 adults."],
      ["significant", "có ý nghĩa (thống kê)", "The difference was statistically significant."],
      ["bias", "thiên kiến, sai lệch", "The survey may contain bias."],
      ["findings", "kết quả nghiên cứu", "The findings were published last year."],
      ["implication", "hàm ý, hệ quả", "The study has implications for teachers."],
      ["peer review", "bình duyệt", "The article passed peer review."],
    ],
    vocabQuestions: [
      q("When two things change together but one does not necessarily cause the other, there is a ___.", ["causation", "correlation", "hypothesis", "bias"], 1, "correlation = tương quan."),
      q("The group of people actually studied in research is the ___.", ["sample", "methodology", "finding", "review"], 0, "sample = mẫu."),
      q("An idea that a study tests is a ___.", ["finding", "hypothesis", "implication", "bias"], 1, "hypothesis = giả thuyết."),
      q("Chọn từ có nghĩa \"thiên kiến, sai lệch\".", ["bias", "basis", "base", "biased sample"], 0, "bias = thiên kiến."),
    ],
    listening: {
      title: "A lecture on reading research",
      lines: [
        "Lecturer: Good morning. Today we'll examine a frequently cited claim: that reading on paper leads to better comprehension than reading on screens.",
        "Lecturer: A large analysis published in 2018 combined the results of fifty-four studies, with a total sample of over one hundred and seventy thousand participants.",
        "Lecturer: Its main finding was that paper had a small but statistically significant advantage, particularly for longer informational texts read under time pressure.",
        "Lecturer: Interestingly, no such difference was found for short narrative texts, such as stories.",
        "Lecturer: However, we should be cautious about the implications. Most of the studies measured performance in a single session, so the long-term effects of screen reading remain unclear.",
        "Lecturer: Furthermore, a correlation between format and comprehension does not demonstrate causation. One proposed explanation is that readers tend to skim on screens, rather than that screens themselves impair understanding.",
        "Lecturer: For next week, please read the article on the reading list and evaluate its methodology.",
      ],
      questions: [
        q("How many studies did the 2018 analysis combine?", ["Eighteen", "Fifty-four", "One hundred and seventy", "Over one thousand"], 1, "\"combined the results of fifty-four studies\""),
        q("For which texts was the advantage of paper clearest?", ["Short stories", "Longer informational texts under time pressure", "Poems", "Text messages"], 1, "\"particularly for longer informational texts read under time pressure\""),
        q("What was found for short narrative texts?", ["Paper was much better.", "Screens were better.", "No difference", "They were not tested."], 2, "\"no such difference was found for short narrative texts\""),
        q("Why does the lecturer urge caution?", ["The sample was too small.", "Most studies measured a single session, and correlation is not causation.", "The studies were not peer reviewed.", "Screens have improved."], 1, "Hai lý do được nêu."),
        q("What possible explanation is mentioned?", ["Screens damage the eyes.", "Readers tend to skim on screens.", "Paper is more expensive.", "Readers prefer stories."], 1, "\"readers tend to skim on screens\""),
      ],
    },
    reading: {
      title: "The marshmallow test revisited",
      paragraphs: [
        "In a series of experiments conducted at Stanford University in the late 1960s and early 1970s, young children were offered a choice: one marshmallow immediately, or two if they were able to wait alone for around fifteen minutes. Follow-up studies reported that children who waited longer tended to achieve higher test scores and better outcomes in adolescence.",
        "The findings attracted enormous public attention. It was widely assumed that the capacity for self-control, measurable at the age of four, was a key determinant of later success. The experiment was frequently presented as evidence that character, rather than circumstance, shapes life chances.",
        "A replication published in 2018, however, cast doubt on this interpretation. Using a considerably larger and more diverse sample, researchers found that the association between waiting time and later achievement was much weaker than previously reported. Moreover, once factors such as family income and the mother's level of education were taken into account, the correlation largely disappeared.",
        "One implication is that a child's decision to eat the marshmallow may reflect a rational response to an uncertain environment. For a child whose experience suggests that promised rewards do not always materialise, immediate consumption is a reasonable strategy. The case illustrates the importance of replication and the risks of drawing broad conclusions from small, homogeneous samples.",
      ],
      questions: [
        q("What choice were the children offered?", ["One marshmallow now or two later", "Sweets or toys", "To play or to study", "To stay or leave"], 0, "Đoạn 1."),
        q("What did the original follow-up studies report?", ["Waiting longer was linked with better later outcomes.", "Waiting had no effect.", "Children who ate quickly did better.", "Only income mattered."], 0, "\"children who waited longer tended to achieve higher test scores…\""),
        q("How was the 2018 replication different?", ["It used a larger, more diverse sample.", "It used only adults.", "It was conducted at Stanford.", "It used chocolate."], 0, "\"a considerably larger and more diverse sample\""),
        q("What happened when family income and education were taken into account?", ["The correlation became stronger.", "The correlation largely disappeared.", "Waiting times increased.", "The results were not published."], 1, "\"the correlation largely disappeared\""),
        q("What broader lesson does the writer draw?", ["Self-control is the key to success.", "Replication matters, and small homogeneous samples are risky.", "Children should not be given sweets.", "Psychology experiments are useless."], 1, "Câu cuối."),
      ],
    },
  },
  {
    order: 6,
    title: "Thể giả định và văn phong trang trọng",
    description: "suggest/insist that + V nguyên mẫu, it is essential that…, as if/as though, lest, were to.",
    grammar: {
      md: `## Thể giả định (Subjunctive) và cấu trúc trang trọng

**Động từ / tính từ chỉ đề nghị, yêu cầu + that + S + V nguyên mẫu** (không chia, không thêm s):
- suggest, recommend, insist, demand, propose, request, require
- *The doctor **suggested** that he **rest** for a week.* (không *rests*)
- *It is **essential / vital / important** that every student **be** on time.*
- Phủ định: *They insisted that he **not leave** the room.*
- (Anh–Anh cũng dùng *should*: *suggested that he **should** rest*.)

**were** cho mọi ngôi trong giả định trang trọng:
- *If I **were** you, …* · *He talks **as if** he **were** the boss.*

**were to + V** — giả định về tương lai (ít khả năng xảy ra):
- *If the company **were to** close, hundreds would lose their jobs.*
- Đảo ngữ: ***Were** the company **to** close, …*

**Cố định**: *Long **live** the king! · **Be** that as it may, … · God **save** the Queen.*

**as if / as though + quá khứ** (không có thật): *She looked at me **as though** I **had said** something terrible.*`,
      questions: [
        q("The committee recommended that the plan ___ postponed.", ["is", "be", "was", "being"], 1, "recommend that + S + be."),
        q("It is vital that she ___ the form before Friday.", ["submits", "submit", "submitted", "will submit"], 1, "It is vital that + V nguyên mẫu."),
        q("He behaves as if he ___ everything.", ["knows", "knew", "know", "has known"], 1, "as if + quá khứ (không có thật)."),
        q("___ the government to raise taxes, there would be protests.", ["If", "Were", "Should be", "Had"], 1, "Đảo ngữ: Were + S + to V."),
        q("They insisted that he ___ the room.", ["not leave", "doesn't leave", "didn't leave", "not leaves"], 0, "Phủ định giả định: not + V."),
        q("If I ___ you, I would accept the offer.", ["am", "was being", "were", "be"], 2, "If I were you…"),
      ],
    },
    vocab: [
      ["mandatory", "bắt buộc", "Wearing a helmet is mandatory."],
      ["compliance", "sự tuân thủ", "Compliance with the rules is checked regularly."],
      ["provision", "điều khoản; sự cung cấp", "The contract includes a provision for delays."],
      ["stipulate", "quy định rõ (trong văn bản)", "The rules stipulate that fees be paid in advance."],
      ["obligation", "nghĩa vụ", "Employers have a legal obligation to ensure safety."],
      ["exempt", "được miễn", "Students are exempt from the fee."],
      ["deadline", "hạn chót", "The deadline for applications is 1 May."],
      ["applicant", "người nộp đơn", "All applicants must submit a CV."],
      ["eligible", "đủ điều kiện", "You are eligible for a scholarship."],
      ["waive", "miễn, bỏ qua (phí, quyền)", "The bank agreed to waive the fee."],
    ],
    vocabQuestions: [
      q("Something you must do by law or rule is ___.", ["optional", "mandatory", "exempt", "eligible"], 1, "mandatory = bắt buộc."),
      q("If you meet the conditions for something, you are ___ for it.", ["exempt", "eligible", "compliant", "obligated"], 1, "eligible = đủ điều kiện."),
      q("To decide not to charge a fee is to ___ it.", ["stipulate", "waive", "provide", "comply"], 1, "waive = miễn."),
      q("Chọn từ có nghĩa \"người nộp đơn\".", ["applicant", "application", "appliance", "appointee"], 0, "applicant = người nộp đơn."),
    ],
    listening: {
      title: "Scholarship information session",
      lines: [
        "Officer: Good afternoon, everyone, and thank you for attending. I'd like to go through the main requirements for this year's scholarship.",
        "Officer: First, it is essential that every applicant be enrolled full-time at a Vietnamese university. Part-time students are not eligible this year.",
        "Officer: Second, the committee requires that all documents be submitted online. Paper applications will not be accepted under any circumstances.",
        "Officer: The deadline is the thirtieth of April at midnight. We strongly recommend that you not wait until the last day, as the system is often slow.",
        "Student: Is there an application fee?",
        "Officer: There is a small fee, but it is waived for students from low-income families. You'll need to upload a certificate from your local authority.",
        "Student: What if I were to be offered another scholarship?",
        "Officer: Then the rules stipulate that you inform us immediately. You can't hold two full scholarships at the same time.",
      ],
      questions: [
        q("Who is eligible to apply?", ["Any student", "Full-time students at a Vietnamese university", "Part-time students", "Graduates only"], 1, "\"enrolled full-time at a Vietnamese university\""),
        q("How must documents be submitted?", ["By post", "In person", "Online", "By email or post"], 2, "\"all documents be submitted online\""),
        q("Why does the officer recommend not waiting until the last day?", ["The fee increases.", "The system is often slow.", "The office closes early.", "The committee meets earlier."], 1, "\"the system is often slow\""),
        q("Who does not have to pay the application fee?", ["All students", "Students from low-income families", "First-year students", "Foreign students"], 1, "\"it is waived for students from low-income families\""),
        q("What must a student do if offered another scholarship?", ["Nothing", "Inform the committee immediately", "Reapply next year", "Pay the fee again"], 1, "\"the rules stipulate that you inform us immediately\""),
      ],
    },
    reading: {
      title: "Should voting be compulsory?",
      paragraphs: [
        "In more than twenty countries, including Australia, Belgium and Brazil, voting in national elections is not merely a right but a legal obligation. In Australia, which introduced compulsory voting in 1924, citizens who fail to vote without a valid reason are required to pay a modest fine. Turnout there regularly exceeds ninety percent.",
        "Supporters argue that it is essential that a government be chosen by the population as a whole, not merely by those motivated enough to vote. Where voting is voluntary, they point out, turnout tends to be lowest among young and low-income citizens, whose interests may consequently be neglected by politicians. Compulsory voting, it is claimed, obliges parties to address the concerns of every group.",
        "Opponents, on the other hand, insist that the freedom to abstain is itself a form of political expression. Forcing uninterested citizens to the polls, they contend, may simply increase the number of random or uninformed votes. Some also object on principle to the idea that the state should penalise people for inaction.",
        "Proponents respond that the obligation is usually to attend, not to choose: voters may still submit a blank ballot. Were compulsory voting to be introduced more widely, however, its success would depend heavily on whether citizens perceived it as a civic duty rather than an imposition.",
      ],
      questions: [
        q("What happens in Australia to people who do not vote without a valid reason?", ["They go to prison.", "They pay a modest fine.", "They lose their citizenship.", "Nothing"], 1, "\"required to pay a modest fine\""),
        q("According to supporters, who tends to vote least when voting is voluntary?", ["Older people", "Young and low-income citizens", "Wealthy citizens", "Politicians"], 1, "\"turnout tends to be lowest among young and low-income citizens\""),
        q("What is one argument of opponents?", ["Voting is too expensive.", "Abstaining is itself a form of political expression.", "Turnout is already high.", "Fines are too small."], 1, "\"the freedom to abstain is itself a form of political expression\""),
        q("How do proponents answer the objection about forcing people to choose?", ["Voters can submit a blank ballot.", "Voting is easy.", "Most people want to vote.", "Fines are rarely collected."], 0, "\"voters may still submit a blank ballot\""),
        q("According to the final paragraph, what would the success of wider compulsory voting depend on?", ["The size of the fine", "Whether citizens saw it as a civic duty", "The number of parties", "Online voting"], 1, "\"whether citizens perceived it as a civic duty rather than an imposition\""),
      ],
    },
    writing: "Học từ những ngày nhàm chán",
    speaking: "Lời khuyên cho người học tiếng Anh",
  },
];
