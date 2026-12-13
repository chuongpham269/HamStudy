"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { DayActivity } from "@/lib/dashboard";

// Categorical slots 1–2 of the validated reference palette (light surface).
const WATCH = "#6070d6";
const READ = "#e2813d";

const shortDate = (ymd: string) => `${ymd.slice(8, 10)}/${ymd.slice(5, 7)}`;

type TooltipProps = { active?: boolean; payload?: { payload: DayActivity }[] };

function ChartTooltip({ active, payload }: TooltipProps) {
  const d = payload?.[0]?.payload;
  if (!active || !d) return null;
  return (
    <div className="rounded-lg bg-white px-3 py-2 text-xs shadow-lg ring-1 ring-slate-200">
      <p className="mb-1 font-medium text-slate-800">{shortDate(d.date)}</p>
      <p className="flex items-center gap-2 text-slate-700">
        <span className="h-2 w-2 rounded-full" style={{ background: WATCH }} /> Xem video: {d.watchMin} phút
      </p>
      <p className="flex items-center gap-2 text-slate-700">
        <span className="h-2 w-2 rounded-full" style={{ background: READ }} /> Đọc: {d.readMin} phút
      </p>
    </div>
  );
}

export function MinutesChart({ activity30 }: { activity30: DayActivity[] }) {
  const [range, setRange] = useState<7 | 30>(7);
  const data = activity30.slice(-range);
  const total = data.reduce((s, d) => s + d.watchMin + d.readMin, 0);

  return (
    <section className="rounded-2xl bg-white p-5 ring-1 ring-slate-200">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="font-semibold text-slate-800">Phút học</h2>
          <p className="text-sm text-slate-500">
            {total} phút trong {range} ngày qua
          </p>
        </div>
        <div role="group" aria-label="Khoảng thời gian" className="flex overflow-hidden rounded-lg ring-1 ring-slate-300">
          {([7, 30] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRange(r)}
              aria-pressed={range === r}
              className={`px-3 py-1.5 text-sm ${range === r ? "bg-brand-600 text-white" : "bg-white text-slate-700 hover:bg-slate-50"}`}
            >
              {r} ngày
            </button>
          ))}
        </div>
      </div>

      <div className="mt-3 flex gap-4 text-xs text-slate-600">
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm" style={{ background: WATCH }} /> Xem video
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm" style={{ background: READ }} /> Đọc
        </span>
      </div>

      <div className="mt-2 h-56">
        <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 320, height: 224 }}>
          <BarChart data={data} margin={{ top: 8, right: 4, bottom: 0, left: -20 }} barCategoryGap={range === 7 ? "30%" : "15%"}>
            <CartesianGrid vertical={false} stroke="var(--color-slate-200)" />
            <XAxis
              dataKey="date"
              tickFormatter={shortDate}
              tick={{ fontSize: 11, fill: "var(--color-slate-500)" }}
              tickLine={false}
              axisLine={{ stroke: "var(--color-slate-300)" }}
              interval={range === 7 ? 0 : 4}
            />
            <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: "var(--color-slate-500)" }} tickLine={false} axisLine={false} />
            <Tooltip content={<ChartTooltip />} cursor={{ fill: "var(--color-slate-100)" }} />
            {/* White stroke gives the 2px gap between stacked segments. */}
            <Bar dataKey="watchMin" stackId="m" fill={WATCH} stroke="#fff" strokeWidth={2} isAnimationActive={false} />
            <Bar dataKey="readMin" stackId="m" fill={READ} stroke="#fff" strokeWidth={2} radius={[4, 4, 0, 0]} isAnimationActive={false} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
