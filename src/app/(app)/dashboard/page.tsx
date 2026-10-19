import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { MasteryChart } from "@/components/dashboard/MasteryChart";
import { MinutesChart } from "@/components/dashboard/MinutesChart";
import { StreakCalendar } from "@/components/dashboard/StreakCalendar";
import { TodayGoals } from "@/components/goals/TodayGoals";
import { getCurrentUser } from "@/lib/auth";
import { getDashboardStats, type DashboardStats } from "@/lib/dashboard";
import { getTodayGoals, type GoalDayView } from "@/lib/goal-store";

export const metadata: Metadata = { title: "Bảng điều khiển" };

function StatTile({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="rounded-2xl bg-white p-4 ring-1 ring-gray-200">
      <p className="text-sm text-gray-500">{label}</p>
      <p className="mt-1 text-3xl font-bold tabular-nums text-gray-900">{value}</p>
      {sub && <p className="mt-0.5 text-xs text-gray-500">{sub}</p>}
    </div>
  );
}

function formatHours(minutes: number) {
  if (minutes < 60) return `${minutes} phút`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m ? `${h} giờ ${m}p` : `${h} giờ`;
}

function DueToday({ due }: { due: DashboardStats["dueToday"] }) {
  return (
    <section className="rounded-2xl bg-white p-5 ring-1 ring-gray-200">
      <div className="flex items-baseline justify-between gap-2">
        <h2 className="font-semibold text-gray-900">Từ cần ôn hôm nay</h2>
        <span className="text-sm text-gray-500">{due.total} từ</span>
      </div>
      {due.total === 0 ? (
        <p className="mt-4 text-sm text-gray-500">Không có từ nào đến hạn. Tuyệt vời!</p>
      ) : (
        <>
          <ul className="mt-3 flex flex-wrap gap-2">
            {due.words.map((w) => (
              <li key={`${w.deckId}-${w.headword}`} className="rounded-lg bg-gray-50 px-2.5 py-1.5 text-sm ring-1 ring-gray-200">
                <span className="font-medium text-gray-900">{w.headword}</span>
                {w.meaningVi && <span className="text-gray-500"> · {w.meaningVi}</span>}
              </li>
            ))}
            {due.total > due.words.length && (
              <li className="px-1 py-1.5 text-sm text-gray-500">+{due.total - due.words.length} từ khác</li>
            )}
          </ul>
          <ul className="mt-4 space-y-2">
            {due.decks.map((d) => (
              <li key={d.deckId} className="flex items-center justify-between gap-3">
                <span className="min-w-0 truncate text-sm text-gray-700">
                  {d.name} <span className="text-gray-500">({d.count})</span>
                </span>
                <Link
                  href={`/flashcards/${d.deckId}/review`}
                  className="shrink-0 rounded-lg bg-blue-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-700"
                >
                  Ôn ngay
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}

async function Dashboard({ searchParams }: { searchParams: PageProps<"/dashboard">["searchParams"] }) {
  const user = await getCurrentUser();
  if (!user) redirect("/login?next=/dashboard");
  const { welcome } = await searchParams;

  let stats: DashboardStats | null = null;
  let goals: GoalDayView | null = null;
  try {
    [stats, goals] = await Promise.all([getDashboardStats(user.id), getTodayGoals(user.id)]);
  } catch (err) {
    console.error("dashboard stats failed", err);
  }

  return (
    <>
      {welcome === "1" && (
        <div role="status" className="mb-6 rounded-lg bg-green-50 px-4 py-3 text-sm text-green-800 ring-1 ring-green-200">
          Tạo tài khoản thành công!
        </div>
      )}
      <h1 className="text-2xl font-semibold sm:text-3xl">Xin chào {user.fullName}</h1>

      {!stats ? (
        <p role="alert" className="mt-6 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700 ring-1 ring-red-200">
          Không tải được số liệu học tập. Vui lòng tải lại trang.
        </p>
      ) : (
        <div className="mt-6 space-y-5">
          {goals && <TodayGoals day={goals} />}
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <StatTile label="Chuỗi ngày học" value={`${stats.streak} 🔥`} sub={stats.streak ? "ngày liên tiếp" : "Học hôm nay để bắt đầu chuỗi"} />
            <StatTile label="Từ đã học" value={String(stats.totalCards)} sub={`${stats.mastery.MASTERED} từ đã thuộc`} />
            <StatTile
              label="Giờ học (30 ngày)"
              value={formatHours(stats.minutes.last30.watch + stats.minutes.last30.read)}
              sub={`7 ngày: ${formatHours(stats.minutes.last7.watch + stats.minutes.last7.read)}`}
            />
            <StatTile label="Bài thi hoàn thành" value={String(stats.examsCompleted)} />
          </div>

          <div className="grid gap-5 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <MinutesChart activity30={stats.activity30} />
            </div>
            <div className="lg:col-span-2">
              <MasteryChart mastery={stats.mastery} decks={stats.decks} />
            </div>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            <StreakCalendar activity30={stats.activity30} streak={stats.streak} />
            <DueToday due={stats.dueToday} />
          </div>
        </div>
      )}
    </>
  );
}

function DashboardSkeleton() {
  return (
    <div className="space-y-5" aria-busy="true">
      <div className="h-8 w-56 animate-pulse rounded bg-gray-200" />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="h-24 animate-pulse rounded-2xl bg-gray-200" />
        ))}
      </div>
      <div className="grid gap-5 lg:grid-cols-5">
        <div className="h-72 animate-pulse rounded-2xl bg-gray-200 lg:col-span-3" />
        <div className="h-72 animate-pulse rounded-2xl bg-gray-200 lg:col-span-2" />
      </div>
    </div>
  );
}

export default function DashboardPage({ searchParams }: PageProps<"/dashboard">) {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:py-10">
      <Suspense fallback={<DashboardSkeleton />}>
        <Dashboard searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
