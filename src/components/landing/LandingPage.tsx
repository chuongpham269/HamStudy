import Image from "next/image";
import Link from "next/link";

const FEATURES = [
  {
    icon: "🎬",
    title: "Giải trí có phụ đề song ngữ",
    text: "Xem phim, đọc truyện theo cấp độ A1–C2. Bấm vào bất kỳ từ nào để xem nghĩa, phiên âm và ví dụ.",
  },
  {
    icon: "🎯",
    title: "Luyện 4 kỹ năng",
    text: "Nghe, Nói, Đọc, Viết và Ngữ pháp, chia theo cấp độ để bạn học đúng sức mình.",
  },
  {
    icon: "🗣️",
    title: "AI chấm Nói và Viết",
    text: "Ghi âm hoặc viết bài, AI chấm theo tiêu chí kiểu IELTS, sửa lỗi và gợi ý từ vựng hay hơn.",
  },
  {
    icon: "📝",
    title: "Luyện thi trọn bộ",
    text: "Làm từng kỹ năng hoặc đề đủ 4 phần Nghe → Đọc → Viết → Nói, có đồng hồ và điểm ước tính.",
  },
  {
    icon: "🧠",
    title: "Flashcard thông minh",
    text: "Lưu từ chỉ với một cú bấm, ôn đúng lúc sắp quên nhờ thuật toán lặp lại ngắt quãng.",
  },
  {
    icon: "📅",
    title: "Mục tiêu và chuỗi ngày học",
    text: "Đặt mục tiêu cho từng ngày trong tuần, theo dõi tiến độ tự động và giữ chuỗi ngày học.",
  },
];

const STEPS = [
  { title: "Tạo tài khoản", text: "Miễn phí, chỉ cần email và xác minh bằng mã gửi về hộp thư." },
  { title: "Chọn cấp độ và mục tiêu", text: "Chọn trình độ từ A1 đến C2 và lịch học phù hợp với bạn." },
  { title: "Học mỗi ngày", text: "Xem, đọc, luyện nói, viết và ôn từ vựng. Tiến độ được ghi lại tự động." },
];

const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];

const primaryBtn =
  "inline-flex items-center justify-center rounded-xl bg-sky-600 px-5 py-3 text-base font-semibold text-white shadow-sm transition hover:bg-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600";
const secondaryBtn =
  "inline-flex items-center justify-center rounded-xl bg-white px-5 py-3 text-base font-semibold text-slate-800 ring-1 ring-slate-300 transition hover:bg-slate-50";

/** Sample of the one-click dictionary, as a static illustration. */
function WordPreview() {
  return (
    <div className="w-full max-w-sm rounded-2xl bg-white p-5 text-left shadow-xl ring-1 ring-slate-200">
      <p className="text-sm leading-6 text-slate-600">
        We got caught in a sudden{" "}
        <span className="rounded bg-sky-100 px-1 font-medium text-sky-800 underline decoration-sky-400 decoration-2 underline-offset-2">shower</span>{" "}
        on the way home.
      </p>
      <div className="mt-4 space-y-3 rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200">
        <p className="flex items-baseline gap-2">
          <span className="text-lg font-bold text-slate-900">shower</span>
          <span className="text-xs text-slate-500">
            US <span className="font-mono">/ˈʃaʊ.ɚ/</span>
          </span>
          <span aria-hidden className="text-slate-400">
            🔊
          </span>
        </p>
        <div className="space-y-1 text-sm">
          <p>
            <span className="mr-1.5 text-slate-500">n.</span>
            <span className="font-semibold text-slate-900">cơn mưa rào</span>
          </p>
          <p className="text-slate-700">
            We got caught in a sudden <span className="font-medium text-pink-600">shower</span>.{" "}
            <span className="text-slate-500">Chúng tôi bị mắc một cơn mưa rào.</span>
          </p>
        </div>
        <div className="space-y-1 text-sm">
          <p>
            <span className="mr-1.5 text-slate-500">v.</span>
            <span className="font-semibold text-slate-900">tắm vòi sen</span>
          </p>
          <p className="text-slate-700">
            I <span className="font-medium text-pink-600">shower</span> every morning.{" "}
            <span className="text-slate-500">Tôi tắm vòi sen mỗi sáng.</span>
          </p>
        </div>
      </div>
      <p className="mt-3 text-xs text-slate-400">Bấm vào từ trong phim hoặc truyện để tra ngay.</p>
    </div>
  );
}

/** Public home page for visitors who are not signed in. */
export function LandingPage() {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-white">
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4">
          <Link href="/" aria-label="HamStudy" className="flex shrink-0 items-center gap-2">
            <Image src="/logo.png" alt="" width={40} height={40} priority className="h-9 w-9" />
            <Image src="/hamstudy.png" alt="HamStudy" width={132} height={28} priority className="hidden h-6 w-auto min-[400px]:block sm:h-7" />
          </Link>
          <nav className="flex shrink-0 items-center gap-1 sm:gap-2">
            <Link href="/login" className="whitespace-nowrap rounded-xl px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100">
              Đăng nhập
            </Link>
            <Link href="/register" className="whitespace-nowrap rounded-xl bg-sky-600 px-3 py-2 text-sm font-semibold text-white hover:bg-sky-700">
              Đăng ký
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-b from-sky-50 to-white">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:py-20 lg:grid-cols-2">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold text-sky-700 ring-1 ring-sky-200">
                Học tiếng Anh trực tuyến miễn phí
              </p>
              <h1 className="mt-4 text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-5xl">
                Học tiếng Anh qua phim, truyện và <span className="text-sky-600">AI chấm bài</span>
              </h1>
              <p className="mt-4 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
                Xem nội dung bạn thích với phụ đề song ngữ, tra từ chỉ một cú bấm, luyện đủ 4 kỹ năng và nhận góp ý chi tiết cho bài nói, bài viết.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/register" className={primaryBtn}>
                  Bắt đầu học miễn phí
                </Link>
                <Link href="/login" className={secondaryBtn}>
                  Tôi đã có tài khoản
                </Link>
              </div>
              <ul className="mt-8 flex flex-wrap items-center gap-2" aria-label="Cấp độ">
                {LEVELS.map((l) => (
                  <li key={l} className="rounded-lg bg-white px-2.5 py-1 text-xs font-bold text-slate-700 ring-1 ring-slate-200">
                    {l}
                  </li>
                ))}
                <li className="text-xs text-slate-500">Mọi trình độ, từ mới bắt đầu đến nâng cao</li>
              </ul>
            </div>
            <div className="flex justify-center lg:justify-end">
              <WordPreview />
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="mx-auto max-w-6xl px-4 py-14 sm:py-20" aria-labelledby="features-title">
          <h2 id="features-title" className="text-center text-2xl font-bold text-slate-900 sm:text-3xl">
            Mọi thứ bạn cần để tiến bộ mỗi ngày
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">
            Một nơi để giải trí, luyện kỹ năng và luyện thi, với tiến độ được theo dõi tự động.
          </p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <li key={f.title} className="rounded-2xl bg-white p-5 ring-1 ring-slate-200 transition hover:shadow-md hover:ring-sky-200">
                <span aria-hidden className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-2xl">
                  {f.icon}
                </span>
                <h3 className="mt-4 font-bold text-slate-900">{f.title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-slate-600">{f.text}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* How it works */}
        <section className="bg-slate-50" aria-labelledby="steps-title">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
            <h2 id="steps-title" className="text-center text-2xl font-bold text-slate-900 sm:text-3xl">
              Bắt đầu chỉ với 3 bước
            </h2>
            <ol className="mt-10 grid gap-4 md:grid-cols-3">
              {STEPS.map((s, i) => (
                <li key={s.title} className="rounded-2xl bg-white p-5 ring-1 ring-slate-200">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-sky-600 font-bold text-white">{i + 1}</span>
                  <h3 className="mt-4 font-bold text-slate-900">{s.title}</h3>
                  <p className="mt-1.5 text-sm leading-6 text-slate-600">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Final call to action */}
        <section className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
          <div className="rounded-3xl bg-gradient-to-br from-sky-600 to-blue-700 px-6 py-10 text-center text-white sm:px-10 sm:py-14">
            <Image src="/logo.png" alt="" width={72} height={72} className="mx-auto h-16 w-16 rounded-full bg-white p-1" />
            <h2 className="mt-4 text-2xl font-bold sm:text-3xl">Sẵn sàng học cùng HamStudy?</h2>
            <p className="mx-auto mt-2 max-w-xl text-sky-100">Tạo tài khoản miễn phí và bắt đầu bài học đầu tiên ngay hôm nay.</p>
            <Link
              href="/register"
              className="mt-6 inline-flex items-center justify-center rounded-xl bg-white px-6 py-3 font-semibold text-sky-700 shadow-sm transition hover:bg-sky-50"
            >
              Đăng ký miễn phí
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-sm text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} HamStudy</p>
          <nav className="flex gap-4">
            <Link href="/login" className="hover:text-slate-800">
              Đăng nhập
            </Link>
            <Link href="/register" className="hover:text-slate-800">
              Đăng ký
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
