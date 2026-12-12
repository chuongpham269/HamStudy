import { PART_LABEL } from "@/lib/bundles";
import type { BundleSummary } from "@/lib/bundle-scoring";

/** Final per-skill and overall estimate of a full test. */
export function BundleSummaryView({ summary }: { summary: BundleSummary }) {
  const showBand = summary.overallBand !== null;
  return (
    <section className="rounded-2xl bg-white p-5 ring-1 ring-slate-200 sm:p-6">
      <p className="text-sm text-slate-500">Điểm ước tính tổng</p>
      <p className="text-4xl font-bold text-brand-700">
        {showBand ? summary.overallBand : `${summary.overallPercent}%`}
        {showBand && <span className="text-base font-medium text-slate-400"> / 9 · {summary.overallPercent}%</span>}
      </p>
      <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {summary.parts.map((p) => (
          <div key={p.skill} className="rounded-xl bg-slate-50 p-3">
            <dt className="text-xs text-slate-500">{PART_LABEL[p.skill]}</dt>
            <dd className="text-xl font-semibold text-slate-800">
              {showBand && p.band !== null ? p.band : `${p.percent}%`}
            </dd>
            {!p.completed && <p className="text-xs text-red-600">Không hoàn thành</p>}
          </div>
        ))}
      </dl>
      <p className="mt-3 text-xs text-slate-400">Điểm ước tính để tham khảo, không phải điểm thi chính thức.</p>
    </section>
  );
}
