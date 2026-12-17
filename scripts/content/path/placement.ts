// Placement test bank. Each question's `section` is its level; the test draws
// PLACEMENT_PER_LEVEL questions per level. `say` is read aloud by the browser.
// Written for this app.
import type { BankQuestion } from "../../../src/lib/path";

type Opts = [string, string, string, string];
const p = (section: string, content: string, options: Opts, correctIndex: number, explanation: string, say?: string): BankQuestion => ({
  section,
  content,
  options,
  correctIndex,
  explanation,
  ...(say ? { say } : {}),
});

const LISTEN = "Nghe và chọn đáp án đúng.";

export const PLACEMENT: BankQuestion[] = [
  // A1
  p("A1", "My brother ___ a doctor.", ["am", "is", "are", "be"], 1, "He → is."),
  p("A1", "___ you like coffee?", ["Are", "Does", "Do", "Is"], 2, "Câu hỏi hiện tại đơn với you → Do."),
  p("A1", "There ___ two apples on the table.", ["is", "are", "am", "be"], 1, "two apples (số nhiều) → are."),
  p("A1", "She ___ to work by bus every day.", ["go", "going", "goes", "is go"], 2, "She → goes."),
  p("A1", "This is Lan and Minh. ___ house is near the school.", ["Their", "There", "His", "They"], 0, "they → their."),
  p("A1", "I'd like ___ egg, please.", ["a", "an", "some", "any"], 1, "egg bắt đầu bằng nguyên âm → an."),
  p("A1", `${LISTEN} Người nói bao nhiêu tuổi?`, ["Thirteen", "Thirty", "Fourteen", "Forty"], 1, "\"I'm thirty years old.\"", "Hi, my name is David. I'm thirty years old and I'm from Canada."),
  p("A1", `${LISTEN} Mấy giờ cửa hàng mở cửa?`, ["7:00", "8:00", "8:30", "9:30"], 2, "\"We open at half past eight.\"", "Good morning. The shop is closed now. We open at half past eight."),

  // A2
  p("A2", "I ___ my keys yesterday.", ["lose", "lost", "have lost", "losing"], 1, "yesterday → quá khứ đơn."),
  p("A2", "This film is ___ than the book.", ["more interesting", "most interesting", "interestinger", "as interesting"], 0, "So sánh hơn tính từ dài: more + adj."),
  p("A2", "Have you ever ___ to Japan?", ["go", "went", "been", "being"], 2, "Have you ever been to…?"),
  p("A2", "We don't have ___ milk. Can you buy some?", ["many", "much", "a few", "some"], 1, "Câu phủ định, milk không đếm được → much."),
  p("A2", "Look at those clouds! It ___ rain.", ["is going to", "will to", "goes", "is raining to"], 0, "Dự đoán có căn cứ → be going to."),
  p("A2", "I was watching TV when the phone ___.", ["was ringing", "rang", "rings", "has rung"], 1, "Hành động xen vào → quá khứ đơn."),
  p("A2", `${LISTEN} Người phụ nữ sẽ làm gì vào thứ Bảy?`, ["Đi làm", "Thăm bà", "Đi xem phim", "Ở nhà"], 1, "\"I'm visiting my grandmother on Saturday.\"", "I'm sorry, I can't come to the cinema on Saturday. I'm visiting my grandmother. Maybe Sunday?"),
  p("A2", `${LISTEN} Vì sao người nói đến muộn?`, ["Xe buýt hỏng", "Ngủ quên", "Trời mưa", "Tắc đường"], 0, "\"The bus broke down.\"", "Sorry I'm late. The bus broke down, so I had to walk the last two kilometres."),

  // B1
  p("B1", "If I ___ more money, I would travel around the world.", ["have", "had", "would have", "will have"], 1, "Điều kiện loại 2: If + quá khứ."),
  p("B1", "The museum ___ in 1920.", ["built", "was built", "has built", "is building"], 1, "Bị động quá khứ."),
  p("B1", "She told me that she ___ tired.", ["is", "was", "will be", "be"], 1, "Câu tường thuật lùi thì."),
  p("B1", "The woman ___ lives next door is a pilot.", ["which", "who", "whose", "where"], 1, "Mệnh đề quan hệ chỉ người → who."),
  p("B1", "You ___ wear a seat belt. It's the law.", ["must", "might", "could", "would"], 0, "Bắt buộc → must."),
  p("B1", "I've been living here ___ 2019.", ["for", "since", "from", "during"], 1, "since + mốc thời gian."),
  p("B1", `${LISTEN} Người nói khuyên điều gì?`, ["Mua vé trực tuyến trước", "Đến sân bay sớm hơn", "Đi taxi", "Mang ít hành lý"], 0, "\"you'd better book your tickets online in advance\"", "Trains are always full at weekends, so you'd better book your tickets online in advance. They're cheaper that way, too."),
  p("B1", `${LISTEN} Điều gì đã xảy ra với dự án?`, ["Đã hoàn thành sớm", "Bị hoãn đến tháng sau", "Bị hủy", "Cần thêm người"], 1, "\"has been postponed until next month\"", "Just a quick update: the opening of the new library has been postponed until next month because the building work isn't finished."),

  // B2
  p("B2", "If she had left earlier, she ___ the train.", ["would catch", "would have caught", "caught", "had caught"], 1, "Điều kiện loại 3."),
  p("B2", "___ the heavy rain, the match went ahead.", ["Although", "Despite", "However", "Because of"], 1, "Despite + danh từ."),
  p("B2", "I wish I ___ so much last night. I feel terrible.", ["didn't eat", "hadn't eaten", "wouldn't eat", "don't eat"], 1, "Tiếc nuối quá khứ: wish + had V3."),
  p("B2", "By the time we got there, the concert ___.", ["already started", "has already started", "had already started", "was already starting"], 2, "Quá khứ hoàn thành."),
  p("B2", "Would you mind ___ the window?", ["to open", "opening", "open", "opened"], 1, "mind + V-ing."),
  p("B2", "The results ___ that the treatment may be effective, but more research is needed.", ["prove", "suggest", "insist", "deny"], 1, "suggest dùng để nói giảm."),
  p("B2", `${LISTEN} Thái độ của người nói đối với kế hoạch là gì?`, ["Hoàn toàn ủng hộ", "Hoàn toàn phản đối", "Ủng hộ nhưng có lo ngại", "Không quan tâm"], 2, "\"In principle I'm in favour… my concern is the cost.\"", "In principle, I'm in favour of the new cycle lanes. My only real concern is the cost, and whether the council has thought about the shops on Main Street."),
  p("B2", `${LISTEN} Theo người nói, vì sao doanh số giảm?`, ["Giá tăng", "Đối thủ mới", "Thời tiết xấu", "Quảng cáo kém"], 1, "\"mainly due to a new competitor\"", "Sales fell by around ten percent last quarter. That was mainly due to a new competitor opening two stores nearby, rather than our prices."),

  // C1
  p("C1", "Never ___ such a remarkable performance.", ["I have seen", "have I seen", "I saw", "saw I"], 1, "Đảo ngữ sau Never."),
  p("C1", "It is essential that every applicant ___ the form by Friday.", ["submits", "submit", "submitted", "will submit"], 1, "Thể giả định: that + V nguyên mẫu."),
  p("C1", "She can't ___ the email; she would have replied by now.", ["receive", "have received", "had received", "be receiving"], 1, "Suy đoán quá khứ: can't have V3."),
  p("C1", "___ the report, she sent it to her manager.", ["Finishing", "Having finished", "Finished", "To finish"], 1, "Xảy ra trước → Having V3."),
  p("C1", "What I find most frustrating ___ the lack of communication.", ["are", "is", "being", "be"], 1, "What-cleft: be chia số ít."),
  p("C1", "Not until the end of the film ___ who the killer was.", ["we realised", "did we realise", "we did realise", "realised we"], 1, "Đảo ngữ sau Not until."),
  p("C1", `${LISTEN} Người nói ngụ ý điều gì về nghiên cứu?`, ["Kết quả rất đáng tin", "Mẫu quá nhỏ để kết luận chắc chắn", "Nghiên cứu bị làm giả", "Cần thêm kinh phí"], 1, "\"with only forty participants, we should be wary of drawing firm conclusions\"", "The findings are certainly intriguing. That said, with only forty participants, we should be wary of drawing any firm conclusions."),
  p("C1", `${LISTEN} Vì sao chính sách bị chỉ trích?`, ["Quá tốn kém", "Ảnh hưởng không cân xứng đến người thu nhập thấp", "Quá phức tạp", "Thiếu thời gian thực hiện"], 1, "\"it falls disproportionately on those least able to pay\"", "Critics argue that, however well intentioned, the tax falls disproportionately on those least able to pay, and should therefore be reconsidered."),

  // C2
  p("C2", "Were it not for her timely intervention, the project ___.", ["would collapse", "would have collapsed", "had collapsed", "will have collapsed"], 1, "Đảo ngữ điều kiện loại 3: Were it not for… → would have V3."),
  p("C2", "The minister's remarks were ___ to inflame an already tense situation.", ["bound", "doomed", "set", "due"], 0, "be bound to V = chắc chắn sẽ."),
  p("C2", "Much ___ I admire his talent, I cannot condone his behaviour.", ["though", "as", "although", "even"], 1, "Much as + S + V = dù rất…"),
  p("C2", "She has a ___ for saying exactly the wrong thing at the wrong moment.", ["knack", "flair", "gift", "talent"], 0, "have a knack for (thường mỉa mai) = có \"biệt tài\"."),
  p("C2", "The new policy has been met with widespread ___ from teachers.", ["approbation", "opprobrium", "acclaim", "endorsement"], 1, "opprobrium = sự chỉ trích gay gắt (phù hợp ngữ cảnh tiêu cực \"met with\")."),
  p("C2", "So ___ was the damage that the bridge had to be rebuilt entirely.", ["extent", "extensive", "extensively", "extend"], 1, "So + adj + be + S + that… (đảo ngữ)."),
  p("C2", `${LISTEN} Thái độ của người nói đối với kế hoạch là gì?`, ["Hoàn toàn ủng hộ", "Hoài nghi, nghĩ rằng nó khó thực hiện", "Thờ ơ", "Phản đối vì lý do đạo đức"], 1, "\"I'll believe it when I see it… easier said than done\"", "On paper, the plan to halve emissions by next year sounds admirable. But frankly, I'll believe it when I see it. Overhauling an entire transport network is far easier said than done."),
  p("C2", `${LISTEN} Người nói muốn nói gì về bằng chứng?`, ["Bằng chứng đã chứng minh giả thuyết", "Bằng chứng chưa đủ để kết luận, dù gợi ý", "Không có bằng chứng nào", "Bằng chứng mâu thuẫn hoàn toàn"], 1, "\"suggestive rather than conclusive\"", "I'd caution against overstating the case. The evidence is suggestive rather than conclusive, and until the study is replicated, any claims of a cure are premature."),
];
