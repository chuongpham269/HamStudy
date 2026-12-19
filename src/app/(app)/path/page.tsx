import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { getCurrentUser } from "@/lib/auth";
import { LEVEL_THEME } from "@/components/path/level-theme";
import { PASS_PERCENT, PATH_LEVELS, type PathLevel } from "@/lib/path";
import { getPathOverview, type LevelExamStatus, type UnitCard } from "@/lib/path-store";

export const instant = false;

export const metadata: Metadata = { title: "Lộ trình học" };

const STATE_BADGE: Record<UnitCard["state"], { cls: string; label: string }> = {
  passed: { cls: "bg-emerald-100 text-emerald-700", label: "✓ Đã qua" },
  open: { cls: "bg-accent-100 text-accent-600", label: "Đang học" },
  review: { cls: "bg-slate-100 text-slate-600", label: "Ôn tập" },
  locked: { cls: "bg-slate-100 text-slate-500", label: "🔒 Chưa mở" },
};

/** Overall progress as a soft ring (no glow). */
function ProgressRing({ done, total }: { done: number; total: number }) {
  const pct = total ? Math.round((done / total) * 100) : 0;
  const r = 34;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative grid h-24 w-24 shrink-0 place-items-center">
      <svg viewBox="0 0 80 80" className="absolute inset-0 -rotate-90" aria-hidden>
        <circle cx="40" cy="40" r={r} fill="none" strokeWidth="7" className="stroke-brand-100" />
        <circle
          cx="40"
          cy="40"
          r={r}
          fill="none"
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c - (c * pct) / 100}
          className="stroke-brand-500 transition-all"
        />
      </svg>
      <div className="text-center leading-tight">
        <p className="text-xl font-black text-brand-700">{pct}%</p>
        <p className="text-[11px] font-semibold text-slate-500">
          {done}/{total} Unit
        </p>
      </div>
    </div>
  );
}

function UnitTile({ unit, level }: { unit: UnitCard; level: PathLevel }) {
  const theme = LEVEL_THEME[level];
  const badge = STATE_BADGE[unit.state];
  const locked = unit.state === "locked";
  const body = (
    <div className="flex gap-3">
      <span
        className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl text-sm font-black ${
          locked ? "bg-slate-100 text-slate-400" : unit.state === "passed" ? "bg-emerald-100 text-emerald-700" : theme.chip
        }`}
      >
        {unit.state === "passed" ? "✓" : unit.order}
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-slate-500">Unit {unit.order}</span>
          <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${badge.cls}`}>{badge.label}</span>
        </div>
        <p className={`mt-1 font-bold ${locked ? "text-slate-500" : "text-slate-800"}`}>{unit.title}</p>
        {unit.description && <p className="mt-1 line-clamp-2 text-xs text-slate-500">{unit.description}</p>}
        {unit.bestPercent != null && <p className="mt-2 text-xs font-semibold text-emerald-700">Điểm cao nhất: {unit.bestPercent}%</p>}
        {unit.state === "open" && <p className={`mt-2 text-xs font-bold ${theme.text}`}>Vào học →</p>}
      </div>
    </div>
  );
  if (locked) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white/60 p-4" aria-disabled>
        {body}
      </div>
    );
  }
  const accent =
    unit.state === "open"
      ? `ring-2 ${theme.ring} shadow-lift`
      : unit.state === "passed"
        ? "ring-1 ring-emerald-200"
        : "ring-1 ring-slate-200/70";
  return (
    <Link
      href={`/units/${unit.id}`}
      className={`block rounded-2xl bg-white p-4 shadow-soft transition duration-150 hover:-translate-y-0.5 hover:shadow-lift ${accent}`}
    >
      {body}
    </Link>
  );
}

function ExamTile({ level, exam, placedAbove }: { level: PathLevel; exam: LevelExamStatus; placedAbove: boolean }) {
  const theme = LEVEL_THEME[level];
  const cls = exam.passed
    ? "bg-emerald-50 ring-1 ring-emerald-200"
    : exam.ready
      ? `${theme.soft} ring-2 ${theme.ring} shadow-lift`
      : "bg-white/60 ring-1 ring-slate-200/70";
  return (
    <div className={`rounded-2xl p-4 ${cls}`}>
      <div className="flex gap-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-lg shadow-soft" aria-hidden>
          🏆
        </span>
        <div className="min-w-0">
          <p className="text-xs font-semibold text-slate-500">Bài thi lên cấp {level}</p>
          <p className="mt-1 font-bold text-slate-800">Trắc nghiệm + Viết + Nói</p>
          {exam.passed ? (
            <p className="mt-2 text-sm font-bold text-emerald-700">✓ Đã qua</p>
          ) : exam.ready ? (
            <Link href={`/path/level/${level}`} className="btn-primary mt-3 px-4 py-2 text-xs">
              Vào thi →
            </Link>
          ) : exam.open ? (
            <>
              <p className="mt-1 text-xs text-slate-500">Chưa học hết vẫn thi được. Qua bài thi sẽ mở khóa mọi Unit đến hết cấp {level}.</p>
              <Link href={`/path/level/${level}`} className="btn-secondary mt-3 px-4 py-2 text-xs">
                Thi vượt cấp →
              </Link>
            </>
          ) : (
            <p className="mt-2 text-xs text-slate-500">{placedAbove ? "Đã miễn theo kiểm tra đầu vào" : "Đã miễn nhờ qua bài thi cấp cao hơn"}</p>
          )}
        </div>
      </div>
    </div>
  );
}

async function PathContent() {
  const user = await getCurrentUser();
  if (!user) redirect("/login?next=/path");
  const path = await getPathOverview(user.id);
  if (!path) redirect("/placement");

  const all = path.levels.flatMap((l) => l.units);
  const current = all.find((u) => u.state === "open");
  const pendingExam = path.levels.find((l) => l.exam.ready);
  const finished = all.filter((u) => u.state === "passed" || u.state === "review").length;

  return (
    <>
      <div className="surface relative overflow-hidden bg-gradient-to-br from-brand-50 via-transparent to-accent-50 p-6 sm:p-7">
        <div className="flex flex-wrap items-center gap-5">
          <div className="min-w-0 flex-1">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-brand-700 ring-1 ring-brand-100">
              Cấp xuất phát {path.startLevel} · Qua bài khi đạt từ {PASS_PERCENT}%
            </p>
            {pendingExam ? (
              <>
                <p className="mt-3 text-xl font-black text-slate-800 sm:text-2xl">Đến lúc thi lên cấp {pendingExam.level}!</p>
                <Link href={`/path/level/${pendingExam.level}`} className="btn-primary mt-4">
                  Vào bài thi lên cấp →
                </Link>
              </>
            ) : current ? (
              <>
                <p className="mt-3 text-sm font-semibold text-slate-500">
                  Tiếp theo · {current.level} · Unit {current.order}
                </p>
                <p className="mt-0.5 text-xl font-black text-slate-800 sm:text-2xl">{current.title}</p>
                <Link href={`/units/${current.id}`} className="btn-primary mt-4">
                  Học tiếp →
                </Link>
              </>
            ) : (
              <p className="mt-3 text-xl font-black text-slate-800">🎓 Bạn đã hoàn thành toàn bộ lộ trình!</p>
            )}
          </div>
          <ProgressRing done={finished} total={all.length} />
        </div>
      </div>

      {path.levels.map(({ level, units, exam }) => {
        const theme = LEVEL_THEME[level];
        const passedCount = units.filter((u) => u.state === "passed" || u.state === "review").length;
        const placedAbove = PATH_LEVELS.indexOf(level) < PATH_LEVELS.indexOf(path.startLevel);
        return (
          <section key={level} className="mt-9" aria-labelledby={`level-${level}`}>
            <div className="flex flex-wrap items-center gap-3">
              <span className={`grid h-11 w-11 place-items-center rounded-2xl text-base font-black ${theme.chip}`}>{level}</span>
              <div className="min-w-0 flex-1">
                <h2 id={`level-${level}`} className="text-lg font-black text-slate-800">
                  Cấp {level} · {theme.name}
                </h2>
                <div className="mt-1.5 flex items-center gap-2">
                  <div className="h-1.5 w-full max-w-56 overflow-hidden rounded-full bg-slate-200/70">
                    <div className={`h-full rounded-full ${theme.bar}`} style={{ width: `${units.length ? (passedCount / units.length) * 100 : 0}%` }} />
                  </div>
                  <span className="shrink-0 text-xs font-semibold text-slate-500">
                    {passedCount}/{units.length} Unit
                  </span>
                </div>
              </div>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {units.map((u) => (
                <UnitTile key={u.id} unit={u} level={level} />
              ))}
              <ExamTile level={level} exam={exam} placedAbove={placedAbove} />
            </div>
          </section>
        );
      })}
    </>
  );
}

export default function PathPage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8 sm:py-10">
      <h1 className="mb-5 text-2xl font-black text-slate-800 sm:text-3xl">Lộ trình học</h1>
      <Suspense fallback={<div className="h-40 animate-pulse rounded-2xl bg-slate-200/70" />}>
        <PathContent />
      </Suspense>
    </main>
  );
}
