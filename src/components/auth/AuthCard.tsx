import Image from "next/image";
import Link from "next/link";
import { ThemeToggle } from "@/components/theme/ThemeToggle";

const PERKS = [
  { icon: "🧭", title: "Lộ trình A1 → C2", text: "Kiểm tra đầu vào, học đúng cấp của bạn." },
  { icon: "🎧", title: "Nghe · Đọc · Ngữ pháp", text: "Mỗi Unit đủ 4 phần, qua bài khi đạt 70%." },
  { icon: "🧠", title: "Flashcard thông minh", text: "Ôn từ vựng đúng lúc sắp quên." },
];

const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];

/** Brand panel shown beside the form on large screens. */
function BrandPanel() {
  return (
    <aside className="theme-fixed relative hidden overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 to-brand-800 p-10 text-white lg:flex lg:flex-col">
      {/* soft decorative shapes, low opacity so nothing glows */}
      <div aria-hidden className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-white/10" />
      <div aria-hidden className="absolute -bottom-32 -left-16 h-80 w-80 rounded-full bg-accent-400/15" />

      <Link href="/" className="relative flex items-center gap-2.5" aria-label="HamStudy – Trang chủ">
        <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white shadow-soft">
          <Image src="/logo.png" alt="" width={36} height={36} className="h-8 w-8" />
        </span>
        <span className="text-xl font-black tracking-tight">HamStudy</span>
      </Link>

      <div className="relative mt-12">
        <h2 className="text-3xl leading-tight font-black xl:text-4xl">
          Học tiếng Anh
          <br />
          <span className="text-accent-200">từng bước vững chắc.</span>
        </h2>
        <p className="mt-3 max-w-sm text-sm text-brand-100">Một lộ trình rõ ràng, tiến độ được lưu tự động sau mỗi bài học.</p>
      </div>

      <ul className="relative mt-8 space-y-3">
        {PERKS.map((p) => (
          <li key={p.title} className="flex items-start gap-3 rounded-2xl bg-white/10 p-3.5 ring-1 ring-white/15">
            <span aria-hidden className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/15 text-lg">
              {p.icon}
            </span>
            <div>
              <p className="text-sm font-bold">{p.title}</p>
              <p className="text-xs text-brand-100">{p.text}</p>
            </div>
          </li>
        ))}
      </ul>

      <div className="relative mt-auto pt-10">
        <p className="text-xs font-semibold tracking-wide text-brand-200 uppercase">Các cấp độ</p>
        <div className="mt-2 flex items-center gap-1.5">
          {LEVELS.map((l, i) => (
            <span key={l} className="flex items-center gap-1.5">
              <span className="rounded-lg bg-white/15 px-2.5 py-1 text-xs font-bold ring-1 ring-white/20">{l}</span>
              {i < LEVELS.length - 1 && <span aria-hidden className="h-px w-3 bg-white/30" />}
            </span>
          ))}
        </div>
      </div>
    </aside>
  );
}

export function AuthCard({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <main className="relative flex flex-1 items-center justify-center px-4 py-8 sm:py-12">
      <ThemeToggle className="absolute top-4 right-4 bg-white" />
      <div className="grid w-full max-w-5xl gap-6 lg:grid-cols-2 lg:gap-8">
        <BrandPanel />

        <div className="flex flex-col justify-center">
          {/* compact brand for small screens */}
          <Link href="/" className="mb-6 flex items-center justify-center gap-2 lg:hidden" aria-label="HamStudy – Trang chủ">
            <Image src="/logo.png" alt="" width={40} height={40} className="h-10 w-10" />
            <Image src="/hamstudy.png" alt="HamStudy" width={132} height={28} className="h-7 w-auto" />
          </Link>

          <div className="surface mx-auto w-full max-w-md p-6 sm:p-8">
            <h1 className="text-2xl font-black tracking-tight text-slate-800 sm:text-[28px]">{title}</h1>
            {subtitle && <p className="mt-1.5 text-sm text-slate-500">{subtitle}</p>}
            <div className="mt-7">{children}</div>
          </div>

          <p className="mt-5 text-center text-xs text-slate-400">© HamStudy · Học tiếng Anh theo lộ trình</p>
        </div>
      </div>
    </main>
  );
}
