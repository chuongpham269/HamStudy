import { q } from "../types";
import type { PathUnitContent } from "./types";

export const A1: PathUnitContent[] = [
  {
    order: 1,
    title: "Xin chào! Động từ to be",
    description: "Chào hỏi, giới thiệu bản thân với am / is / are.",
    grammar: {
      md: `## Động từ **to be**: am / is / are

Dùng để nói **ai là ai, ở đâu, thế nào**.

- **I am** (I'm) a student.
- **He / She / It is** (he's / she's / it's) from Vietnam.
- **You / We / They are** (you're / we're / they're) friends.

**Phủ định:** thêm **not** — *I'm **not** tired. She **isn't** at home. They **aren't** late.*

**Câu hỏi:** đảo to be lên trước — ***Are** you a teacher?* → *Yes, I am. / No, I'm not.*

> Không bỏ to be: *She **is** happy* (đúng), *She happy* (sai).`,
      questions: [
        q("My name ___ Lan.", ["am", "is", "are", "be"], 1, "'My name' là ngôi thứ ba số ít → is."),
        q("We ___ from Da Nang.", ["is", "am", "are", "be"], 2, "We → are."),
        q("___ you a student?", ["Is", "Am", "Be", "Are"], 3, "Câu hỏi với you → Are you…?"),
        q("He ___ at school today. He is at home.", ["isn't", "aren't", "am not", "not"], 0, "He → is not = isn't."),
        q("Which sentence is correct?", ["She happy.", "She is happy.", "She are happy.", "She am happy."], 1, "Không được bỏ động từ to be."),
      ],
    },
    vocab: [
      ["hello", "xin chào", "Hello, I'm Minh."],
      ["name", "tên", "What's your name?"],
      ["nice to meet you", "rất vui được gặp bạn", "Nice to meet you, Anna."],
      ["student", "học sinh, sinh viên", "I'm a student."],
      ["teacher", "giáo viên", "She is an English teacher."],
      ["friend", "bạn bè", "Tom is my friend."],
      ["from", "đến từ", "I'm from Hanoi."],
      ["country", "đất nước", "Vietnam is a beautiful country."],
      ["city", "thành phố", "Hue is an old city."],
      ["goodbye", "tạm biệt", "Goodbye! See you tomorrow."],
    ],
    vocabQuestions: [
      q("Chọn từ có nghĩa \"giáo viên\".", ["student", "teacher", "friend", "doctor"], 1, "teacher = giáo viên."),
      q("A: Nice to meet you. — B: ___", ["Nice to meet you, too.", "Goodbye.", "I'm fine.", "Yes, I am."], 0, "Đáp lại lời chào lần đầu gặp: Nice to meet you, too."),
      q("Hanoi is a ___ in Vietnam.", ["country", "city", "name", "friend"], 1, "Hà Nội là một thành phố."),
      q("\"I'm ___ Japan.\" (Tôi đến từ Nhật Bản)", ["at", "in", "from", "of"], 2, "be from = đến từ."),
    ],
    listening: {
      title: "First day at the English club",
      lines: [
        "Mai: Hello! I'm Mai. What's your name?",
        "Ben: Hi, Mai. My name is Ben. Nice to meet you.",
        "Mai: Nice to meet you, too. Are you a new student?",
        "Ben: Yes, I am. I'm from Australia.",
        "Mai: Oh, cool! Are you from Sydney?",
        "Ben: No, I'm not. I'm from Melbourne. And you?",
        "Mai: I'm from Hue, but my family is in Hanoi now.",
        "Ben: Is that your teacher?",
        "Mai: Yes, she is. Her name is Ms. Hoa. She is very kind.",
        "Ben: Great. See you later, Mai!",
      ],
      questions: [
        q("Where is Ben from?", ["Sydney", "Melbourne", "Hanoi", "Hue"], 1, "\"I'm not. I'm from Melbourne.\""),
        q("Where is Mai's family now?", ["In Hue", "In Australia", "In Hanoi", "In Melbourne"], 2, "\"My family is in Hanoi now.\""),
        q("Who is Ms. Hoa?", ["Mai's sister", "A new student", "The teacher", "Ben's friend"], 2, "\"Yes, she is [my teacher]. Her name is Ms. Hoa.\""),
        q("How does Mai describe Ms. Hoa?", ["Very kind", "Very funny", "Very strict", "Very young"], 0, "\"She is very kind.\""),
      ],
    },
    reading: {
      title: "My new classmates",
      paragraphs: [
        "Hi! My name is Linh. I am fifteen years old and I am a student at Le Loi School in Da Nang.",
        "This is my class. We are twenty students. My best friend is Nam. He is funny and very friendly. He is good at English.",
        "We have a new student this year. Her name is Sara and she is from Canada. She is shy, but she is nice. Her Vietnamese is not very good, so we speak English together.",
        "Our teacher is Mr. Tuan. He is tall and he is always happy. We are lucky!",
      ],
      questions: [
        q("How old is Linh?", ["Twelve", "Fifteen", "Fifty", "Twenty"], 1, "\"I am fifteen years old.\""),
        q("Who is Linh's best friend?", ["Sara", "Mr. Tuan", "Nam", "Lan"], 2, "\"My best friend is Nam.\""),
        q("Where is Sara from?", ["Vietnam", "England", "Australia", "Canada"], 3, "\"She is from Canada.\""),
        q("Why do Linh and Sara speak English?", ["Sara's Vietnamese is not very good.", "Their teacher wants it.", "Linh is from Canada.", "They are in England."], 0, "\"Her Vietnamese is not very good, so we speak English together.\""),
      ],
    },
  },
  {
    order: 2,
    title: "Gia đình tôi",
    description: "Tính từ sở hữu, sở hữu cách 's và have / has.",
    grammar: {
      md: `## Nói về gia đình

**Tính từ sở hữu** đứng trước danh từ:

- I → **my** · you → **your** · he → **his** · she → **her** · it → **its** · we → **our** · they → **their**
- *This is **my** mother. **Her** name is Thu.*

**Sở hữu cách 's**: *Nam**'s** sister* (chị của Nam), *my parents**'** house* (nhà của bố mẹ tôi — danh từ số nhiều đã có s thì chỉ thêm ').

**have / has** (có):

- I / you / we / they **have** · he / she / it **has**
- *She **has** two brothers. Do you **have** a sister? — No, I **don't**.*

> *its* (của nó) khác *it's* (= it is).`,
      questions: [
        q("This is Tom. ___ sister is a doctor.", ["Her", "His", "Its", "Their"], 1, "Tom là nam → his."),
        q("My grandparents live in Hue. ___ house is very old.", ["Their", "Our", "His", "Its"], 0, "they → their."),
        q("She ___ three children.", ["have", "is", "has", "are"], 2, "She → has."),
        q("This is ___ car.", ["my father", "my father's", "my fathers", "father my"], 1, "Sở hữu cách: my father's car."),
        q("Do you have a brother? — No, I ___.", ["haven't", "don't", "am not", "doesn't"], 1, "Câu hỏi Do you have…? → No, I don't."),
      ],
    },
    vocab: [
      ["mother", "mẹ", "My mother is a nurse."],
      ["father", "bố", "His father works in a bank."],
      ["parents", "bố mẹ", "My parents are kind."],
      ["brother", "anh/em trai", "I have one brother."],
      ["sister", "chị/em gái", "Her sister is ten."],
      ["grandparents", "ông bà", "We visit our grandparents on Sunday."],
      ["son", "con trai", "They have a son and a daughter."],
      ["daughter", "con gái", "Their daughter is a student."],
      ["uncle", "chú, bác, cậu", "My uncle lives in Ho Chi Minh City."],
      ["aunt", "cô, dì, bác gái", "My aunt is a teacher."],
    ],
    vocabQuestions: [
      q("Your mother's sister is your ___.", ["uncle", "aunt", "daughter", "grandmother"], 1, "Chị/em gái của mẹ là aunt."),
      q("Your father's father is your ___.", ["brother", "uncle", "grandfather", "son"], 2, "Bố của bố là ông."),
      q("Chọn từ có nghĩa \"bố mẹ\".", ["parents", "relatives", "children", "grandparents"], 0, "parents = bố mẹ."),
      q("A girl is her parents' ___.", ["son", "daughter", "aunt", "sister"], 1, "Con gái = daughter."),
    ],
    listening: {
      title: "A family photo",
      lines: [
        "Leo: Is this your family, Hanh?",
        "Hanh: Yes, it is. This is my father. He's a doctor.",
        "Leo: And who is this woman?",
        "Hanh: That's my mother. Her name is Lan. She's a cook in a hotel.",
        "Leo: Do you have any brothers or sisters?",
        "Hanh: I have one brother, Duc. He's twenty. He's a student in Ho Chi Minh City.",
        "Leo: And the little girl with the dog?",
        "Hanh: That's my cousin, Mi. She's my aunt's daughter. The dog is hers. Its name is Lucky.",
        "Leo: What a happy family!",
      ],
      questions: [
        q("What is Hanh's father's job?", ["A cook", "A doctor", "A teacher", "A student"], 1, "\"This is my father. He's a doctor.\""),
        q("Where does Hanh's mother work?", ["In a hospital", "In a school", "In a hotel", "In a shop"], 2, "\"She's a cook in a hotel.\""),
        q("How old is Duc?", ["Ten", "Twelve", "Twenty", "Twenty-two"], 2, "\"He's twenty.\""),
        q("Who is Mi?", ["Hanh's sister", "Hanh's cousin", "Hanh's aunt", "Duc's daughter"], 1, "\"That's my cousin, Mi. She's my aunt's daughter.\""),
      ],
    },
    reading: {
      title: "A big family",
      paragraphs: [
        "My name is Khoa and I live in a small town near Can Tho. I have a big family.",
        "I live with my parents, my grandparents and my two sisters. My father is a farmer. He grows rice and fruit. My mother has a small shop in the market.",
        "My older sister, Ngoc, is nineteen. She is at university in Can Tho. My younger sister, Vy, is seven. She is very noisy and funny!",
        "My grandmother cooks dinner every day. Her fish soup is the best in the world. My grandfather has a lot of old stories, and we love them.",
      ],
      questions: [
        q("What does Khoa's father do?", ["He has a shop.", "He is a farmer.", "He is a cook.", "He is a teacher."], 1, "\"My father is a farmer.\""),
        q("How many sisters does Khoa have?", ["One", "Two", "Three", "None"], 1, "\"my two sisters\""),
        q("Who cooks dinner every day?", ["Khoa's mother", "Ngoc", "Khoa's grandmother", "Khoa's grandfather"], 2, "\"My grandmother cooks dinner every day.\""),
        q("Which word describes Vy?", ["Quiet", "Shy", "Noisy", "Old"], 2, "\"She is very noisy and funny!\""),
      ],
    },
  },
  {
    order: 3,
    title: "Một ngày của tôi",
    description: "Thì hiện tại đơn và trạng từ chỉ tần suất.",
    grammar: {
      md: `## Thì hiện tại đơn (Present simple)

Dùng cho **thói quen, việc lặp lại, sự thật**.

- I / you / we / they **work**. · He / she / it **works**.
- Thêm **-es** sau -o, -s, -sh, -ch, -x: *go → goes, watch → watches*. Phụ âm + y → **-ies**: *study → studies*.
- **have → has**.

**Phủ định / câu hỏi** dùng **do / does** + động từ nguyên mẫu:

- *She **doesn't like** coffee.* · ***Does** he **play** football?*

**Trạng từ tần suất** đứng **trước động từ thường**, **sau to be**:

- always (100%) · usually · often · sometimes · never (0%)
- *I **usually get up** at six. He **is never** late.*`,
      questions: [
        q("My brother ___ to school by bike.", ["go", "goes", "going", "is go"], 1, "He → goes."),
        q("She ___ TV in the morning.", ["doesn't watch", "don't watch", "doesn't watches", "not watch"], 0, "doesn't + động từ nguyên mẫu."),
        q("___ your father work on Saturday?", ["Do", "Is", "Does", "Are"], 2, "your father → Does."),
        q("Choose the correct order.", ["I always am tired.", "I am always tired.", "Always I am tired.", "I am tired always."], 1, "Trạng từ tần suất đứng sau to be."),
        q("Lan ___ English every evening.", ["study", "studys", "studies", "studying"], 2, "Phụ âm + y → -ies."),
      ],
    },
    vocab: [
      ["get up", "thức dậy", "I get up at 6 o'clock."],
      ["have breakfast", "ăn sáng", "We have breakfast at home."],
      ["go to work", "đi làm", "My mother goes to work by bus."],
      ["start", "bắt đầu", "School starts at seven."],
      ["finish", "kết thúc", "I finish work at five."],
      ["have lunch", "ăn trưa", "They have lunch at noon."],
      ["go home", "về nhà", "He goes home at six."],
      ["take a shower", "tắm (vòi sen)", "I take a shower after dinner."],
      ["go to bed", "đi ngủ", "She goes to bed at ten."],
      ["usually", "thường thường", "I usually walk to school."],
    ],
    vocabQuestions: [
      q("The opposite of \"start\" is ___.", ["begin", "finish", "go", "get"], 1, "start ↔ finish."),
      q("I ___ at 6 a.m. and have breakfast.", ["go to bed", "get up", "go home", "finish"], 1, "get up = thức dậy."),
      q("Chọn cụm có nghĩa \"đi ngủ\".", ["go to bed", "go home", "go to work", "get up"], 0, "go to bed = đi ngủ."),
      q("\"Usually\" means ___.", ["never", "most of the time", "one time", "today"], 1, "usually = phần lớn thời gian."),
    ],
    listening: {
      title: "A busy nurse",
      lines: [
        "Interviewer: Good morning, Mrs. Ha. You're a nurse. What time do you get up?",
        "Mrs. Ha: I usually get up at five. I start work at six thirty.",
        "Interviewer: Wow, that's early! Do you have breakfast?",
        "Mrs. Ha: Yes, I always have breakfast. I eat bread and drink tea.",
        "Interviewer: How do you go to work?",
        "Mrs. Ha: I go by motorbike. It takes twenty minutes.",
        "Interviewer: When do you finish?",
        "Mrs. Ha: I finish at three in the afternoon. Then I pick up my son from school.",
        "Interviewer: And in the evening?",
        "Mrs. Ha: We have dinner together, and I sometimes read a book. I go to bed at nine thirty.",
      ],
      questions: [
        q("What time does Mrs. Ha start work?", ["5:00", "6:00", "6:30", "9:30"], 2, "\"I start work at six thirty.\""),
        q("How does she go to work?", ["By bus", "By motorbike", "On foot", "By car"], 1, "\"I go by motorbike.\""),
        q("What does she do after work?", ["She reads a book.", "She picks up her son.", "She goes shopping.", "She goes to bed."], 1, "\"Then I pick up my son from school.\""),
        q("What does she have for breakfast?", ["Rice and fish", "Bread and tea", "Noodles and coffee", "Nothing"], 1, "\"I eat bread and drink tea.\""),
      ],
    },
    reading: {
      title: "A day in the life of a baker",
      paragraphs: [
        "Mr. Phong is a baker in Hoi An. His day starts very early. He gets up at three o'clock in the morning, when the town is dark and quiet.",
        "He walks to his bakery and makes bread for four hours. He makes about three hundred loaves every day. At seven o'clock, his wife opens the shop and sells the bread.",
        "Mr. Phong goes home at eleven. He has lunch and then he sleeps for three hours. In the afternoon he often plays with his grandchildren.",
        "He never goes to bed late. \"I go to bed at eight o'clock,\" he says. \"My bread needs me early!\"",
      ],
      questions: [
        q("What time does Mr. Phong get up?", ["3:00 a.m.", "7:00 a.m.", "8:00 a.m.", "11:00 a.m."], 0, "\"He gets up at three o'clock in the morning.\""),
        q("Who sells the bread?", ["Mr. Phong", "His wife", "His grandchildren", "A shop worker"], 1, "\"His wife opens the shop and sells the bread.\""),
        q("How many loaves does he make every day?", ["About 30", "About 100", "About 300", "About 400"], 2, "\"about three hundred loaves\""),
        q("What does he do after lunch?", ["He makes bread.", "He sleeps.", "He opens the shop.", "He goes to the market."], 1, "\"He has lunch and then he sleeps for three hours.\""),
      ],
    },
  },
  {
    order: 4,
    title: "Đồ ăn và đi chợ",
    description: "a/an, danh từ đếm được và không đếm được, some/any, How much/How many.",
    grammar: {
      md: `## Danh từ đếm được và không đếm được

**Đếm được** (có số nhiều): *an apple → two apples, a banana, an egg*.
- **a** trước phụ âm (*a banana*), **an** trước nguyên âm (*an egg, an orange*).

**Không đếm được** (không thêm s, không dùng a/an): *water, rice, milk, bread, money*.
- Đếm bằng đơn vị: *a bottle of water, a kilo of rice, a loaf of bread*.

**some / any**
- **some** trong câu khẳng định: *I have **some** eggs.*
- **any** trong câu phủ định và câu hỏi: *We don't have **any** milk. Do you have **any** bread?*
- Lời mời/đề nghị dùng **some**: *Would you like **some** tea?*

**How many** + danh từ đếm được số nhiều · **How much** + không đếm được (và hỏi giá: *How much is it?*)`,
      questions: [
        q("I'd like ___ orange, please.", ["a", "an", "some", "any"], 1, "orange bắt đầu bằng nguyên âm → an."),
        q("There isn't ___ milk in the fridge.", ["some", "a", "any", "many"], 2, "Câu phủ định → any."),
        q("How ___ eggs do we need?", ["much", "many", "any", "some"], 1, "eggs đếm được → How many."),
        q("Can I have a ___ of water?", ["kilo", "loaf", "bottle", "slice"], 2, "a bottle of water."),
        q("Which word is uncountable?", ["apple", "banana", "rice", "egg"], 2, "rice không đếm được."),
      ],
    },
    vocab: [
      ["rice", "gạo, cơm", "We eat rice every day."],
      ["vegetables", "rau củ", "Fresh vegetables are good for you."],
      ["fruit", "trái cây", "I buy fruit at the market."],
      ["meat", "thịt", "He doesn't eat meat."],
      ["egg", "trứng", "I'd like two eggs, please."],
      ["bread", "bánh mì", "Can I have some bread?"],
      ["bottle", "chai", "a bottle of water"],
      ["price", "giá", "The price is twenty thousand dong."],
      ["cheap", "rẻ", "Bananas are cheap here."],
      ["expensive", "đắt", "This fish is expensive."],
    ],
    vocabQuestions: [
      q("The opposite of \"cheap\" is ___.", ["free", "expensive", "fresh", "small"], 1, "cheap ↔ expensive."),
      q("Carrots and cabbages are ___.", ["fruit", "meat", "vegetables", "drinks"], 2, "Cà rốt, bắp cải là rau củ."),
      q("\"How much is it?\" asks about the ___.", ["size", "price", "colour", "time"], 1, "Hỏi giá."),
      q("Chọn từ có nghĩa \"chai\".", ["bottle", "box", "bag", "cup"], 0, "bottle = chai."),
    ],
    listening: {
      title: "At the market",
      lines: [
        "Seller: Good morning! What would you like?",
        "Customer: Good morning. I'd like some tomatoes, please.",
        "Seller: How many?",
        "Customer: Six, please. And do you have any mangoes?",
        "Seller: Sorry, I don't have any mangoes today. I have some nice bananas.",
        "Customer: OK, one bunch of bananas. How much is that?",
        "Seller: The tomatoes are fifteen thousand, and the bananas are twenty thousand. Thirty-five thousand dong, please.",
        "Customer: Here you are. Thank you!",
        "Seller: Thank you. Have a nice day!",
      ],
      questions: [
        q("How many tomatoes does the customer buy?", ["Two", "Five", "Six", "Fifteen"], 2, "\"Six, please.\""),
        q("What fruit does the seller NOT have today?", ["Bananas", "Mangoes", "Oranges", "Apples"], 1, "\"I don't have any mangoes today.\""),
        q("How much are the bananas?", ["15,000 dong", "20,000 dong", "35,000 dong", "50,000 dong"], 1, "\"the bananas are twenty thousand\""),
        q("How much does the customer pay in total?", ["20,000 dong", "30,000 dong", "35,000 dong", "45,000 dong"], 2, "\"Thirty-five thousand dong, please.\""),
      ],
    },
    reading: {
      title: "Breakfast around Vietnam",
      paragraphs: [
        "In Vietnam, people have many different breakfasts. In Hanoi, a lot of people eat pho. It is a soup with rice noodles, beef or chicken, and some green herbs.",
        "In Ho Chi Minh City, banh mi is very popular. It is a small loaf of bread with meat, eggs or vegetables inside. It is cheap and quick, so people often eat it on the way to work.",
        "In Hue, many people like bun bo, a spicy noodle soup. Some people don't eat noodles in the morning. They have sticky rice with beans or chicken.",
        "Coffee is also important. Many Vietnamese drink a glass of iced coffee with milk every morning.",
      ],
      questions: [
        q("What is pho?", ["A sandwich", "A noodle soup", "A rice cake", "A drink"], 1, "\"It is a soup with rice noodles…\""),
        q("Why do people often eat banh mi on the way to work?", ["It is cheap and quick.", "It is spicy.", "It is a soup.", "It is from Hue."], 0, "\"It is cheap and quick…\""),
        q("Where is bun bo popular?", ["Hanoi", "Ho Chi Minh City", "Hue", "Can Tho"], 2, "\"In Hue, many people like bun bo.\""),
        q("What do many Vietnamese drink every morning?", ["Tea", "Juice", "Iced coffee with milk", "Water"], 2, "\"a glass of iced coffee with milk\""),
      ],
    },
  },
  {
    order: 5,
    title: "Thời tiết hôm nay",
    description: "Thì hiện tại tiếp diễn; nói về thời tiết. Nghe: VOA Let's Learn English.",
    grammar: {
      md: `## Thì hiện tại tiếp diễn (Present continuous)

Dùng cho việc **đang xảy ra lúc nói** hoặc **trong khoảng thời gian này**.

- **am / is / are + V-ing**: *It **is raining**. They **are playing** football.*
- Phủ định: *I'**m not watching** TV.* · Câu hỏi: ***Are** you **listening**?*

**Thêm -ing:** *work → working; make → making* (bỏ e); *swim → swimming, run → running* (gấp đôi phụ âm cuối).

**So với hiện tại đơn:**
- *It **often rains** in July.* (thường xuyên)
- *Look! It **is raining**.* (ngay bây giờ)

**Nói về thời tiết:** *It's sunny / cloudy / windy / rainy / hot / cold. What's the weather like?*`,
      questions: [
        q("Look! It ___ outside.", ["snows", "is snowing", "snow", "snowing"], 1, "'Look!' → việc đang xảy ra: hiện tại tiếp diễn."),
        q("They ___ in the river now.", ["swim", "are swiming", "are swimming", "swimming"], 2, "swim → swimming (gấp đôi m)."),
        q("It usually ___ a lot in Hue in October.", ["rains", "is raining", "rain", "raining"], 0, "'usually' → hiện tại đơn."),
        q("___ you listening to me?", ["Do", "Are", "Is", "Does"], 1, "Câu hỏi tiếp diễn: Are you listening?"),
        q("What's the weather ___ today?", ["like", "as", "how", "for"], 0, "What's the weather like?"),
      ],
    },
    vocab: [
      ["weather", "thời tiết", "The weather is nice today."],
      ["sunny", "có nắng", "It's sunny and warm."],
      ["cloudy", "nhiều mây", "It's cloudy but not rainy."],
      ["windy", "có gió", "It's very windy by the sea."],
      ["rain", "mưa", "It's going to rain."],
      ["snow", "tuyết", "It never snows in Ho Chi Minh City."],
      ["warm", "ấm", "Spring is warm."],
      ["cold", "lạnh", "Winter in Hanoi is cold."],
      ["forecast", "dự báo thời tiết", "I check the forecast every morning."],
      ["degree", "độ", "It's thirty degrees today."],
    ],
    vocabQuestions: [
      q("I check the weather ___ on my phone every day.", ["forecast", "degree", "season", "cloud"], 0, "weather forecast = dự báo thời tiết."),
      q("There are a lot of clouds. It's ___.", ["sunny", "cloudy", "snowy", "dry"], 1, "Nhiều mây = cloudy."),
      q("The opposite of \"warm\" is ___.", ["hot", "sunny", "cool", "windy"], 2, "warm ↔ cool."),
      q("Chọn từ có nghĩa \"có gió\".", ["windy", "rainy", "snowy", "foggy"], 0, "windy = có gió."),
    ],
    listening: { voa: "lle1-09" },
    reading: {
      title: "Two seasons in the south",
      paragraphs: [
        "Ho Chi Minh City does not have four seasons. It has two: the dry season and the rainy season.",
        "The dry season is from December to April. It is sunny almost every day and it is often very hot. In April it is sometimes thirty-six degrees!",
        "The rainy season is from May to November. It doesn't rain all day. Usually it is sunny in the morning, and then it rains hard for one or two hours in the afternoon. After the rain, the air is cooler.",
        "Many people carry a raincoat in their bag in the rainy season. It never snows in the city, so people there only see snow on TV or when they travel.",
      ],
      questions: [
        q("How many seasons does Ho Chi Minh City have?", ["One", "Two", "Three", "Four"], 1, "\"It has two.\""),
        q("When is the dry season?", ["May to November", "December to April", "June to August", "All year"], 1, "\"from December to April\""),
        q("When does it usually rain in the rainy season?", ["All day", "In the morning", "In the afternoon", "At night"], 2, "\"it rains hard for one or two hours in the afternoon\""),
        q("Why do people carry a raincoat?", ["It is cold.", "It snows.", "It often rains.", "It is windy."], 2, "Mùa mưa nên mang áo mưa."),
      ],
    },
  },
  {
    order: 6,
    title: "Sở thích và thời gian rảnh",
    description: "can / can't, like / love / hate + V-ing. Nghe: VOA Let's Learn English.",
    grammar: {
      md: `## Nói về khả năng và sở thích

**can / can't + động từ nguyên mẫu** (khả năng):
- *I **can swim**, but I **can't dance**.* (không thêm s: *She can play*, không *She cans*)
- ***Can** you **cook**? — Yes, I can. / No, I can't.*

**like / love / enjoy / hate + V-ing** (sở thích):
- *I **love reading**. She **enjoys cooking**. They **hate getting up** early.*
- Phủ định: *He **doesn't like watching** football.*

**Would like + to V** (muốn — lịch sự): *I'**d like to** go to the cinema.*

> *I like swimming* (thích bơi — nói chung) khác *I'd like to swim* (muốn bơi — bây giờ / lần này).`,
      questions: [
        q("My sister ___ play the piano very well.", ["cans", "can", "can to", "is can"], 1, "can không thêm s và theo sau là động từ nguyên mẫu."),
        q("I enjoy ___ to music.", ["listen", "to listen", "listening", "listens"], 2, "enjoy + V-ing."),
        q("He doesn't like ___ early.", ["get up", "getting up", "gets up", "got up"], 1, "like + V-ing."),
        q("I'd like ___ a coffee, please.", ["have", "having", "to have", "has"], 2, "would like + to V."),
        q("___ you speak French? — No, I can't.", ["Do", "Are", "Can", "Does"], 2, "Trả lời No, I can't → câu hỏi Can you…?"),
      ],
    },
    vocab: [
      ["free time", "thời gian rảnh", "What do you do in your free time?"],
      ["hobby", "sở thích", "My hobby is painting."],
      ["play the guitar", "chơi đàn ghi-ta", "He can play the guitar."],
      ["go swimming", "đi bơi", "We go swimming on Sundays."],
      ["watch films", "xem phim", "I love watching films."],
      ["read books", "đọc sách", "She enjoys reading books."],
      ["draw", "vẽ", "Can you draw a cat?"],
      ["cook", "nấu ăn", "My dad loves cooking."],
      ["bored", "chán", "I feel bored at home."],
      ["party", "bữa tiệc", "There is a birthday party tonight."],
    ],
    vocabQuestions: [
      q("I have nothing to do. I feel ___.", ["happy", "bored", "busy", "hungry"], 1, "bored = chán."),
      q("My ___ is collecting stamps.", ["hobby", "job", "party", "subject"], 0, "hobby = sở thích."),
      q("We ___ swimming every weekend.", ["play", "do", "go", "make"], 2, "go swimming."),
      q("Chọn từ có nghĩa \"bữa tiệc\".", ["party", "picnic", "meeting", "class"], 0, "party = bữa tiệc."),
    ],
    listening: { voa: "lle1-13" },
    reading: {
      title: "The weekend club",
      paragraphs: [
        "Every Saturday morning, the youth centre in our town has a free club for teenagers. You can try a new hobby every month.",
        "This month the club has a guitar class. Many students can't play an instrument, but the teacher is very patient. My friend Hai loves it. He practises every evening now!",
        "There is also a drawing class. I can't draw very well, but I enjoy it because it is relaxing. Next month there is a cooking class, and I'd like to learn to make spring rolls.",
        "The club is great for students who feel bored at weekends. You can meet new friends and learn something new.",
      ],
      questions: [
        q("When does the club meet?", ["Every Friday evening", "Every Saturday morning", "Every Sunday", "Every evening"], 1, "\"Every Saturday morning\""),
        q("How much does the club cost?", ["It's free.", "A little money", "It's expensive.", "The text doesn't say."], 0, "\"a free club for teenagers\""),
        q("Why does the writer enjoy the drawing class?", ["He draws very well.", "It is relaxing.", "Hai is there.", "It is easy."], 1, "\"I enjoy it because it is relaxing.\""),
        q("What would the writer like to learn next month?", ["To play the guitar", "To draw", "To make spring rolls", "To swim"], 2, "\"I'd like to learn to make spring rolls.\""),
      ],
    },
    writing: "Email kể về thời tiết nơi bạn sống",
    speaking: "Một ngày lễ bạn thích",
  },
];
