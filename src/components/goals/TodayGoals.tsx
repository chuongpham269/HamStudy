import Link from "next/link";
import type { GoalDayView } from "@/lib/goal-store";
import { formatTarget, GOAL_KIND_LABEL } from "@/lib/goals";

/** Dashboard card: today's goals with progress. */
export function TodayGoals({ day }: { day: GoalDayView }) {
  return (
    <section className="rounded-2xl bg-white p-5 ring-1 ring-gray-200">
      <div className="flex items-baseline justify-between gap-2">
        <h2 className="font-semibold text-gray-900">Mục tiêu hôm nay</h2>
        {day.percent !== null && <span className="text-2xl font-bold tabular-nums text-gray-900">{day.percent}%</span>}
      </div>
      {day.off ? (
        <p className="mt-3 text-sm text-gray-500">Hôm nay là ngày nghỉ 🌿</p>
      ) : day.items.length === 0 ? (
        <p className="mt-3 text-sm text-gray-500">Bạn chưa đặt mục tiêu cho hôm nay.</p>
      ) : (
        <ul className="mt-3 grid gap-3 sm:grid-cols-2">
          {day.items.map((it) => (
            <li key={`${it.kind}-${it.unit}`} className="space-y-1">
              <div className="flex justify-between gap-2 text-sm">
                <span className="text-gray-700">{GOAL_KIND_LABEL[it.kind]}</span>
                <span className="tabular-nums text-gray-500">
                  {Math.min(it.done, it.target)}/{formatTarget(it)}
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-gray-100" aria-hidden>
                <div className={`h-full rounded-full ${it.percent >= 100 ? "bg-green-500" : "bg-blue-500"}`} style={{ width: `${it.percent}%` }} />
              </div>
            </li>
          ))}
        </ul>
      )}
      <Link href="/goals" className="mt-4 inline-block text-sm font-medium text-blue-600 hover:underline">
        {day.items.length || day.off ? "Xem và sửa mục tiêu →" : "Đặt mục tiêu →"}
      </Link>
    </section>
  );
}
