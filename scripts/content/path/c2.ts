import { q } from "../types";
import type { PathUnitContent } from "./types";

// C2 (Thành thạo). Original texts and dialogues written for this app; the
// listening dialogues are read aloud by the browser.
export const C2: PathUnitContent[] = [
  {
    order: 1,
    title: "Điều kiện đảo ngữ và giả định nâng cao",
    description: "Were it not for…, Had I known…, Should you…, But for…, as if + quá khứ, It's high time…",
    grammar: {
      md: `## Câu điều kiện đảo ngữ (bỏ *if*)

Trong văn trang trọng, có thể **bỏ *if*** và **đảo trợ động từ** lên đầu mệnh đề điều kiện.

- **Loại 1 – Should**: ***Should you need** any help, call me.* (= If you need…)
- **Loại 2 – Were**: ***Were I** in your position, I would resign.* · ***Were she to** accept, we'd be delighted.*
- **Loại 3 – Had**: ***Had I known** about the traffic, I would have left earlier.*
- Phủ định: ***Had he not** warned us, we would have been caught.* (không viết *Hadn't he…*)

## Nhờ có / nếu không có

- ***Were it not for** your help, I would fail.* (hiện tại)
- ***Had it not been for** the rain, the match would have finished.* (quá khứ)
- ***But for** his advice, I would have made a terrible mistake.* (= nếu không có)

## Giả định (unreal) sau một số cụm

- ***It's (high) time** we **left**.* → quá khứ đơn, nghĩa hiện tại: "đã đến lúc".
- ***I'd rather** you **didn't** smoke here.* (muốn người khác làm gì)
- *He talks **as if / as though** he **knew** everything.* (thực tế không biết)
- ***Suppose / Supposing** you **lost** your job, what would you do?*

> Mệnh đề chính vẫn theo đúng loại điều kiện: *Had I known… → **would have** V3*.`,
      questions: [
        q("___ you require further information, please do not hesitate to contact us.", ["If", "Should", "Were", "Had"], 1, "Điều kiện loại 1 đảo ngữ: Should + S + V."),
        q("___ I known the truth, I would never have agreed.", ["Have", "Should", "Had", "Were"], 2, "Loại 3 đảo ngữ: Had + S + V3."),
        q("___ for the lifeguard, the boy would have drowned.", ["Had it not been", "Were it not", "Should it not be", "If it were not"], 0, "Quá khứ: Had it not been for…"),
        q("It's high time the government ___ action on housing.", ["takes", "took", "will take", "has taken"], 1, "It's high time + S + quá khứ đơn."),
        q("He behaves as though he ___ the boss, but he's just an intern.", ["is", "were", "has been", "will be"], 1, "as though + quá khứ (giả định trái thực tế)."),
        q("___ his support, the company would have gone bankrupt.", ["But for", "Except", "Unless", "Without that"], 0, "But for + danh từ = nếu không có."),
      ],
    },
    vocab: [
      ["contingency", "tình huống bất ngờ, phương án dự phòng", "We need a contingency plan in case the supplier fails."],
      ["hindsight", "sự nhìn lại (sau khi sự việc xảy ra)", "In hindsight, we should have sold the house earlier."],
      ["foresee", "thấy trước, lường trước", "No one could have foreseen the crisis."],
      ["avert", "ngăn chặn, tránh được", "Quick thinking averted a disaster."],
      ["precarious", "bấp bênh, không ổn định", "Many freelancers live in a precarious financial situation."],
      ["prudent", "thận trọng, khôn ngoan", "It would be prudent to save some money."],
      ["ramification", "hệ quả (thường phức tạp)", "The decision had serious ramifications."],
      ["inadvertently", "vô tình, sơ ý", "She inadvertently deleted the file."],
      ["mitigate", "giảm nhẹ", "Measures were taken to mitigate the risk."],
      ["unforeseen", "không lường trước được", "Due to unforeseen circumstances, the event was cancelled."],
    ],
    vocabQuestions: [
      q("Looking back at an event with the knowledge you have now is ___.", ["foresight", "hindsight", "insight", "oversight"], 1, "hindsight = nhìn lại sau khi sự việc xảy ra."),
      q("A plan prepared in case something goes wrong is a ___ plan.", ["precarious", "contingency", "prudent", "ramification"], 1, "contingency plan = phương án dự phòng."),
      q("To make something less severe is to ___ it.", ["avert", "mitigate", "foresee", "aggravate"], 1, "mitigate = giảm nhẹ."),
      q("Chọn từ có nghĩa \"vô tình, sơ ý\".", ["deliberately", "inadvertently", "prudently", "precariously"], 1, "inadvertently = vô tình."),
    ],
    listening: {
      title: "A near miss at sea",
      lines: [
        "Host: Captain Reyes, your crew survived a storm that sank two other vessels. What made the difference?",
        "Captain: Preparation, mostly. Had we not checked the forecast three times that morning, we would have sailed straight into it.",
        "Host: But you did sail into it in the end.",
        "Captain: We did. The storm changed direction — something no one could have foreseen. Were it not for our contingency plan, I doubt we'd be talking now.",
        "Host: What was the plan?",
        "Captain: Should the engine fail, we would drop a sea anchor and wait. And that is exactly what happened. The engine cut out at midnight.",
        "Host: Were you afraid?",
        "Captain: Terrified. But it's high time people stopped thinking captains don't feel fear. The point is to act as though you were calm, so the crew stays calm.",
        "Host: Any regrets?",
        "Captain: In hindsight, I'd rather we had turned back an hour earlier. But for the crew's discipline, a precarious situation could easily have become a tragedy.",
      ],
      questions: [
        q("Why did the crew avoid sailing straight into the storm at first?", ["They had a new engine.", "They had checked the forecast carefully.", "Another ship warned them.", "They stayed in port."], 1, "\"Had we not checked the forecast three times…\""),
        q("What could no one have foreseen?", ["The engine failure", "The storm changing direction", "The number of crew", "The rescue"], 1, "\"The storm changed direction — something no one could have foreseen.\""),
        q("What was the contingency plan if the engine failed?", ["Call for a helicopter", "Drop a sea anchor and wait", "Swim to shore", "Use the sails"], 1, "\"Should the engine fail, we would drop a sea anchor and wait.\""),
        q("What does the captain say about fear?", ["Captains never feel fear.", "A captain should appear calm so the crew stays calm.", "Fear helped him steer.", "He hid in the cabin."], 1, "\"act as though you were calm, so the crew stays calm\""),
        q("What does the captain regret?", ["Going to sea at all", "Not turning back an hour earlier", "Choosing the wrong crew", "Losing the boat"], 1, "\"I'd rather we had turned back an hour earlier.\""),
      ],
    },
    reading: {
      title: "The day the internet nearly broke",
      paragraphs: [
        "In 2024, a software engineer working in his spare time noticed that a routine login on his computer was taking half a second longer than usual. Few people would have given such a trivial delay a second thought. Had he ignored it, however, a backdoor hidden in a widely used piece of open-source software might have spread to millions of servers around the world.",
        "The malicious code had been inserted patiently, over two years, by someone who had gained the trust of the project's exhausted volunteer maintainer. Were it not for the engineer's curiosity, the attack would very probably have gone unnoticed until it was far too late to avert.",
        "The episode exposed a precarious reality: much of the digital infrastructure on which banks, hospitals and governments rely is maintained by a handful of unpaid enthusiasts. Should one of them burn out, or be manipulated, the ramifications could be global.",
        "In hindsight, security experts argue, it is high time that the companies profiting from free software contributed to its upkeep. Funding alone will not mitigate every risk, but it would make it far less likely that the safety of the internet depends on one person deciding that half a second is worth investigating.",
      ],
      questions: [
        q("What first made the engineer suspicious?", ["An error message", "A login taking slightly longer than usual", "A warning from his bank", "A virus scan"], 1, "\"a routine login… was taking half a second longer than usual\""),
        q("How was the malicious code inserted?", ["Through a sudden hacking attack", "Gradually, by someone who gained the maintainer's trust", "By the engineer himself", "By a government agency"], 1, "\"inserted patiently, over two years, by someone who had gained the trust…\""),
        q("What \"precarious reality\" did the episode expose?", ["Banks have weak passwords.", "Critical software is maintained by a few unpaid volunteers.", "Governments ban open-source software.", "Hospitals do not use computers."], 1, "\"maintained by a handful of unpaid enthusiasts\""),
        q("What do security experts recommend?", ["Stopping the use of free software", "Companies that profit from free software should help fund it", "Arresting all maintainers", "Making logins faster"], 1, "\"companies profiting from free software contributed to its upkeep\""),
        q("The word \"ramifications\" in paragraph 3 is closest in meaning to ___.", ["benefits", "consequences", "branches of a tree", "solutions"], 1, "ramifications = hệ quả."),
      ],
    },
  },
  {
    order: 2,
    title: "Danh từ hóa và văn phong học thuật",
    description: "Biến động từ/tính từ thành danh từ, chuỗi danh từ, văn khách quan và súc tích.",
    grammar: {
      md: `## Danh từ hóa (Nominalisation)

Văn học thuật và báo chí trang trọng thường **diễn đạt hành động bằng danh từ** thay vì động từ, giúp câu **khách quan, cô đọng** hơn.

- Văn nói: *Prices **rose** sharply, which **worried** investors.*
  → Học thuật: *The sharp **rise** in prices **caused concern** among investors.*
- Văn nói: *Because the government **failed** to act…*
  → Học thuật: *The government's **failure** to act…*
- Văn nói: *If we **analyse** the data carefully…*
  → Học thuật: *Careful **analysis** of the data…*

**Cách làm**
- Động từ → danh từ: *decide → decision, fail → failure, grow → growth, reduce → reduction, emerge → emergence*.
- Tính từ → danh từ: *able → ability, scarce → scarcity, reluctant → reluctance, relevant → relevance*.
- Người thực hiện thường chuyển thành **sở hữu** hoặc **of**: *the **government's** decision / the decision **of the board***.
- Trạng từ → tính từ: *grew **rapidly** → **rapid** growth*.

**Đi kèm động từ "nhẹ"**: *make a decision, carry out an investigation, bring about a change, give rise to, lead to, result in*.

> Đừng lạm dụng: quá nhiều danh từ nối nhau (*the government housing policy reform proposal*) khiến câu khó đọc.`,
      questions: [
        q("\"The company expanded rapidly\" → The company's ___ expansion.", ["rapidly", "rapid", "rapidity", "rapidness of"], 1, "Trạng từ → tính từ đứng trước danh từ."),
        q("The ___ of clean water is a major problem in the region.", ["scarce", "scarcely", "scarcity", "scarcing"], 2, "scarce (adj) → scarcity (n)."),
        q("The investigation was ___ out by an independent body.", ["made", "done", "carried", "given"], 2, "carry out an investigation."),
        q("Their ___ to compromise led to the collapse of the talks.", ["reluctant", "reluctance", "reluctantly", "reluct"], 1, "reluctant → reluctance."),
        q("Which sentence is the most academic in style?", ["Lots of people moved to cities, so cities got bigger.", "The mass migration to urban areas resulted in rapid urban growth.", "People moved to cities and they grew fast.", "Cities got big because people went there."], 1, "Dùng danh từ hóa: migration, growth; động từ nối: resulted in."),
        q("The new law gave ___ to widespread protests.", ["rise", "raise", "arise", "rising"], 0, "give rise to = gây ra."),
      ],
    },
    vocab: [
      ["proliferation", "sự gia tăng nhanh, lan tràn", "the proliferation of fake news online"],
      ["deterioration", "sự xuống cấp", "a deterioration in air quality"],
      ["implementation", "sự thực thi", "the implementation of the new policy"],
      ["disparity", "sự chênh lệch", "the disparity between rich and poor"],
      ["consolidation", "sự củng cố, hợp nhất", "a period of consolidation after rapid growth"],
      ["attribution", "sự quy cho (nguyên nhân)", "the attribution of the decline to climate change"],
      ["exacerbate", "làm trầm trọng thêm", "The drought exacerbated food shortages."],
      ["empirical", "dựa trên thực nghiệm", "There is little empirical evidence for the claim."],
      ["paradigm", "mô hình, hệ tư tưởng", "a paradigm shift in medicine"],
      ["salient", "nổi bật, quan trọng nhất", "the salient points of the report"],
    ],
    vocabQuestions: [
      q("A difference or inequality between groups is a ___.", ["paradigm", "disparity", "consolidation", "proliferation"], 1, "disparity = sự chênh lệch."),
      q("To make a bad situation worse is to ___ it.", ["exacerbate", "consolidate", "implement", "attribute"], 0, "exacerbate = làm trầm trọng thêm."),
      q("Evidence based on observation or experiment is ___ evidence.", ["salient", "empirical", "theoretical", "anecdotal"], 1, "empirical = thực nghiệm."),
      q("Chọn từ có nghĩa \"sự gia tăng nhanh, lan tràn\".", ["deterioration", "implementation", "proliferation", "attribution"], 2, "proliferation."),
    ],
    listening: {
      title: "A lecture on urban heat",
      lines: [
        "Lecturer: Good morning. Today's topic is the urban heat island effect — the tendency of cities to be significantly warmer than the surrounding countryside.",
        "Lecturer: The salient cause is the replacement of vegetation with concrete and asphalt, which absorb heat during the day and release it at night.",
        "Lecturer: Empirical studies show disparities of up to seven degrees between city centres and nearby rural areas on summer evenings.",
        "Student: Is the effect getting worse?",
        "Lecturer: It is. The proliferation of air conditioning exacerbates the problem, since the units pump hot air into the streets. It's a vicious circle.",
        "Lecturer: The consequences are not evenly shared, either. Poorer neighbourhoods, with fewer trees and parks, tend to suffer the greatest deterioration in summer living conditions.",
        "Student: So what can cities actually do?",
        "Lecturer: The implementation of green roofs, reflective paving and urban forests has produced measurable reductions in temperature. But the real paradigm shift is treating shade as essential infrastructure, not as decoration.",
      ],
      questions: [
        q("What is the urban heat island effect?", ["Cities being cooler at night", "Cities being significantly warmer than the countryside", "Islands near cities heating up", "Rural areas getting hotter"], 1, "\"cities to be significantly warmer than the surrounding countryside\""),
        q("What is the main cause, according to the lecturer?", ["Too many cars", "Replacing vegetation with concrete and asphalt", "Factories", "Global winds"], 1, "\"The salient cause is the replacement of vegetation with concrete and asphalt\""),
        q("Why does air conditioning make things worse?", ["It uses too much water.", "It pumps hot air into the streets.", "It is too expensive.", "It breaks down in summer."], 1, "\"the units pump hot air into the streets\""),
        q("Who suffers most?", ["People in rural areas", "Poorer neighbourhoods with fewer trees", "Office workers", "Tourists"], 1, "\"Poorer neighbourhoods, with fewer trees and parks…\""),
        q("What is the \"real paradigm shift\" the lecturer mentions?", ["Banning cars", "Treating shade as essential infrastructure", "Moving people to the countryside", "Building taller towers"], 1, "\"treating shade as essential infrastructure, not as decoration\""),
      ],
    },
    reading: {
      title: "The paradox of choice",
      paragraphs: [
        "The assumption that greater choice leads to greater satisfaction is deeply embedded in modern consumer culture. The proliferation of options — forty varieties of jam, hundreds of streaming channels, thousands of potential partners on dating apps — is generally presented as an unqualified good.",
        "A growing body of empirical research, however, suggests otherwise. In a frequently cited experiment, shoppers offered six types of jam were considerably more likely to make a purchase than those offered twenty-four. The researchers' attribution of this difference to \"choice overload\" gave rise to a lively academic debate.",
        "Subsequent attempts at replication have produced mixed results, and the salient conclusion is now more nuanced: an abundance of options becomes a burden chiefly when choices are difficult to compare, when the decision carries high stakes, or when people lack clear preferences.",
        "The practical implications are nonetheless significant. The deliberate reduction of options, through sensible defaults or expert recommendations, may lead not to a deterioration in freedom but to an improvement in well-being.",
      ],
      questions: [
        q("What assumption does the text challenge?", ["That jam is popular", "That more choice always leads to more satisfaction", "That shopping is enjoyable", "That dating apps are dangerous"], 1, "\"The assumption that greater choice leads to greater satisfaction…\""),
        q("What did the jam experiment find?", ["More varieties led to more sales.", "Shoppers offered fewer varieties were more likely to buy.", "Nobody bought any jam.", "Shoppers preferred expensive jam."], 1, "\"shoppers offered six types… were considerably more likely to make a purchase\""),
        q("What happened when researchers tried to repeat the experiment?", ["They got exactly the same results.", "The results were mixed.", "The experiment was banned.", "No one tried."], 1, "\"Subsequent attempts at replication have produced mixed results\""),
        q("According to paragraph 3, when is choice most likely to be a burden?", ["Always", "When choices are hard to compare or the stakes are high", "Only when buying food", "When people are in a hurry"], 1, "\"when choices are difficult to compare, when the decision carries high stakes…\""),
        q("The phrase \"gave rise to\" in paragraph 2 means ___.", ["ended", "caused", "prevented", "ignored"], 1, "give rise to = gây ra, dẫn đến."),
      ],
    },
  },
  {
    order: 3,
    title: "Thành ngữ và cụm cố định",
    description: "Thành ngữ thông dụng, collocation mạnh, cách dùng đúng ngữ cảnh và sắc thái.",
    grammar: {
      md: `## Thành ngữ (Idioms) ở trình độ C2

Người bản ngữ dùng thành ngữ **tự nhiên, đúng ngữ cảnh**. Ở C2, điều quan trọng là **sắc thái** và **mức độ trang trọng**.

**Khó khăn và rủi ro**
- *be **in hot water*** – gặp rắc rối · *be **between a rock and a hard place*** – tiến thoái lưỡng nan
- *a **double-edged sword*** – con dao hai lưỡi · ***skate on thin ice*** – liều lĩnh

**Thay đổi và quyết định**
- ***bite the bullet*** – cắn răng chấp nhận · ***cross that bridge when we come to it*** – việc đến đâu tính đến đó
- ***go back to the drawing board*** – làm lại từ đầu · ***turn over a new leaf*** – làm lại cuộc đời

**Đánh giá**
- ***the tip of the iceberg*** – phần nổi của tảng băng · ***a far cry from*** – khác xa
- ***by and large*** – nhìn chung · ***to all intents and purposes*** – về thực chất

## Collocation mạnh
- ***bitterly** disappointed*, ***deeply** offended*, ***highly** unlikely*, ***fully** aware*
- ***pose** a threat*, ***reach** a consensus*, ***wield** power*, ***harbour** doubts*

> Thành ngữ **cố định**: không đổi từ (*~~bite the knife~~*). Phần lớn mang sắc thái thân mật — tránh trong văn học thuật.`,
      questions: [
        q("After the prototype failed, the engineers had to go back to the ___ board.", ["drawing", "writing", "black", "planning"], 0, "go back to the drawing board = làm lại từ đầu."),
        q("Social media is a double-___ sword: it connects people but spreads misinformation.", ["sided", "edged", "bladed", "handed"], 1, "a double-edged sword."),
        q("The scandal that was reported is just the tip of the ___.", ["mountain", "iceberg", "spear", "story"], 1, "the tip of the iceberg."),
        q("I was ___ disappointed by the decision.", ["bitterly", "strongly", "heavily", "deeply hurt"], 0, "Collocation: bitterly disappointed."),
        q("Several experts ___ serious doubts about the study's methods.", ["make", "harbour", "do", "take"], 1, "harbour doubts = mang trong lòng sự nghi ngờ."),
        q("Which idiom is LEAST suitable for an academic essay?", ["by and large", "to a large extent", "bite the bullet", "on the whole"], 2, "bite the bullet mang sắc thái thân mật."),
      ],
    },
    vocab: [
      ["a far cry from", "khác xa với", "The hotel was a far cry from the photos online."],
      ["by and large", "nhìn chung", "By and large, the project was a success."],
      ["in hot water", "gặp rắc rối", "He's in hot water with his boss."],
      ["bite the bullet", "cắn răng chấp nhận", "We'll have to bite the bullet and pay."],
      ["skate on thin ice", "liều lĩnh, làm điều rủi ro", "You're skating on thin ice by missing deadlines."],
      ["turn over a new leaf", "làm lại cuộc đời, thay đổi tốt hơn", "After prison, he turned over a new leaf."],
      ["pose a threat", "gây ra mối đe dọa", "Rising sea levels pose a threat to coastal cities."],
      ["reach a consensus", "đạt được đồng thuận", "The committee failed to reach a consensus."],
      ["wield power", "nắm giữ, sử dụng quyền lực", "Tech companies wield enormous power."],
      ["to all intents and purposes", "về thực chất", "To all intents and purposes, the deal is done."],
    ],
    vocabQuestions: [
      q("\"The new version is very different from (and worse than) the old one.\" → It is ___ the old one.", ["a far cry from", "by and large", "in hot water", "the tip of"], 0, "a far cry from = khác xa."),
      q("To accept something unpleasant that cannot be avoided is to ___.", ["turn over a new leaf", "bite the bullet", "wield power", "pose a threat"], 1, "bite the bullet."),
      q("When all members of a group finally agree, they ___.", ["reach a consensus", "harbour doubts", "skate on thin ice", "pose a threat"], 0, "reach a consensus."),
      q("Chọn cụm có nghĩa \"về thực chất\".", ["by and large", "to all intents and purposes", "in hot water", "a far cry from"], 1, "to all intents and purposes."),
    ],
    listening: {
      title: "Two colleagues and a failed launch",
      lines: [
        "Maya: So, how bad is it? I heard the launch was a disaster.",
        "Tom: By and large, the product works. But the app crashed for half our users on day one. Management is not happy — I'm in hot water, to be honest.",
        "Maya: Was it really your fault?",
        "Tom: Partly. We skipped some testing to hit the deadline. I knew we were skating on thin ice, but the pressure was enormous.",
        "Maya: And now?",
        "Tom: We're going back to the drawing board on the login system. And I'll have to bite the bullet and explain everything at Friday's meeting.",
        "Maya: Look, the crash reports are probably just the tip of the iceberg. You'll want to find every weakness before they find you.",
        "Tom: Fair point. Honestly, this is a far cry from what I promised the board six months ago.",
        "Maya: Everyone's had a bad launch. What matters is how you handle it.",
      ],
      questions: [
        q("What went wrong with the launch?", ["The product was too expensive.", "The app crashed for half the users on the first day.", "Nobody downloaded it.", "It launched late."], 1, "\"the app crashed for half our users on day one\""),
        q("Why does Tom say he is \"in hot water\"?", ["He is on holiday.", "Management is unhappy with him.", "He spilled coffee.", "He was promoted."], 1, "\"Management is not happy — I'm in hot water\""),
        q("Why were they \"skating on thin ice\"?", ["They skipped some testing to meet the deadline.", "They hired too many people.", "They ignored customers.", "They copied a competitor."], 0, "\"We skipped some testing to hit the deadline.\""),
        q("What does Maya mean by \"the tip of the iceberg\"?", ["The problems are already solved.", "There are probably more problems they haven't seen yet.", "The weather is cold.", "The crash was very small."], 1, "the tip of the iceberg = phần nổi, còn nhiều vấn đề ẩn."),
        q("What will Tom do on Friday?", ["Resign", "Explain everything at the meeting", "Launch a new app", "Go on holiday"], 1, "\"bite the bullet and explain everything at Friday's meeting\""),
      ],
    },
    reading: {
      title: "Why idioms are hard to translate",
      paragraphs: [
        "Every language is littered with expressions whose meaning cannot be deduced from their individual words. An English speaker who says it is \"raining cats and dogs\" is not, to all intents and purposes, talking about animals at all. Such idioms pose a threat to learners and translators alike.",
        "The difficulty is not merely one of vocabulary. Idioms are rooted in culture, history and shared experience. The French equivalent of \"to bite the bullet\" refers not to battlefield surgery but to swallowing a grass snake, while a Vietnamese speaker might describe a hopeless effort as carrying water in a basket. A literal translation is, more often than not, a far cry from the intended meaning.",
        "Machine translation has improved dramatically, yet idioms remain one of its weakest points. Systems trained on vast quantities of text can often recognise a common idiom, but they struggle with creative variations, puns and expressions that have only recently entered the language.",
        "By and large, linguists agree that idioms are best learned in context rather than from lists. Hearing an expression used naturally, several times, by different speakers, allows a learner to absorb not just its meaning but its tone: whether it is playful or serious, polite or rude, current or old-fashioned.",
      ],
      questions: [
        q("What makes idioms difficult, according to paragraph 1?", ["They are very long.", "Their meaning cannot be worked out from the individual words.", "They are only used by children.", "They change every year."], 1, "\"whose meaning cannot be deduced from their individual words\""),
        q("Why does the writer mention French and Vietnamese expressions?", ["To show idioms are the same everywhere", "To show idioms are rooted in different cultures", "To criticise French", "To teach cooking"], 1, "Ví dụ minh họa idioms gắn với văn hóa khác nhau."),
        q("Where does machine translation struggle most?", ["With numbers", "With creative variations, puns and new expressions", "With grammar", "With short sentences"], 1, "\"they struggle with creative variations, puns and expressions that have only recently entered the language\""),
        q("How do linguists suggest learning idioms?", ["From long lists", "In context, hearing them used naturally", "By translating word for word", "By avoiding them"], 1, "\"idioms are best learned in context rather than from lists\""),
        q("The phrase \"a far cry from\" in paragraph 2 means ___.", ["very similar to", "very different from", "louder than", "far away from"], 1, "a far cry from = khác xa."),
      ],
    },
  },
  {
    order: 4,
    title: "Rào đón và thể hiện lập trường",
    description: "Hedging (arguably, tend to, appear to), boosting (undeniably, clearly), sắc thái của động từ khuyết thiếu.",
    grammar: {
      md: `## Rào đón (Hedging) và nhấn mạnh (Boosting)

Người viết C2 **điều chỉnh mức độ chắc chắn** cho phù hợp với bằng chứng, thay vì khẳng định tuyệt đối.

**Rào đón (giảm độ chắc chắn)**
- Động từ: *seem, appear, **tend to**, suggest, indicate*: *The results **appear to indicate** a link.*
- Trạng từ: ***arguably**, presumably, **seemingly**, to some extent, in part*
- Khuyết thiếu: ***may / might / could*** *be a factor*
- Cấu trúc bị động khách quan: ***It could be argued that…**, **It is widely believed that…***
- Giới hạn phạm vi: ***in most cases**, **under certain conditions**, **as far as we know***

**Nhấn mạnh (tăng độ chắc chắn)**
- ***undeniably, clearly, without doubt, it is evident that, there is little doubt that***
- Dùng khi bằng chứng mạnh — lạm dụng sẽ khiến bài viết thiếu thuyết phục.

**Thể hiện lập trường (stance)**
- ***Admittedly,** the sample was small.* (thừa nhận điểm yếu)
- ***Surprisingly / Regrettably / Predictably,** …* (thái độ người viết)

> So sánh: *Social media **causes** depression.* (quá mạnh) → *Heavy social media use **may contribute to** depression **in some adolescents**.* (chính xác hơn)`,
      questions: [
        q("Which sentence is most appropriately hedged?", ["Coffee causes cancer.", "Coffee definitely prevents cancer.", "High coffee consumption may be associated with a slightly lower risk of some cancers.", "Everyone knows coffee is healthy."], 2, "Dùng may, associated with, slightly, some → rào đón hợp lý."),
        q("Younger voters ___ to support environmental policies more strongly.", ["tend", "tending", "are tend", "tends"], 0, "Chủ ngữ số nhiều + tend to V."),
        q("___, the study had several limitations, but its findings remain valuable.", ["Undeniably", "Admittedly", "Consequently", "Similarly"], 1, "Admittedly = phải thừa nhận rằng (nhượng bộ)."),
        q("It ___ argued that tourism does more harm than good.", ["could be", "could", "is arguing", "can argue"], 0, "It could be argued that… (bị động khách quan)."),
        q("The data ___ that the treatment is effective, though more trials are needed.", ["proves", "suggests", "insists", "guarantees"], 1, "suggests = gợi ý (rào đón), proves quá mạnh."),
        q("Which word is a BOOSTER, not a hedge?", ["arguably", "presumably", "undeniably", "seemingly"], 2, "undeniably = không thể chối cãi → tăng độ chắc chắn."),
      ],
    },
    vocab: [
      ["tentative", "tạm thời, chưa chắc chắn", "We reached a tentative agreement."],
      ["inconclusive", "không đi đến kết luận", "The results of the trial were inconclusive."],
      ["corroborate", "chứng thực, xác nhận", "Witnesses corroborated his story."],
      ["plausible", "hợp lý, nghe có vẻ đúng", "It's a plausible explanation."],
      ["caveat", "lời cảnh báo, điều kiện kèm theo", "One caveat: the data is from 2019."],
      ["overstate", "phóng đại", "The benefits have been overstated."],
      ["nuanced", "nhiều sắc thái, tinh tế", "She offered a nuanced view of the issue."],
      ["speculative", "mang tính suy đoán", "These figures are purely speculative."],
      ["substantiate", "chứng minh (bằng bằng chứng)", "He could not substantiate his claims."],
      ["contentious", "gây tranh cãi", "Immigration remains a contentious issue."],
    ],
    vocabQuestions: [
      q("Results that do not lead to a firm conclusion are ___.", ["corroborated", "inconclusive", "plausible", "nuanced"], 1, "inconclusive."),
      q("To provide evidence that supports a statement is to ___ it.", ["overstate", "substantiate", "speculate", "caveat"], 1, "substantiate = chứng minh."),
      q("A warning or condition added to a statement is a ___.", ["caveat", "consensus", "paradigm", "milestone"], 0, "caveat."),
      q("Chọn từ có nghĩa \"gây tranh cãi\".", ["tentative", "contentious", "plausible", "nuanced"], 1, "contentious."),
    ],
    listening: {
      title: "Radio interview: does screen time harm children?",
      lines: [
        "Presenter: Dr Okafor, parents hear constantly that screens are damaging their children's brains. Is that true?",
        "Doctor: I'd be cautious about statements like that. The evidence is, frankly, inconclusive. Some studies suggest a modest link between heavy screen use and poorer sleep, but the effects tend to be small.",
        "Presenter: Small? Many headlines say the opposite.",
        "Doctor: The risks have arguably been overstated. Admittedly, there are children for whom gaming becomes a genuine problem. But for most, what they do on a screen matters far more than how long they spend on it.",
        "Presenter: So a video call with grandparents isn't the same as scrolling social media at midnight.",
        "Doctor: Exactly. And there's an important caveat: most research measures correlation, not cause. It's plausible that unhappy children use screens more, rather than screens making them unhappy.",
        "Presenter: What would you tell parents, then?",
        "Doctor: Protect sleep, talk to your children about what they watch, and be suspicious of anyone offering simple answers to what is a genuinely nuanced question.",
      ],
      questions: [
        q("How does the doctor describe the evidence about screens?", ["Very strong", "Inconclusive", "Completely false", "Secret"], 1, "\"The evidence is, frankly, inconclusive.\""),
        q("According to the doctor, what matters most?", ["How long children use screens", "What children do on screens", "The type of device", "The price of the device"], 1, "\"what they do on a screen matters far more than how long\""),
        q("What is the \"important caveat\" about research?", ["It is too expensive.", "It mostly shows correlation, not cause.", "It only studies adults.", "It is always biased."], 1, "\"most research measures correlation, not cause\""),
        q("Which explanation does the doctor call \"plausible\"?", ["Screens cause all unhappiness.", "Unhappy children may use screens more.", "Children should never use screens.", "Grandparents dislike video calls."], 1, "\"unhappy children use screens more, rather than screens making them unhappy\""),
        q("What is the doctor's attitude to simple answers?", ["She recommends them.", "She is suspicious of them.", "She has never heard them.", "She writes them herself."], 1, "\"be suspicious of anyone offering simple answers\""),
      ],
    },
    reading: {
      title: "The trouble with headlines about science",
      paragraphs: [
        "\"Chocolate helps you lose weight.\" \"Red wine is as good as going to the gym.\" Headlines like these appear with depressing regularity, and they are, almost without exception, gross simplifications of research that was tentative to begin with.",
        "The problem typically begins with language. A scientific paper might report that a particular food \"may be associated with\" a slightly reduced risk of a disease \"in this cohort\". Each of those hedges carries meaning: the link may be coincidental, the effect is small, and the finding may not apply to other populations. By the time the study reaches a press release, the caveats have often disappeared.",
        "Journalists are not solely to blame. Universities compete for attention and funding, and researchers themselves are under pressure to present their work as significant. A cautious, nuanced conclusion is, regrettably, rarely newsworthy.",
        "Readers can protect themselves by asking a few simple questions. Was the study carried out on humans or on mice? How many people took part? Has anyone else corroborated the result? Such questions will not make anyone an expert, but they offer a reasonable defence against claims that cannot be substantiated.",
      ],
      questions: [
        q("What does the writer say about headlines like the ones quoted?", ["They are usually accurate.", "They are almost always gross simplifications.", "They are written by scientists.", "They are illegal."], 1, "\"almost without exception, gross simplifications\""),
        q("What do the hedges in a scientific paper communicate?", ["Nothing important", "Uncertainty about the link, its size and how widely it applies", "That the study was cheap", "That the authors disagree"], 1, "Đoạn 2 giải thích ý nghĩa của các hedge."),
        q("Why are researchers partly responsible?", ["They write the headlines.", "They are under pressure to present their work as significant.", "They refuse to talk to journalists.", "They use mice."], 1, "\"researchers themselves are under pressure to present their work as significant\""),
        q("Which question does the writer suggest readers ask?", ["Who paid the journalist?", "Was the study done on humans or mice?", "Is the headline short?", "Is chocolate expensive?"], 1, "\"Was the study carried out on humans or on mice?\""),
        q("The word \"corroborated\" in the last paragraph is closest in meaning to ___.", ["confirmed", "rejected", "funded", "published"], 0, "corroborate = xác nhận."),
      ],
    },
  },
  {
    order: 5,
    title: "Nhượng bộ và tương phản nâng cao",
    description: "Much as…, Adj + as/though…, Try as I might…, However/Whatever…, Be that as it may, notwithstanding.",
    grammar: {
      md: `## Cấu trúc nhượng bộ (Concession) nâng cao

**Much as + S + V** (= dù rất…)
- ***Much as I admire** her work, I can't agree with her conclusions.*

**Tính từ / trạng từ + as / though + S + V** (đảo ngữ nhượng bộ)
- ***Tired as she was**, she kept working.* (= Although she was tired…)
- ***Hard though he tried**, he couldn't open the door.*

**Try as + S + might / may**
- ***Try as I might**, I couldn't remember her name.*

**However / Whatever / No matter + …**
- ***However much** you earn, you'll never feel rich enough.*
- ***Whatever** the reason, the result was the same.*
- ***No matter how** carefully we plan, something goes wrong.*

**Liên từ và giới từ trang trọng**
- ***Notwithstanding** the risks, they went ahead.* (giới từ = despite)
- ***Be that as it may**, we must still make a decision.* (= dù vậy đi nữa)
- ***Granted,** the plan is expensive. **Nevertheless**, it is necessary.*
- ***Even so** / **All the same***.

> *Despite / In spite of / Notwithstanding* + **danh từ / V-ing**; *although / though* + **mệnh đề**.`,
      questions: [
        q("___ as I respect his opinion, I think he's wrong.", ["Much", "Though", "Even", "So"], 0, "Much as + S + V = dù rất…"),
        q("Exhausted ___ she was, she finished the marathon.", ["although", "as", "despite", "even"], 1, "Adj + as + S + be (đảo ngữ nhượng bộ)."),
        q("Try as he ___, he could not persuade them.", ["might", "would", "should", "did"], 0, "Try as + S + might."),
        q("___ the bad weather, the ceremony went ahead.", ["Although", "Notwithstanding", "However", "Even though"], 1, "Notwithstanding + danh từ."),
        q("___ hard you work, you won't finish it by tomorrow.", ["However", "Whatever", "Much as", "No matter"], 0, "However + adj/adv + S + V."),
        q("The plan has its flaws. Be that ___ it may, it's the best we have.", ["so", "as", "though", "what"], 1, "Be that as it may = dù vậy đi nữa."),
      ],
    },
    vocab: [
      ["concede", "thừa nhận (miễn cưỡng)", "She conceded that she had been wrong."],
      ["notwithstanding", "mặc dù, bất chấp", "Notwithstanding the cost, the project was approved."],
      ["albeit", "mặc dù (là)", "It was a success, albeit a limited one."],
      ["reconcile", "dung hòa, hòa giải", "It's hard to reconcile work and family life."],
      ["incongruous", "không hợp, lạc lõng", "The modern building looks incongruous in the old town."],
      ["paradoxically", "nghịch lý thay", "Paradoxically, the more we earn, the less we save."],
      ["undeterred", "không nản lòng", "Undeterred by failure, he tried again."],
      ["grudgingly", "miễn cưỡng", "He grudgingly accepted the offer."],
      ["counterintuitive", "trái với trực giác", "The result seems counterintuitive at first."],
      ["juxtaposition", "sự đặt cạnh nhau (để tương phản)", "the juxtaposition of wealth and poverty"],
    ],
    vocabQuestions: [
      q("\"It was a good result, ___ a small one.\"", ["albeit", "despite", "notwithstanding", "however"], 0, "albeit + tính từ/cụm danh từ."),
      q("Something that seems to go against common sense is ___.", ["incongruous", "counterintuitive", "undeterred", "grudging"], 1, "counterintuitive."),
      q("To admit something, often unwillingly, is to ___.", ["reconcile", "concede", "deter", "juxtapose"], 1, "concede."),
      q("Chọn từ có nghĩa \"không nản lòng\".", ["undeterred", "grudgingly", "incongruous", "paradoxically"], 0, "undeterred."),
    ],
    listening: {
      title: "A debate about working from home",
      lines: [
        "Chair: Our motion tonight: \"Working from home has done more harm than good.\" Priya, you're for the motion.",
        "Priya: Much as I enjoy wearing slippers to meetings, I believe remote work has quietly eroded something valuable: the informal learning that happens when junior staff sit near experienced colleagues.",
        "Chair: Daniel, you're against.",
        "Daniel: I concede that point, albeit partially. But convenient as the office may be for managers, for millions of parents and disabled workers it was a barrier that remote work finally removed.",
        "Priya: Be that as it may, productivity data are mixed at best.",
        "Daniel: Paradoxically, the same data show people working longer hours at home. Whatever the cause, it's hardly evidence of laziness.",
        "Chair: Can the two positions be reconciled?",
        "Priya: Grudgingly, yes. A hybrid model, with genuine reasons to come in, might give us the best of both.",
        "Daniel: Notwithstanding our differences, I think we agree on that.",
      ],
      questions: [
        q("What is Priya's main concern about remote work?", ["It is too expensive.", "Junior staff lose informal learning from experienced colleagues.", "People wear slippers.", "Offices are closing."], 1, "\"the informal learning that happens when junior staff sit near experienced colleagues\""),
        q("Who does Daniel say benefited from remote work?", ["Managers", "Parents and disabled workers", "Landlords", "Students"], 1, "\"for millions of parents and disabled workers…\""),
        q("What \"paradox\" does Daniel point out?", ["People at home work longer hours.", "Offices are empty but expensive.", "Managers prefer working from home.", "Productivity has doubled."], 0, "\"the same data show people working longer hours at home\""),
        q("How does Priya feel about a hybrid model?", ["She rejects it.", "She accepts it, though somewhat unwillingly.", "She has never heard of it.", "She thinks it is illegal."], 1, "\"Grudgingly, yes.\""),
        q("By the end, the speakers ___.", ["agree completely", "agree on a hybrid model despite their differences", "refuse to talk", "change sides"], 1, "\"Notwithstanding our differences, I think we agree on that.\""),
      ],
    },
    reading: {
      title: "The cities that shrank on purpose",
      paragraphs: [
        "For most of the twentieth century, a city's success was measured by its growth. More people meant more jobs, more taxes and more prestige. It seems counterintuitive, then, that some cities have chosen deliberately to plan for decline.",
        "The German city of Leipzig lost around a fifth of its population after reunification in 1990. Thousands of apartments stood empty, and whole streets fell into disrepair. Try as they might, planners could not attract enough new residents to fill them. Instead, they conceded that the city would be smaller, and redesigned it accordingly.",
        "Empty blocks were demolished and turned into parks and community gardens; vacant buildings were lent rent-free to artists and young businesses on condition that they maintained them. Modest as these measures were, they gradually changed the city's image. Undeterred by years of decline, Leipzig became, paradoxically, one of the fastest-growing cities in Germany.",
        "Not every shrinking city can follow its example. Be that as it may, Leipzig challenges the assumption that bigger is always better, and suggests that the quality of urban life matters more than the number of people living it.",
      ],
      questions: [
        q("Why does planning for decline seem counterintuitive?", ["Because cities usually measured success by growth", "Because Leipzig is very old", "Because parks are expensive", "Because artists dislike cities"], 0, "\"a city's success was measured by its growth\""),
        q("What happened to Leipzig after 1990?", ["Its population doubled.", "It lost about a fifth of its population.", "It became the capital.", "It was destroyed in a war."], 1, "\"lost around a fifth of its population\""),
        q("What did the planners do with vacant buildings?", ["Sold them to banks", "Lent them rent-free to artists and young businesses", "Left them empty", "Turned them into prisons"], 1, "\"lent rent-free to artists and young businesses\""),
        q("What is paradoxical about Leipzig's story?", ["It planned for decline and then grew quickly.", "It has no parks.", "It refused to change.", "It moved to another country."], 0, "\"Leipzig became, paradoxically, one of the fastest-growing cities\""),
        q("\"Modest as these measures were\" (paragraph 3) means ___.", ["Because the measures were modest", "Although the measures were modest", "When the measures were modest", "If the measures were modest"], 1, "Adj + as + S + be = Although…"),
      ],
    },
  },
  {
    order: 6,
    title: "Liên kết văn bản: tỉnh lược và thay thế",
    description: "so / not / do so / one(s), tỉnh lược, từ nối trang trọng (insofar as, by the same token, hence).",
    grammar: {
      md: `## Thay thế (Substitution) và tỉnh lược (Ellipsis)

Người viết thành thạo **tránh lặp lại** bằng cách thay thế hoặc lược bỏ — khiến văn bản mạch lạc và tự nhiên.

**Thay thế**
- **so / not** thay cho mệnh đề: *"Will it rain?" "I hope **not**." · "Is she coming?" "I believe **so**."*
- **do so** thay cho cụm động từ: *Staff may leave early if they wish to **do so**.*
- **one / ones** thay cho danh từ đếm được: *I don't like the red shirt; I prefer the blue **one**.*
- **that / those** trong so sánh: *The climate here is milder than **that** of the north.*

**Tỉnh lược**
- Sau trợ động từ: *She said she would help, and she **did**.* · *I haven't finished, but Tom **has**.*
- Sau *to*: *I didn't want to go, but I had **to**.*
- Trong mệnh đề so sánh, *if/when*: ***If necessary**, we'll extend the deadline. **When asked**, he refused to comment.*

**Từ nối trang trọng**
- ***Insofar as*** (trong chừng mực) · ***By the same token*** (tương tự như vậy) · ***Hence / Thus*** (do đó)
- ***Conversely*** (ngược lại) · ***In this respect*** (về mặt này) · ***That is to say*** (nghĩa là)

> *I think so* / *I hope not*, nhưng **không** nói *~~I hope so not~~* hay *~~I don't hope so~~*.`,
      questions: [
        q("\"Is the museum open on Mondays?\" \"I'm afraid ___.\"", ["not", "no", "so not", "don't"], 0, "I'm afraid not = thay cho mệnh đề phủ định."),
        q("Employees who wish to work from home may ___ on Fridays.", ["do it so", "do so", "make so", "so do"], 1, "do so thay cho cụm động từ."),
        q("The population of Tokyo is larger than ___ of London.", ["it", "one", "that", "this"], 2, "that of thay cho danh từ không đếm được/số ít."),
        q("I wanted to call her, but I forgot ___.", ["it", "to", "so", "doing"], 1, "Tỉnh lược sau to."),
        q("Prices rose sharply; ___, demand fell.", ["insofar as", "hence", "albeit", "notwithstanding"], 1, "hence = do đó."),
        q("Rich countries caused most emissions. ___, they should pay most for the solutions.", ["Conversely", "By the same token", "Albeit", "Insofar"], 1, "By the same token = tương tự, theo cùng lập luận."),
      ],
    },
    vocab: [
      ["coherent", "mạch lạc", "a coherent argument"],
      ["cohesion", "sự liên kết", "Linking words improve cohesion."],
      ["redundant", "thừa, không cần thiết", "Remove redundant words from the sentence."],
      ["concise", "ngắn gọn, súc tích", "Keep your summary concise."],
      ["elaborate", "giải thích chi tiết", "Could you elaborate on that point?"],
      ["succinctly", "một cách cô đọng", "She put the problem succinctly."],
      ["implicit", "ngầm, ẩn ý", "There was an implicit criticism in his words."],
      ["explicit", "rõ ràng, tường minh", "The rules are explicit."],
      ["digress", "lạc đề", "Sorry, I'm digressing."],
      ["recapitulate", "tóm tắt lại", "Let me recapitulate the main points."],
    ],
    vocabQuestions: [
      q("Words that add nothing to the meaning are ___.", ["coherent", "redundant", "explicit", "concise"], 1, "redundant = thừa."),
      q("To move away from the main topic while speaking is to ___.", ["elaborate", "digress", "recapitulate", "imply"], 1, "digress = lạc đề."),
      q("Meaning that is suggested but not stated directly is ___.", ["explicit", "implicit", "succinct", "coherent"], 1, "implicit = ngầm."),
      q("Chọn từ có nghĩa \"tóm tắt lại\".", ["elaborate", "recapitulate", "digress", "cohesion"], 1, "recapitulate."),
    ],
    listening: {
      title: "Feedback on a thesis chapter",
      lines: [
        "Supervisor: I've read your chapter. The research is excellent; the writing, less so.",
        "Student: Is it the structure?",
        "Supervisor: Partly. Your argument is coherent insofar as each paragraph makes sense on its own. But the cohesion between paragraphs is weak — the reader has to work out the connections.",
        "Student: Should I add more linking words?",
        "Supervisor: Only where they reflect real logic. If one point follows from another, say hence. If it contrasts, conversely. Don't scatter them randomly.",
        "Student: And the length? You said it was too long.",
        "Supervisor: I did. You repeat key phrases constantly. Where you can say \"this approach\" or \"do so\", please do. And many sentences contain redundant words — \"past history\", \"end result\"…",
        "Student: I tend to digress, too, don't I?",
        "Supervisor: You do. By the same token, your best ideas are buried. Make them explicit, put them first, and be concise. Then recapitulate briefly at the end.",
      ],
      questions: [
        q("What is the supervisor's overall view?", ["Both the research and writing are excellent.", "The research is excellent but the writing needs work.", "The research is weak.", "The chapter should be deleted."], 1, "\"The research is excellent; the writing, less so.\""),
        q("What is wrong with the cohesion?", ["Paragraphs don't make sense individually.", "The connections between paragraphs are weak.", "There are too many paragraphs.", "There are no paragraphs."], 1, "\"the cohesion between paragraphs is weak\""),
        q("What advice does the supervisor give about linking words?", ["Use as many as possible.", "Use them only where they reflect real logic.", "Never use them.", "Use only \"hence\"."], 1, "\"Only where they reflect real logic… Don't scatter them randomly.\""),
        q("Which is given as an example of redundant words?", ["\"end result\"", "\"this approach\"", "\"do so\"", "\"hence\""], 0, "\"past history\", \"end result\""),
        q("What should the student do with the best ideas?", ["Hide them in the middle", "Make them explicit and put them first", "Remove them", "Repeat them in every paragraph"], 1, "\"Make them explicit, put them first, and be concise.\""),
      ],
    },
    reading: {
      title: "In praise of the short sentence",
      paragraphs: [
        "There is a persistent belief, particularly among students, that long sentences and difficult words are a sign of intelligence. Examiners, editors and readers tend to think otherwise. A sentence that must be read three times to be understood has failed, however sophisticated its vocabulary.",
        "This is not to say that complexity has no place. Some ideas are inherently intricate, and to express them in a series of short, choppy sentences would be to misrepresent them. The skill lies in matching form to content: simple where the idea is simple, elaborate where it must be, and coherent throughout.",
        "Good writers achieve this partly through what they leave out. They avoid redundant phrases, rely on the reader to recover words that have been omitted, and use substitutes such as \"this\", \"do so\" and \"the former\" rather than repeating long noun phrases. The result is prose that is concise without being cryptic.",
        "The best test is to read a passage aloud. If you run out of breath, the sentence is probably too long; if you stumble, the structure is probably too convoluted. Should either happen, rewrite — and, if necessary, do so more than once.",
      ],
      questions: [
        q("What belief does the writer challenge?", ["That short sentences are rude", "That long sentences and difficult words show intelligence", "That reading aloud is useless", "That editors are always right"], 1, "\"long sentences and difficult words are a sign of intelligence\""),
        q("According to paragraph 2, when is complexity appropriate?", ["Never", "When the idea itself is intricate", "Always, to impress readers", "Only in poetry"], 1, "\"Some ideas are inherently intricate…\""),
        q("How do good writers make prose concise?", ["By using more adjectives", "By leaving out redundant words and using substitutes", "By writing only short sentences", "By avoiding nouns"], 1, "Đoạn 3: avoid redundant phrases, use substitutes."),
        q("What test does the writer recommend?", ["Counting the words", "Reading the passage aloud", "Asking a friend to translate it", "Using a dictionary"], 1, "\"read a passage aloud\""),
        q("In the last sentence, \"do so\" replaces ___.", ["read aloud", "rewrite", "run out of breath", "stumble"], 1, "do so = rewrite."),
      ],
    },
    writing: "Công nghệ và quyền riêng tư",
    speaking: "Trí tuệ nhân tạo và công việc",
  },
];
