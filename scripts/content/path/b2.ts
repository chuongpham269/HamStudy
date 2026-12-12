import { q } from "../types";
import type { PathUnitContent } from "./types";

export const B2: PathUnitContent[] = [
  {
    order: 1,
    title: "Nói giảm nói tránh",
    description: "Hedging: tend to, seem, may, it appears that… Đọc: VOA Philadelphia.",
    grammar: { reuse: "Nói giảm nói tránh (hedging)" },
    vocab: [
      ["tend to", "có xu hướng", "Prices tend to rise before Tet."],
      ["evidence", "bằng chứng", "There is little evidence for this claim."],
      ["suggest", "cho thấy, gợi ý", "The data suggest that more people work from home."],
      ["approximately", "xấp xỉ", "The city has approximately 1.5 million people."],
      ["estimate", "ước tính", "Experts estimate the cost at $2 million."],
      ["founded", "được thành lập", "The city was founded in 1682."],
      ["significant", "đáng kể, quan trọng", "There was a significant increase in sales."],
      ["generally", "nhìn chung", "People generally agree with this."],
      ["assume", "cho rằng (chưa có bằng chứng)", "Don't assume everyone knows the rules."],
      ["census", "cuộc điều tra dân số", "The census is carried out every ten years."],
    ],
    vocabQuestions: [
      q("\"There are ___ 200 students\" (about 200).", ["approximately", "exactly", "significantly", "generally"], 0, "approximately = xấp xỉ."),
      q("The results ___ that the new method works, but more research is needed.", ["prove", "suggest", "assume", "found"], 1, "suggest dùng khi chưa khẳng định chắc chắn."),
      q("Facts that show something is true are ___.", ["estimates", "evidence", "assumptions", "trends"], 1, "evidence = bằng chứng."),
      q("Chọn từ có nghĩa \"đáng kể\".", ["significant", "signature", "similar", "simple"], 0, "significant = đáng kể."),
    ],
    listening: {
      title: "A radio interview about city life",
      lines: [
        "Host: Today we're talking to Dr. Thu, who studies how cities change. Dr. Thu, are young people leaving big cities?",
        "Dr. Thu: It's a complicated question. The data suggest that some young professionals are moving to smaller cities, but it would be wrong to say that big cities are emptying.",
        "Host: Why are some of them leaving?",
        "Dr. Thu: Housing costs seem to be the main reason. In our survey, around sixty percent mentioned rent. Remote work may also play a part, although it's difficult to measure.",
        "Host: Is this a good thing for smaller cities?",
        "Dr. Thu: Generally, yes. New residents tend to bring skills and open businesses. However, prices there might rise too, which could be a problem for local families.",
        "Host: So what should governments do?",
        "Dr. Thu: I'd argue that they need to invest in transport and services in smaller cities. Otherwise people will probably move back.",
      ],
      questions: [
        q("According to Dr. Thu, what is the main reason some young people leave big cities?", ["Pollution", "Housing costs", "Remote work", "Traffic"], 1, "\"Housing costs seem to be the main reason.\""),
        q("About what percentage of people in the survey mentioned rent?", ["16%", "40%", "60%", "90%"], 2, "\"around sixty percent mentioned rent\""),
        q("What possible problem does she mention for smaller cities?", ["Too many businesses", "Rising prices for local families", "Fewer skills", "Lower taxes"], 1, "\"prices there might rise too, which could be a problem for local families\""),
        q("Why does Dr. Thu say \"it would be wrong to say that big cities are emptying\"?", ["She is avoiding an exaggeration.", "She thinks cities are growing fast.", "She disagrees with the data.", "She doesn't know the answer."], 0, "Cô nói giảm để tránh khẳng định quá mức."),
        q("What does she think governments should invest in?", ["Housing in big cities", "Transport and services in smaller cities", "Remote work technology", "New universities"], 1, "\"invest in transport and services in smaller cities\""),
      ],
    },
    reading: { voa: "philadelphia" },
  },
  {
    order: 2,
    title: "Điều kiện loại 3 và hỗn hợp",
    description: "Giả định về quá khứ: If + had V3, would have V3; câu điều kiện hỗn hợp. Đọc: VOA.",
    grammar: {
      md: `## Câu điều kiện loại 3 (giả định trái với quá khứ)

**If + had + V3, … would / could / might + have + V3**

- *If I **had studied** harder, I **would have passed** the exam.* (thực tế: không học chăm → trượt)
- *She **might have caught** the train if she **had left** earlier.*

**Điều kiện hỗn hợp** (quá khứ → hiện tại):

**If + had + V3, … would + V (nguyên mẫu) + now**
- *If I **had taken** that job, I **would live** in Singapore **now**.*

Hoặc (hiện tại → quá khứ): *If I **were** braver, I **would have spoken** to her yesterday.*

**Đảo ngữ trang trọng:** ***Had I known**, I would have helped.* (= If I had known…)

> Không dùng *would* trong mệnh đề *if*: *If I **had known**…* (đúng), *If I would have known…* (sai).`,
      questions: [
        q("If we ___ the map, we wouldn't have got lost.", ["checked", "had checked", "would check", "have checked"], 1, "Loại 3: If + had V3."),
        q("If she had taken the medicine, she ___ better now.", ["would feel", "would have felt", "felt", "will feel"], 0, "Hỗn hợp: kết quả ở hiện tại (now) → would + V."),
        q("___ I known you were coming, I would have cooked dinner.", ["If", "Had", "Have", "Would"], 1, "Đảo ngữ: Had I known…"),
        q("He would have won the race if he ___.", ["didn't fall", "hadn't fallen", "wouldn't fall", "hasn't fallen"], 1, "Loại 3: if + hadn't V3."),
        q("Which sentence is correct?", ["If I would have seen him, I'd have told him.", "If I had seen him, I'd have told him.", "If I saw him, I'd have told him yesterday.", "If I have seen him, I'd tell him."], 1, "Không dùng would trong mệnh đề if."),
        q("\"I didn't save money, so I can't buy a car now.\" → If I had saved money, I ___ a car now.", ["could buy", "could have bought", "can buy", "bought"], 0, "Hỗn hợp: could + V (now)."),
      ],
    },
    vocab: [
      ["constitution", "hiến pháp", "The constitution protects citizens' rights."],
      ["elect", "bầu cử", "He was elected president in 1808."],
      ["regret", "hối tiếc", "I regret not studying abroad."],
      ["consequence", "hậu quả", "Every decision has consequences."],
      ["opportunity", "cơ hội", "Don't miss this opportunity."],
      ["turning point", "bước ngoặt", "Moving to Hanoi was a turning point in my life."],
      ["outcome", "kết quả, kết cục", "The outcome of the vote surprised everyone."],
      ["avoid", "tránh", "We could have avoided the accident."],
      ["founder", "người sáng lập", "He was one of the nation's founders."],
      ["debate", "cuộc tranh luận", "There was a long debate about the new law."],
    ],
    vocabQuestions: [
      q("A moment when your life changes direction is a ___.", ["turning point", "consequence", "debate", "founder"], 0, "turning point = bước ngoặt."),
      q("I wish I had studied more. I ___ my decision.", ["regret", "avoid", "elect", "debate"], 0, "regret = hối tiếc."),
      q("Being late every day has ___: you might lose your job.", ["opportunities", "consequences", "founders", "debates"], 1, "consequence = hậu quả."),
      q("Chọn từ có nghĩa \"cơ hội\".", ["opportunity", "outcome", "obstacle", "option"], 0, "opportunity = cơ hội."),
    ],
    listening: {
      title: "Two friends talk about choices",
      lines: [
        "Khanh: Do you ever think about what would have happened if you hadn't moved to Ho Chi Minh City?",
        "Lily: All the time! If I'd stayed in my hometown, I would have taken over my parents' shop.",
        "Khanh: Would you have been happy?",
        "Lily: Maybe. But I wouldn't have met you, and I definitely wouldn't be working in design now.",
        "Khanh: For me, the turning point was failing my first university entrance exam.",
        "Lily: Really? I didn't know that.",
        "Khanh: Yeah. If I had passed, I would have studied law. Instead, I spent a year working in a hotel and discovered I loved tourism.",
        "Lily: So failing was actually lucky.",
        "Khanh: Exactly. If I hadn't failed, I'd probably be an unhappy lawyer now!",
      ],
      questions: [
        q("What would Lily have done if she had stayed in her hometown?", ["Studied law", "Taken over her parents' shop", "Worked in a hotel", "Become a designer"], 1, "\"I would have taken over my parents' shop.\""),
        q("What does Lily do now?", ["She works in design.", "She runs a shop.", "She works in tourism.", "She is a lawyer."], 0, "\"I definitely wouldn't be working in design now.\""),
        q("What was Khanh's turning point?", ["Moving to the city", "Failing his first entrance exam", "Meeting Lily", "Losing his job"], 1, "\"the turning point was failing my first university entrance exam\""),
        q("What does Khanh think he would be if he hadn't failed?", ["A hotel manager", "A designer", "An unhappy lawyer", "A shop owner"], 2, "\"I'd probably be an unhappy lawyer now!\""),
      ],
    },
    reading: { voa: "james-madison" },
  },
  {
    order: 3,
    title: "Các thì hoàn thành",
    description: "Hiện tại hoàn thành tiếp diễn, quá khứ hoàn thành và quá khứ hoàn thành tiếp diễn. Đọc: VOA.",
    grammar: {
      md: `## Các thì hoàn thành nâng cao

**Hiện tại hoàn thành tiếp diễn — have/has been + V-ing**
Nhấn mạnh **quá trình kéo dài** đến hiện tại (hoặc vừa dừng, còn dấu vết):
- *I**'ve been learning** English for six years.*
- *You look tired. **Have** you **been running**?*

So sánh: *I've **read** three books this month* (kết quả, số lượng) — *I've **been reading** all afternoon* (quá trình).

**Quá khứ hoàn thành — had + V3**
Việc xảy ra **trước** một mốc/việc khác trong quá khứ:
- *When we arrived, the film **had** already **started**.*

**Quá khứ hoàn thành tiếp diễn — had been + V-ing**
Quá trình kéo dài **đến** một thời điểm trong quá khứ:
- *She **had been waiting** for an hour when the bus finally came.*

> Động từ trạng thái (know, like, own, believe) thường không dùng dạng tiếp diễn: *I've **known** him for years* (không *I've been knowing*).`,
      questions: [
        q("She's exhausted. She ___ since 6 a.m.", ["works", "has been working", "had worked", "is working"], 1, "Quá trình kéo dài đến hiện tại."),
        q("By the time the police arrived, the thief ___.", ["escaped", "has escaped", "had escaped", "was escaping"], 2, "Xảy ra trước một việc trong quá khứ."),
        q("I ___ him since we were children.", ["have been knowing", "have known", "know", "had been knowing"], 1, "know là động từ trạng thái."),
        q("They ___ for two hours when it started to rain.", ["have walked", "had been walking", "were walked", "walk"], 1, "Quá trình kéo dài đến một mốc quá khứ."),
        q("How many cups of coffee ___ today?", ["have you been drinking", "have you drunk", "had you drunk", "do you drink"], 1, "Hỏi số lượng → hiện tại hoàn thành."),
      ],
    },
    vocab: [
      ["monument", "tượng đài, công trình kỷ niệm", "The statue is a national monument."],
      ["sculptor", "nhà điêu khắc", "A French sculptor designed it."],
      ["harbour", "bến cảng", "Ships sailed into the harbour."],
      ["immigrant", "người nhập cư", "Millions of immigrants arrived in New York."],
      ["restore", "trùng tu, khôi phục", "The old temple has been restored."],
      ["symbol", "biểu tượng", "The dove is a symbol of peace."],
      ["gradually", "dần dần", "The city gradually became richer."],
      ["eventually", "cuối cùng", "Eventually, they found a solution."],
      ["previously", "trước đó", "She had previously worked in Paris."],
      ["decade", "thập kỷ", "The work took nearly a decade."],
    ],
    vocabQuestions: [
      q("A period of ten years is a ___.", ["century", "decade", "generation", "monument"], 1, "decade = 10 năm."),
      q("A person who has come from abroad to live permanently in a country is an ___ (of that country).", ["emigrant", "immigrant", "sculptor", "citizen"], 1, "immigrant = người nhập cư."),
      q("After many delays, the project was ___ finished in 2020.", ["previously", "eventually", "gradually", "rarely"], 1, "eventually = cuối cùng."),
      q("Chọn từ có nghĩa \"trùng tu, khôi phục\".", ["restore", "remove", "reduce", "replace"], 0, "restore = khôi phục."),
    ],
    listening: {
      title: "An interview with a restorer",
      lines: [
        "Reporter: Mr. Binh, you've been restoring old buildings in Hue for over twenty years. What are you working on now?",
        "Mr. Binh: For the past eight months, my team has been repairing the roof of a small temple near the river.",
        "Reporter: Why does it take so long?",
        "Mr. Binh: When we started, we found that someone had repaired it in the 1980s with modern cement. Water had been getting in for years, and the wood underneath had rotted.",
        "Reporter: So you had to remove the old repairs first?",
        "Mr. Binh: Exactly. We've removed almost all the cement, and we've been making new tiles by hand, using traditional methods.",
        "Reporter: When will it be finished?",
        "Mr. Binh: Hopefully by the end of the year. Then the temple will look as it did a century ago.",
      ],
      questions: [
        q("How long has Mr. Binh been restoring buildings?", ["Eight months", "About ten years", "Over twenty years", "A century"], 2, "\"for over twenty years\""),
        q("What had someone done in the 1980s?", ["Built the temple", "Repaired it with modern cement", "Removed the roof", "Made new tiles"], 1, "\"someone had repaired it in the 1980s with modern cement\""),
        q("Why had the wood rotted?", ["Water had been getting in for years.", "It was too old to begin with.", "Insects had eaten it.", "It was cut badly."], 0, "\"Water had been getting in for years.\""),
        q("How are the new tiles being made?", ["In a factory", "By hand, using traditional methods", "From cement", "They are imported."], 1, "\"making new tiles by hand, using traditional methods\""),
      ],
    },
    reading: { voa: "statue-of-liberty" },
  },
  {
    order: 4,
    title: "Ước muốn và tiếc nuối",
    description: "wish / if only, would rather, it's time… và các cấu trúc giả định.",
    grammar: {
      md: `## Câu ước và giả định

**wish / if only + quá khứ đơn** — ước điều **trái với hiện tại**:
- *I **wish** I **had** more free time.* (thực tế: không có)
- *If only it **weren't** so hot!* (trang trọng dùng **were** cho mọi ngôi)

**wish / if only + had V3** — tiếc nuối về **quá khứ**:
- *I **wish** I **hadn't said** that.*

**wish + would** — mong ai đó **thay đổi hành vi** (thường là phàn nàn):
- *I **wish** you **would stop** interrupting me.*

**would rather + quá khứ** (muốn người khác làm gì): *I'**d rather** you **didn't smoke** here.*
**would rather + V** (bản thân thích hơn): *I'**d rather stay** at home.*

**It's (high) time + quá khứ**: *It's time we **left**.* (đã đến lúc phải đi)

> Với chính mình, không dùng *I wish I would…* → *I wish I **could** swim.*`,
      questions: [
        q("I wish I ___ speak Japanese. It would help in my job.", ["can", "could", "would", "will"], 1, "Ước về khả năng hiện tại: could."),
        q("If only I ___ to the party last night. I missed everything!", ["went", "had gone", "would go", "have gone"], 1, "Tiếc nuối quá khứ: had V3."),
        q("I wish my neighbours ___ so much noise.", ["won't make", "wouldn't make", "don't make", "hadn't make"], 1, "Phàn nàn hành vi người khác: wish + would(n't)."),
        q("It's high time you ___ a job.", ["get", "got", "will get", "have got"], 1, "It's time + quá khứ."),
        q("I'd rather you ___ my phone without asking.", ["don't use", "didn't use", "not use", "won't use"], 1, "would rather + S + quá khứ."),
      ],
    },
    vocab: [
      ["afford", "có đủ khả năng (chi trả)", "I can't afford a new laptop."],
      ["ambition", "hoài bão", "Her ambition is to become a pilot."],
      ["envy", "ghen tị, ghen tỵ", "I envy people who can sing."],
      ["dissatisfied", "không hài lòng", "Many workers are dissatisfied with their pay."],
      ["realistic", "thực tế", "Set realistic goals."],
      ["fulfil", "thực hiện, hoàn thành (ước mơ)", "She fulfilled her dream of travelling."],
      ["lifestyle", "lối sống", "He has a very healthy lifestyle."],
      ["pressure", "áp lực", "Students are under a lot of pressure."],
      ["balance", "sự cân bằng", "It's hard to find a work–life balance."],
      ["priority", "ưu tiên", "Health should be your top priority."],
    ],
    vocabQuestions: [
      q("I'd love to buy that car, but I can't ___ it.", ["afford", "envy", "fulfil", "balance"], 0, "afford = đủ khả năng chi trả."),
      q("Spending enough time on both work and family = a good work–life ___.", ["pressure", "priority", "balance", "ambition"], 2, "work–life balance."),
      q("A goal you can really achieve is ___.", ["realistic", "dissatisfied", "ambitious", "impossible"], 0, "realistic = thực tế."),
      q("Chọn từ có nghĩa \"ưu tiên\".", ["priority", "pressure", "privacy", "property"], 0, "priority = ưu tiên."),
    ],
    listening: {
      title: "Life advice podcast",
      lines: [
        "Host: Welcome back. Today's listener, Hai, is twenty-eight. Hai, what's on your mind?",
        "Hai: Well, I have a good job in a bank, but I wish I were doing something more creative. I've always wanted to be a photographer.",
        "Host: What's stopping you?",
        "Hai: Money, mostly. I can't afford to leave my job. And my parents would rather I stayed in a safe career.",
        "Host: Do you regret choosing banking?",
        "Hai: Sometimes. I wish I had taken a photography course at university. If only I had been braver then!",
        "Host: You don't have to quit tomorrow. Why not start with weekend projects and build a portfolio?",
        "Hai: That sounds realistic. Honestly, it's time I stopped complaining and did something.",
      ],
      questions: [
        q("What does Hai do now?", ["He is a photographer.", "He works in a bank.", "He is a student.", "He works for his parents."], 1, "\"I have a good job in a bank\""),
        q("What does Hai wish?", ["That he earned more money", "That he were doing something more creative", "That he lived abroad", "That he had a different boss"], 1, "\"I wish I were doing something more creative.\""),
        q("What does Hai regret?", ["Not taking a photography course at university", "Studying banking abroad", "Leaving his job", "Arguing with his parents"], 0, "\"I wish I had taken a photography course at university.\""),
        q("What does the host suggest?", ["Quit the job immediately", "Start with weekend projects and build a portfolio", "Ask his parents for money", "Go back to university"], 1, "\"start with weekend projects and build a portfolio\""),
      ],
    },
    reading: {
      title: "The regrets of the dying — and what we can learn",
      paragraphs: [
        "A nurse who cared for patients in the last weeks of their lives once wrote about the regrets they shared with her most often. Her list became famous because it was so simple.",
        "The most common regret was this: \"I wish I had lived a life true to myself, not the life others expected of me.\" Many patients said they had followed paths chosen by parents or society and had never fulfilled their own ambitions.",
        "The second was \"I wish I hadn't worked so hard.\" Patients, especially men of an older generation, said they had missed their children's youth because work had always been the priority. Others wished they had stayed in touch with friends, or had let themselves be happier instead of worrying about what other people thought.",
        "Psychologists point out that regrets about things we did not do tend to last longer than regrets about mistakes we made. The lesson, perhaps, is not that we should quit our jobs tomorrow, but that it is time we asked ourselves whether our daily choices reflect what really matters to us.",
      ],
      questions: [
        q("Who collected the list of regrets?", ["A psychologist", "A nurse", "A journalist", "A doctor"], 1, "\"A nurse who cared for patients…\""),
        q("What was the most common regret?", ["Not working harder", "Not living a life true to themselves", "Not travelling more", "Not earning more money"], 1, "\"I wish I had lived a life true to myself…\""),
        q("Why did some patients regret working so hard?", ["They had missed their children's youth.", "They had earned too little.", "They had become ill.", "They had lost their friends at work."], 0, "\"they had missed their children's youth because work had always been the priority\""),
        q("According to psychologists, which regrets last longer?", ["Regrets about mistakes we made", "Regrets about things we did not do", "Regrets about money", "Regrets about health"], 1, "\"regrets about things we did not do tend to last longer\""),
        q("What is the writer's main message?", ["Everyone should quit their job.", "We should check that our daily choices reflect what matters to us.", "Nurses have the most difficult job.", "Regrets cannot be avoided."], 1, "Đoạn cuối: hãy tự hỏi lựa chọn hằng ngày có phản ánh điều quan trọng không."),
      ],
    },
  },
  {
    order: 5,
    title: "Liên kết ý tưởng",
    description: "Từ nối đối lập, nguyên nhân, kết quả: although, despite, however, whereas, therefore…",
    grammar: {
      md: `## Từ nối (Linking words)

**Đối lập / nhượng bộ**
- **although / even though + mệnh đề**: *Although it was raining, we went out.*
- **despite / in spite of + danh từ / V-ing**: *Despite the rain, we went out. Despite feeling tired, she kept working.*
- **however** (đầu câu, sau dấu chấm/chấm phẩy): *The plan is cheap. **However**, it is risky.*
- **whereas / while** (so sánh hai vế trái ngược): *My brother loves maths, **whereas** I prefer art.*

**Nguyên nhân**: **because + mệnh đề** · **because of / due to + danh từ**
- *The flight was cancelled **due to** bad weather.*

**Kết quả**: **so** (thân mật) · **therefore / as a result / consequently** (trang trọng, thường đứng đầu câu)
- *Sales fell sharply. **As a result**, the company closed two shops.*

**Bổ sung**: **moreover, furthermore, in addition, what's more**

> *Despite **of**…* là sai — chỉ có *despite* hoặc *in spite of*.`,
      questions: [
        q("___ the traffic, we arrived on time.", ["Although", "Despite", "However", "Because"], 1, "Despite + danh từ."),
        q("___ she had studied hard, she failed the test.", ["Despite", "In spite of", "Even though", "However"], 2, "Even though + mệnh đề."),
        q("The hotel was expensive. ___, the service was excellent.", ["Although", "However", "Despite", "Whereas"], 1, "However đứng đầu câu, nối hai câu."),
        q("The match was postponed ___ heavy rain.", ["because", "due to", "so", "therefore"], 1, "due to + danh từ."),
        q("Hanoi has four seasons, ___ Ho Chi Minh City has only two.", ["whereas", "despite", "therefore", "because of"], 0, "whereas so sánh hai vế đối lập."),
        q("Which is correct?", ["Despite of the cold, he swam.", "In spite the cold, he swam.", "Despite the cold, he swam.", "Although the cold, he swam."], 2, "Despite + danh từ, không có of."),
      ],
    },
    vocab: [
      ["argument", "lập luận", "Her argument was very convincing."],
      ["advantage", "lợi thế, ưu điểm", "One advantage of cycling is that it's cheap."],
      ["drawback", "nhược điểm", "The main drawback is the cost."],
      ["contrast", "sự tương phản", "In contrast, rural areas are quieter."],
      ["reliable", "đáng tin cậy", "Public transport here is reliable."],
      ["affordable", "giá phải chăng", "We need more affordable housing."],
      ["commute", "đi lại (giữa nhà và nơi làm việc)", "My commute takes an hour."],
      ["congestion", "sự tắc nghẽn", "Traffic congestion is a big problem."],
      ["pollution", "ô nhiễm", "Air pollution is getting worse."],
      ["sustainable", "bền vững", "We need sustainable transport."],
    ],
    vocabQuestions: [
      q("The opposite of \"advantage\" is ___.", ["argument", "drawback", "contrast", "benefit"], 1, "advantage ↔ drawback/disadvantage."),
      q("Your daily journey to work is your ___.", ["commute", "congestion", "pollution", "contrast"], 0, "commute = đi lại hằng ngày."),
      q("Too many cars on the road cause traffic ___.", ["congestion", "sustainability", "reliability", "contrast"], 0, "traffic congestion = tắc đường."),
      q("Chọn từ có nghĩa \"giá phải chăng\".", ["affordable", "available", "reliable", "valuable"], 0, "affordable = giá phải chăng."),
    ],
    listening: {
      title: "A debate on banning motorbikes",
      lines: [
        "Moderator: Tonight's question: should big cities ban motorbikes from the city centre? Ms. Ngan, you're in favour.",
        "Ms. Ngan: Yes. Although motorbikes are convenient, they are a major cause of air pollution and congestion. As a result, our cities are becoming unhealthy places to live.",
        "Moderator: Mr. Tri, you disagree.",
        "Mr. Tri: I do. Despite the problems, motorbikes are the only affordable option for millions of workers. Public transport, however, is still not reliable enough.",
        "Ms. Ngan: That's true today. Therefore, the ban should come in step by step, while the metro and bus networks are expanded.",
        "Mr. Tri: In theory that sounds good. In practice, metro projects have taken years longer than planned due to funding problems.",
        "Moderator: So is there any common ground?",
        "Mr. Tri: Perhaps electric motorbikes. They're cleaner, whereas cars take up far more space.",
        "Ms. Ngan: I could support that as a first step.",
      ],
      questions: [
        q("What is Ms. Ngan's main argument for a ban?", ["Motorbikes are too expensive.", "Motorbikes cause pollution and congestion.", "Motorbikes are dangerous for children.", "Cars are better."], 1, "\"they are a major cause of air pollution and congestion\""),
        q("Why does Mr. Tri disagree?", ["Motorbikes are the only affordable option for many workers.", "He likes riding motorbikes.", "The metro is already finished.", "Pollution is not a problem."], 0, "\"motorbikes are the only affordable option for millions of workers\""),
        q("Why, according to Mr. Tri, have metro projects been delayed?", ["Bad weather", "Funding problems", "Public protests", "Lack of engineers"], 1, "\"due to funding problems\""),
        q("What possible compromise do they agree on?", ["Banning cars", "Electric motorbikes", "Free buses", "More parking"], 1, "\"Perhaps electric motorbikes… I could support that as a first step.\""),
      ],
    },
    reading: {
      title: "Working from home: a mixed picture",
      paragraphs: [
        "Before 2020, working from home was a privilege enjoyed by a small number of office workers. Since then, it has become normal for millions. However, research suggests that its effects are more mixed than many people expected.",
        "On the one hand, remote workers save time and money because they no longer commute. In large cities where the journey can take over an hour each way, this is a significant advantage. Moreover, many employees report that they can concentrate better without the noise of an open-plan office.",
        "On the other hand, working alone has its drawbacks. Younger employees in particular say they learn more slowly, since they cannot watch and ask experienced colleagues. In addition, the line between work and home can disappear, and some people end up working longer hours despite having more flexibility.",
        "As a result, many companies have chosen a hybrid model, in which staff spend two or three days in the office. Whereas the office is used for meetings and teamwork, home becomes the place for focused tasks. Whether this compromise will last remains to be seen.",
      ],
      questions: [
        q("What is one advantage of remote work mentioned in the text?", ["Higher salaries", "No commuting", "Faster learning for young staff", "More meetings"], 1, "\"they no longer commute\""),
        q("Why do younger employees say they learn more slowly at home?", ["They have no internet.", "They cannot watch and ask experienced colleagues.", "They work fewer hours.", "Their managers don't trust them."], 1, "\"they cannot watch and ask experienced colleagues\""),
        q("What can happen to the line between work and home?", ["It becomes clearer.", "It can disappear.", "It is controlled by managers.", "It doesn't change."], 1, "\"the line between work and home can disappear\""),
        q("In a hybrid model, what is the office mainly used for?", ["Focused tasks", "Meetings and teamwork", "Training only", "Nothing"], 1, "\"the office is used for meetings and teamwork\""),
        q("What is the writer's conclusion?", ["Remote work is clearly better.", "Offices will disappear.", "It is not yet clear whether the compromise will last.", "Everyone should return to the office."], 2, "\"Whether this compromise will last remains to be seen.\""),
      ],
    },
  },
  {
    order: 6,
    title: "Danh động từ và động từ nguyên mẫu",
    description: "Verb + V-ing / to V, những động từ đổi nghĩa (remember, stop, try…).",
    grammar: {
      md: `## Verb + V-ing hay to V?

**+ V-ing**: enjoy, avoid, finish, mind, suggest, consider, admit, deny, keep, can't stand, look forward to
- *I **avoid eating** late. Would you **mind opening** the window? I **look forward to hearing** from you.*

**+ to V**: want, hope, decide, plan, agree, refuse, promise, manage, afford, seem, tend
- *She **decided to move**. We **can't afford to buy** a house.*

**Đổi nghĩa tùy dạng theo sau**
- **remember / forget + to V**: nhớ/quên **phải làm** — *Remember **to lock** the door.*
- **remember / forget + V-ing**: nhớ/quên **đã làm** — *I remember **locking** it.*
- **stop + V-ing**: dừng hẳn việc đó — *He stopped **smoking**.*
- **stop + to V**: dừng lại **để** làm việc khác — *He stopped **to smoke**.*
- **try + to V**: cố gắng — *I tried **to open** it, but it was stuck.*
- **try + V-ing**: thử (xem có hiệu quả không) — *Try **restarting** the computer.*
- **regret + to V**: lấy làm tiếc phải (thông báo) — *We regret **to inform** you…* · **regret + V-ing**: hối hận đã làm.

> Sau giới từ luôn dùng V-ing: *She's good **at drawing**. Thanks **for helping**.*`,
      questions: [
        q("Would you mind ___ the door?", ["close", "to close", "closing", "closed"], 2, "mind + V-ing."),
        q("They agreed ___ the price.", ["lowering", "to lower", "lower", "lowered"], 1, "agree + to V."),
        q("I'll never forget ___ the Grand Canyon for the first time.", ["to see", "seeing", "see", "saw"], 1, "forget + V-ing = quên việc đã làm."),
        q("We stopped ___ some photos of the view.", ["taking", "to take", "take", "took"], 1, "stop + to V = dừng lại để làm."),
        q("If you can't sleep, try ___ a warm bath before bed.", ["to take", "taking", "take", "took"], 1, "try + V-ing = thử."),
        q("I'm looking forward to ___ you.", ["meet", "meeting", "to meet", "met"], 1, "look forward to + V-ing (to là giới từ)."),
      ],
    },
    vocab: [
      ["heritage", "di sản", "Hoi An is a World Heritage Site."],
      ["preserve", "bảo tồn", "We must preserve old buildings."],
      ["demolish", "phá hủy (công trình)", "The old cinema was demolished."],
      ["authentic", "chân thực, nguyên bản", "The food is authentic."],
      ["overcrowded", "quá đông đúc", "The old town gets overcrowded in summer."],
      ["tourism", "du lịch (ngành)", "Tourism brings money to the region."],
      ["local", "địa phương; người dân địa phương", "Locals complain about the noise."],
      ["impact", "tác động", "Tourism has a big impact on the environment."],
      ["regulation", "quy định", "New regulations limit the number of visitors."],
      ["revenue", "doanh thu", "Ticket revenue is used for repairs."],
    ],
    vocabQuestions: [
      q("To keep something old in good condition is to ___ it.", ["demolish", "preserve", "regulate", "impact"], 1, "preserve = bảo tồn."),
      q("The opposite of \"build\" (for a building) is ___.", ["restore", "demolish", "preserve", "design"], 1, "demolish = phá hủy."),
      q("Money that a business or city earns is its ___.", ["revenue", "heritage", "impact", "regulation"], 0, "revenue = doanh thu."),
      q("Chọn từ có nghĩa \"di sản\".", ["heritage", "inheritance", "history", "monument"], 0, "heritage = di sản."),
    ],
    listening: {
      title: "Too many tourists?",
      lines: [
        "Reporter: I'm in the old town of Hoi An, where locals have mixed feelings about tourism. Mrs. Lan, you've run a tailor's shop here for thirty years.",
        "Mrs. Lan: Yes. I remember seeing only a few foreign visitors in the nineties. Now, in summer, the streets are overcrowded.",
        "Reporter: Is that good for business?",
        "Mrs. Lan: Of course. Tourism has allowed my children to go to university. But many families have stopped living in the old houses. They've decided to rent them to shops and cafés instead.",
        "Reporter: Mr. Quoc, you work for the city's heritage office.",
        "Mr. Quoc: We're trying to find a balance. We've tried limiting the number of visitors at peak times, and we've considered raising ticket prices.",
        "Reporter: Won't that upset tourists?",
        "Mr. Quoc: Possibly, but the revenue helps preserve the buildings. If we fail to protect the town, people will stop coming anyway.",
      ],
      questions: [
        q("How long has Mrs. Lan had her shop?", ["Ten years", "Twenty years", "Thirty years", "Since the nineties"], 2, "\"you've run a tailor's shop here for thirty years\""),
        q("What has tourism allowed Mrs. Lan's children to do?", ["Open a café", "Go to university", "Move abroad", "Buy an old house"], 1, "\"Tourism has allowed my children to go to university.\""),
        q("What have many families decided to do?", ["Rent their old houses to shops and cafés", "Sell their houses to the city", "Stop working in tourism", "Move to Hoi An"], 0, "\"They've decided to rent them to shops and cafés instead.\""),
        q("Why does Mr. Quoc think higher ticket prices are acceptable?", ["Tourists are rich.", "The revenue helps preserve the buildings.", "There are too few tourists.", "Other cities do it."], 1, "\"the revenue helps preserve the buildings\""),
      ],
    },
    reading: {
      title: "When cities say \"enough\"",
      paragraphs: [
        "For decades, cities competed to attract as many visitors as possible. Today, a growing number are doing the opposite. Venice, Amsterdam and Barcelona have all introduced regulations designed to stop their historic centres becoming theme parks.",
        "The measures vary. Venice has started charging day-trippers an entry fee on busy days. Amsterdam has stopped allowing new hotels in the centre and has banned certain tours. Several cities have also limited short-term rentals, after residents complained about rising rents and neighbours who seemed to change every weekend.",
        "Supporters argue that these rules are necessary to preserve both the buildings and the communities that give them life. Without local residents, they say, an old town loses the authentic character visitors came to see in the first place.",
        "Critics, however, warn that such policies risk turning travel into a luxury for the rich, and that many local businesses depend on mass tourism. The challenge, it seems, is to manage tourism rather than simply to welcome it or to fight it.",
      ],
      questions: [
        q("What are cities like Venice and Amsterdam trying to do?", ["Attract as many tourists as possible", "Stop their centres becoming theme parks", "Build more hotels", "Close their old towns"], 1, "\"designed to stop their historic centres becoming theme parks\""),
        q("What has Venice started doing?", ["Banning all tours", "Charging day-trippers an entry fee on busy days", "Building new hotels", "Closing museums"], 1, "\"charging day-trippers an entry fee on busy days\""),
        q("Why did residents complain about short-term rentals?", ["They were too expensive for tourists.", "Rents were rising and neighbours kept changing.", "Hotels lost business.", "The buildings were damaged."], 1, "\"rising rents and neighbours who seemed to change every weekend\""),
        q("What do critics fear?", ["Travel becoming a luxury for the rich", "Too many local residents", "More pollution", "Cheaper hotels"], 0, "\"turning travel into a luxury for the rich\""),
        q("What is the writer's conclusion?", ["Tourism should be banned.", "Tourism should be managed.", "Cities should welcome everyone.", "Critics are right."], 1, "\"The challenge… is to manage tourism\""),
      ],
    },
    writing: "Du lịch thành phố lịch sử",
    speaking: "Giữ gìn công trình cổ",
  },
];
