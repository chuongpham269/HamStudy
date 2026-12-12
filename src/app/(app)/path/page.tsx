import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { getCurrentUser } from "@/lib/auth";
import { PASS_PERCENT } from "@/lib/path";
import { getPathOverview, type UnitCard } from "@/lib/path-store";

export const instant = false;

export const metadata: Metadata = { title: "Lộ trình học" };

const STATE_STYLE: Record<UnitCard["state"], { badge: string; label: string; card: string }> = {
  passed: { badge: "bg-emerald-100 text-emerald-700", label: "✓ Đã qua", card: "ring-emerald-200 hover:ring-emerald-300" },
  open: { badge: "bg-orange-100 text-orange-700", label: "Đang học", card: "ring-2 ring-orange-300 hover:ring-orange-400" },
  review: { badge: "bg-slate-100 text-slate-600", label: "Ôn tập", card: "ring-slate-200 hover:ring-slate-300" },
  locked: { badge: "bg-slate-100 text-slate-400", label: "🔒 Chưa mở", card: "ring-slate-200 opacity-60" },
};

function UnitTile({ unit }: { unit: UnitCard }) {
  const s = STATE_STYLE[unit.state];
  const body = (
    <>
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-bold text-slate-400">
          {unit.level} · Unit {unit.order}
        </span>
        <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${s.badge}`}>{s.label}</span>
      </div>
      <p className="mt-1.5 font-semibold text-slate-900">{unit.title}</p>
      {unit.description && <p className="mt-1 line-clamp-2 text-xs text-slate-500">{unit.description}</p>}
      {unit.bestPercent != null && <p className="mt-2 text-xs font-medium text-slate-500">Điểm cao nhất: {unit.bestPercent}%</p>}
    </>
  );
  const cls = `block rounded-2xl bg-white p-4 shadow-xs ring-1 transition-all ${s.card}`;
  return unit.state === "locked" ? (
    <div className={cls} aria-disabled>
      {body}
    </div>
  ) : (
    <Link href={`/units/${unit.id}`} className={`${cls} hover:-translate-y-px hover:shadow-sm`}>
      {body}
    </Link>
  );
}

async function PathContent() {
  const user = await getCurrentUser();
  if (!user) redirect("/login?next=/path");
  const path = await getPathOverview(user.id);
  if (!path) redirect("/placement");

  const current = path.levels.flatMap((l) => l.units).find((u) => u.state === "open");
  const pendingExam = path.levels.find((l) => l.exam.open);

  return (
    <>
      <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-sky-950 to-slate-900 p-6 text-white shadow-md">
        <p className="text-sm text-slate-300">Cấp xuất phát: {path.startLevel} · Qua bài khi đạt từ {PASS_PERCENT}%</p>
        {pendingExam ? (
          <>
            <p className="mt-1 text-xl font-bold">Đến lúc thi lên cấp {pendingExam.level}!</p>
            <Link
              href={`/path/level/${pendingExam.level}`}
              className="mt-4 inline-block rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-2.5 text-sm font-bold"
            >
              Vào bài thi lên cấp →
            </Link>
          </>
        ) : current ? (
          <>
            <p className="mt-1 text-xl font-bold">
              Tiếp theo: {current.level} · Unit {current.order} — {current.title}
            </p>
            <Link
              href={`/units/${current.id}`}
              className="mt-4 inline-block rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-2.5 text-sm font-bold"
            >
              Học tiếp →
            </Link>
          </>
        ) : (
          <p className="mt-1 text-xl font-bold">🎓 Bạn đã hoàn thành toàn bộ lộ trình!</p>
        )}
      </div>

      {path.levels.map(({ level, units, exam }) => (
        <section key={level} className="mt-8">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="text-xl font-black text-slate-900">Cấp {level}</h2>
            <span className="text-xs font-semibold text-slate-500">
              {units.filter((u) => u.state === "passed").length}/{units.length} Unit
            </span>
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {units.map((u) => (
              <UnitTile key={u.id} unit={u} />
            ))}
            <div
              className={`rounded-2xl p-4 ring-1 ${
                exam.passed ? "bg-emerald-50 ring-emerald-200" : exam.open ? "bg-amber-50 ring-2 ring-amber-300" : "bg-slate-50 ring-slate-200"
              }`}
            >
              <p className="text-xs font-bold text-slate-400">Bài thi lên cấp {level}</p>
              <p className="mt-1.5 font-semibold text-slate-900">Trắc nghiệm + Viết + Nói</p>
              {exam.passed ? (
                <p className="mt-2 text-sm font-bold text-emerald-700">✓ Đã qua</p>
              ) : exam.open ? (
                <Link href={`/path/level/${level}`} className="mt-2 inline-block text-sm font-bold text-amber-700 hover:underline">
                  Vào thi →
                </Link>
              ) : (
                <p className="mt-2 text-xs text-slate-500">
                  {units.every((u) => u.state === "review") ? "Đã miễn theo kiểm tra đầu vào" : "Mở khi qua hết các Unit của cấp"}
                </p>
              )}
            </div>
          </div>
        </section>
      ))}
    </>
  );
}

export default function PathPage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8 sm:py-10">
      <h1 className="mb-5 text-2xl font-black text-slate-900 sm:text-3xl">Lộ trình học</h1>
      <Suspense fallback={<div className="h-40 animate-pulse rounded-2xl bg-slate-200" />}>
        <PathContent />
      </Suspense>
    </main>
  );
}
