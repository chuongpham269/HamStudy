import { q } from "../types";
import type { PathUnitContent } from "./types";

export const B1: PathUnitContent[] = [
  {
    order: 1,
    title: "Lời khuyên và nghĩa vụ",
    description: "Động từ khuyết thiếu: can, must, have to, should, had better. Nghe & đọc: VOA.",
    grammar: { reuse: "Động từ khuyết thiếu (can, must, should…)" },
    vocab: [
      ["advice", "lời khuyên", "Can I give you some advice?"],
      ["recommend", "khuyên, giới thiệu", "I recommend this book."],
      ["rule", "quy định", "You must follow the rules."],
      ["allowed", "được phép", "You aren't allowed to smoke here."],
      ["necessary", "cần thiết", "It isn't necessary to bring food."],
      ["sold out", "bán hết vé/hàng", "The concert sold out in an hour."],
      ["convention", "hội nghị, hội chợ chuyên đề", "We went to a comic convention."],
      ["patient", "kiên nhẫn", "You should be patient with beginners."],
      ["impatient", "thiếu kiên nhẫn", "Don't be impatient; it takes time."],
      ["growth", "sự phát triển", "Spring is a time of growth."],
    ],
    vocabQuestions: [
      q("There are no tickets left. The show is ___.", ["sold out", "allowed", "necessary", "patient"], 0, "sold out = bán hết."),
      q("\"You aren't ___ to use your phone in the exam.\"", ["allowed", "necessary", "recommend", "advice"], 0, "be allowed to = được phép."),
      q("Waiting calmly without getting angry means being ___.", ["impatient", "patient", "allowed", "careful"], 1, "patient = kiên nhẫn."),
      q("Chọn từ có nghĩa \"lời khuyên\" (không đếm được).", ["advice", "advise", "rule", "advices"], 0, "advice là danh từ không đếm được; advise là động từ."),
    ],
    listening: { voa: "lle2-24" },
    reading: { voa: "watching-grass-grow" },
  },
  {
    order: 2,
    title: "Nếu… thì…",
    description: "Câu điều kiện loại 0, 1, 2. Nghe & đọc: VOA.",
    grammar: { reuse: "Câu điều kiện loại 0, 1, 2" },
    vocab: [
      ["imagine", "tưởng tượng", "Imagine you could fly."],
      ["possible", "có thể xảy ra", "Is it possible to finish today?"],
      ["unlikely", "khó xảy ra", "It's unlikely that it will snow."],
      ["look like", "trông giống", "You look like your mother."],
      ["similar", "tương tự", "Our ideas are very similar."],
      ["coast", "bờ biển (vùng ven biển)", "They live on the coast."],
      ["shore", "bờ (biển, hồ)", "We walked along the shore."],
      ["situation", "tình huống", "What would you do in that situation?"],
      ["unless", "trừ khi", "I won't go unless you come with me."],
      ["choice", "sự lựa chọn", "If I had a choice, I'd live by the sea."],
    ],
    vocabQuestions: [
      q("\"I won't come ___ you invite me.\" (= if you don't invite me)", ["if", "unless", "when", "because"], 1, "unless = if … not."),
      q("Two things that are almost the same are ___.", ["similar", "unlikely", "possible", "different"], 0, "similar = tương tự."),
      q("It probably won't happen. It's ___.", ["possible", "likely", "unlikely", "certain"], 2, "unlikely = khó xảy ra."),
      q("Chọn từ có nghĩa \"tưởng tượng\".", ["imagine", "image", "situation", "choose"], 0, "imagine = tưởng tượng."),
    ],
    listening: { voa: "lle2-26" },
    reading: { voa: "beach-coast-shore" },
  },
  {
    order: 3,
    title: "Cụm động từ thường gặp",
    description: "Phrasal verbs: look after, give up, find out, set up… Nghe & đọc: VOA.",
    grammar: { reuse: "Cụm động từ (phrasal verbs)" },
    vocab: [
      ["give up", "từ bỏ", "Don't give up! You're nearly there."],
      ["find out", "tìm ra, phát hiện", "I found out the truth yesterday."],
      ["look after", "chăm sóc", "She looks after her little brother."],
      ["set up", "thành lập, dựng", "They set up a small business."],
      ["write down", "ghi lại", "Write down the new words."],
      ["join", "tham gia", "We joined the city bird count."],
      ["disappointed", "thất vọng", "I was disappointed with the result."],
      ["count", "đếm", "Count the birds you see."],
      ["sew", "may, khâu", "My grandmother sews her own clothes."],
      ["knit", "đan (len)", "She knitted a scarf for me."],
    ],
    vocabQuestions: [
      q("He stopped smoking last year. He ___ smoking.", ["gave up", "found out", "set up", "looked after"], 0, "give up = từ bỏ."),
      q("You make a sweater with wool and two long needles. You ___ it.", ["sew", "knit", "count", "write"], 1, "knit = đan."),
      q("Things didn't happen as she hoped. She felt ___.", ["excited", "disappointed", "patient", "proud"], 1, "disappointed = thất vọng."),
      q("Chọn cụm có nghĩa \"chăm sóc\".", ["look after", "look for", "look at", "look like"], 0, "look after = chăm sóc."),
    ],
    listening: { voa: "lle2-28" },
    reading: { voa: "sew-and-knit" },
  },
  {
    order: 4,
    title: "Mệnh đề quan hệ",
    description: "who, which, that, where, when, whose. Nghe & đọc: VOA.",
    grammar: { reuse: "Mệnh đề quan hệ (who, which, that, where, when)" },
    vocab: [
      ["inventor", "nhà phát minh", "The Wright brothers were inventors."],
      ["invention", "phát minh", "The airplane was a great invention."],
      ["engine", "động cơ", "The plane had a small engine."],
      ["prove", "chứng minh", "They proved that flight was possible."],
      ["experiment", "thí nghiệm", "They did many experiments."],
      ["flight", "chuyến bay, sự bay", "The first flight lasted 12 seconds."],
      ["power", "năng lực, sức mạnh", "What superpower would you choose?"],
      ["invisible", "vô hình", "I'd like to be invisible."],
      ["mistake", "lỗi sai", "Everyone makes mistakes."],
      ["human", "con người", "We're only human."],
    ],
    vocabQuestions: [
      q("A person who creates something new is an ___.", ["engine", "inventor", "experiment", "invention"], 1, "inventor = nhà phát minh."),
      q("If nobody can see you, you are ___.", ["visible", "invisible", "human", "powerful"], 1, "invisible = vô hình."),
      q("Scientists test their ideas with ___.", ["flights", "experiments", "mistakes", "powers"], 1, "experiment = thí nghiệm."),
      q("Chọn từ có nghĩa \"chứng minh\".", ["prove", "improve", "proof", "power"], 0, "prove (động từ) = chứng minh; proof là danh từ."),
    ],
    listening: { voa: "lle2-25" },
    reading: { voa: "wright-brothers" },
  },
  {
    order: 5,
    title: "Câu bị động",
    description: "Bị động ở hiện tại, quá khứ, hiện tại hoàn thành và với động từ khuyết thiếu. Đọc: VOA.",
    grammar: {
      md: `## Câu bị động (Passive voice)

Dùng khi **hành động / đối tượng chịu tác động** quan trọng hơn người làm, hoặc không biết ai làm.

**be + V3 (quá khứ phân từ)** — chia **be** theo thì:

- Hiện tại đơn: *Rice **is grown** in the Mekong Delta.*
- Quá khứ đơn: *The bridge **was built** in 1937.*
- Hiện tại hoàn thành: *The road **has been repaired**.*
- Tiếp diễn: *A new school **is being built**.*
- Với modal: *Phones **must be turned** off.*

**Người thực hiện** (nếu cần) dùng **by**: *The song was written **by** Trinh Cong Son.*

**Chuyển chủ động → bị động:**
*They **clean** the room every day.* → *The room **is cleaned** every day.*

> Chỉ động từ có tân ngữ mới chuyển sang bị động được: *arrive, happen, die* không có dạng bị động.`,
      questions: [
        q("English ___ all over the world.", ["speaks", "is spoken", "is speaking", "spoke"], 1, "Bị động hiện tại đơn: is + spoken."),
        q("The Golden Gate Bridge ___ in 1937.", ["opened", "was opened", "is opened", "has opened"], 1, "Bị động quá khứ: was opened."),
        q("My bike ___. I can't find it anywhere!", ["has stolen", "has been stolen", "is stealing", "stole"], 1, "Bị động hiện tại hoàn thành: has been stolen."),
        q("This form must ___ in black ink.", ["complete", "be completed", "completed", "being completed"], 1, "modal + be + V3."),
        q("Which verb CANNOT be passive?", ["build", "write", "happen", "repair"], 2, "happen không có tân ngữ nên không có bị động."),
        q("\"Someone painted the house last year.\" → The house ___ last year.", ["painted", "is painted", "was painted", "has painted"], 2, "Quá khứ đơn → was painted."),
      ],
    },
    vocab: [
      ["bridge", "cây cầu", "The bridge crosses the river."],
      ["construction", "sự xây dựng", "Construction started in 1933."],
      ["design", "thiết kế", "The bridge was designed by an engineer."],
      ["engineer", "kỹ sư", "My uncle is a civil engineer."],
      ["material", "vật liệu", "Steel is a strong material."],
      ["repair", "sửa chữa", "The road is being repaired."],
      ["produce", "sản xuất", "Coffee is produced in the Central Highlands."],
      ["export", "xuất khẩu", "Vietnam exports a lot of rice."],
      ["factory", "nhà máy", "The phones are made in a factory."],
      ["process", "quy trình", "Making silk is a long process."],
    ],
    vocabQuestions: [
      q("A person who designs bridges and machines is an ___.", ["engineer", "inventor", "artist", "builder"], 0, "engineer = kỹ sư."),
      q("Selling goods to other countries = ___.", ["import", "export", "produce", "repair"], 1, "export = xuất khẩu."),
      q("Wood, steel and glass are building ___.", ["processes", "materials", "factories", "designs"], 1, "material = vật liệu."),
      q("Chọn từ có nghĩa \"sự xây dựng\".", ["construction", "instruction", "production", "destruction"], 0, "construction = sự xây dựng."),
    ],
    listening: {
      title: "How coffee is made",
      lines: [
        "Guide: Welcome to our coffee farm in Buon Ma Thuot. This farm was started by my grandfather in 1975.",
        "Visitor: How much coffee is produced here every year?",
        "Guide: About twenty tonnes. The coffee cherries are picked by hand from November to January.",
        "Visitor: By hand? That sounds like hard work.",
        "Guide: It is. After picking, the cherries are dried in the sun for about three weeks. Then the beans are taken out.",
        "Visitor: And are they roasted here too?",
        "Guide: Some of them. Most of our beans are sold to a big company and exported to Europe and Japan. A small amount is roasted here and sold in our café.",
        "Visitor: Can I try some?",
        "Guide: Of course. A cup is being made for you right now.",
      ],
      questions: [
        q("When was the farm started?", ["In 1957", "In 1975", "In 1995", "Last year"], 1, "\"This farm was started by my grandfather in 1975.\""),
        q("How are the coffee cherries picked?", ["By machine", "By hand", "By the visitors", "They fall from the trees."], 1, "\"picked by hand\""),
        q("How long are the cherries dried?", ["Three days", "One week", "About three weeks", "Three months"], 2, "\"dried in the sun for about three weeks\""),
        q("What happens to most of the beans?", ["They are roasted on the farm.", "They are sold in the café.", "They are sold to a company and exported.", "They are thrown away."], 2, "\"Most of our beans are sold to a big company and exported…\""),
      ],
    },
    reading: { voa: "golden-gate-bridge" },
  },
  {
    order: 6,
    title: "Câu tường thuật",
    description: "Thuật lại lời nói: say/tell, lùi thì, câu hỏi và mệnh lệnh gián tiếp. Nghe & đọc: VOA.",
    grammar: {
      md: `## Câu tường thuật (Reported speech)

Thuật lại lời người khác, thường **lùi thì** một bậc khi động từ tường thuật ở quá khứ (*said, told*).

- Hiện tại đơn → quá khứ đơn: *"I **am** tired."* → *She said she **was** tired.*
- Hiện tại tiếp diễn → quá khứ tiếp diễn: *"I'm **working**."* → *He said he **was working**.*
- Quá khứ / hiện tại hoàn thành → quá khứ hoàn thành: *"I **saw** it."* → *He said he **had seen** it.*
- will → **would**, can → **could**, must → **had to**.

**say** và **tell**: *She **said** (that)…* · *She **told me** (that)…* (tell cần tân ngữ chỉ người).

**Đổi từ chỉ thời gian/nơi chốn:** today → that day, tomorrow → the next day, here → there.

**Câu hỏi:** *"Where **do you live**?"* → *He asked where **I lived**.* (không đảo ngữ) · Yes/No: *She asked **if/whether** I was OK.*

**Mệnh lệnh / yêu cầu:** *"Sit down."* → *He **told me to sit** down.* · *"Don't be late."* → *She told us **not to be** late.*`,
      questions: [
        q("\"I'm hungry,\" Nam said. → Nam said he ___ hungry.", ["is", "was", "has been", "will be"], 1, "Lùi thì: am → was."),
        q("She ___ me that she would call later.", ["said", "told", "asked", "spoke"], 1, "tell + người."),
        q("\"Where do you work?\" → He asked me where ___.", ["do I work", "I worked", "did I work", "I work"], 1, "Câu hỏi gián tiếp không đảo ngữ, lùi thì."),
        q("\"Don't touch it!\" → The guide told us ___ it.", ["don't touch", "not touch", "not to touch", "to not touching"], 2, "told + O + not to V."),
        q("\"I will help you tomorrow.\" → He said he ___ help me the next day.", ["will", "would", "can", "is going"], 1, "will → would."),
        q("\"Are you ready?\" → She asked ___ I was ready.", ["that", "what", "if", "do"], 2, "Câu hỏi Yes/No → if/whether."),
      ],
    },
    vocab: [
      ["instructions", "hướng dẫn, chỉ thị", "She gave us clear instructions."],
      ["interview", "phỏng vấn", "We interviewed people at the show."],
      ["report", "đưa tin, báo cáo", "The reporter reported on the car show."],
      ["boss", "sếp", "My boss told me to finish early."],
      ["exact", "chính xác", "Those were her exact words."],
      ["explain", "giải thích", "He explained why he was late."],
      ["claim", "khẳng định, cho rằng", "He claimed he had never been there."],
      ["tradition", "truyền thống", "Giving gifts is a Christmas tradition."],
      ["celebration", "lễ kỷ niệm", "The celebration lasted three days."],
      ["custom", "phong tục", "It's a local custom to remove your shoes."],
    ],
    vocabQuestions: [
      q("\"Those were her ___ words\" — she said exactly that.", ["exact", "correct", "real", "full"], 0, "exact = chính xác."),
      q("The person who manages your work is your ___.", ["boss", "customer", "colleague", "reporter"], 0, "boss = sếp."),
      q("He said he was innocent, but nobody believed his ___.", ["claim", "custom", "celebration", "instruction"], 0, "claim = lời khẳng định."),
      q("Chọn từ có nghĩa \"phong tục\".", ["custom", "costume", "customer", "tradition"], 0, "custom = phong tục (costume = trang phục)."),
    ],
    listening: { voa: "lle2-20" },
    reading: { voa: "christmas-history" },
    writing: "Một công trình nổi tiếng nên đến thăm",
    speaking: "Nơi bạn muốn giới thiệu cho du khách",
  },
];
