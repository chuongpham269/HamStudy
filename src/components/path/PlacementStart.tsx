"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { PathQuizRunner } from "@/components/path/PathQuizRunner";
import { PATH_LEVELS, PLACEMENT_PER_LEVEL } from "@/lib/path";
import type { QuizResult } from "@/lib/path-store";

/** Placement test, or "I'm a beginner" to start at A1 without it. */
export function PlacementStart() {
  const router = useRouter();
  const [result, setResult] = useState<QuizResult | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function beginner() {
    setBusy(true);
    setError("");
    const res = await fetch("/api/path/beginner", { method: "POST" });
    if (res.ok || res.status === 409) router.replace("/path");
    else {
      setError((await res.json().catch(() => ({}))).error ?? "Có lỗi xảy ra.");
      setBusy(false);
    }
  }

  if (result) {
    return (
      <div className="rounded-2xl bg-emerald-50 p-6 text-center ring-1 ring-emerald-200">
        <p className="text-sm font-semibold text-emerald-700">Kết quả kiểm tra đầu vào</p>
        <p className="mt-2 text-4xl font-black text-emerald-800">{result.startLevel}</p>
        <p className="mt-2 text-sm text-slate-700">
          Bạn trả lời đúng {result.correct}/{result.total} câu. Lộ trình của bạn bắt đầu từ cấp {result.startLevel}; các cấp
          thấp hơn vẫn mở để ôn lại.
        </p>
        <button
          type="button"
          onClick={() => router.replace("/path")}
          className="mt-5 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-700"
        >
          Vào lộ trình học →
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <PathQuizRunner start={{ kind: "PLACEMENT" }} startLabel={`Bắt đầu kiểm tra (${PATH_LEVELS.length * PLACEMENT_PER_LEVEL} câu)`} onDone={setResult} />
      <div className="rounded-2xl bg-white p-5 ring-1 ring-slate-200">
        <p className="text-sm text-slate-700">Bạn chưa từng học tiếng Anh, hoặc mất gốc hoàn toàn?</p>
        <button
          type="button"
          onClick={beginner}
          disabled={busy}
          className="mt-3 rounded-xl px-4 py-2 text-sm font-semibold text-brand-700 ring-1 ring-brand-200 hover:bg-brand-50 disabled:opacity-50"
        >
          {busy ? "Đang tạo lộ trình..." : "Tôi mới bắt đầu — học từ A1"}
        </button>
        {error && <p className="mt-2 text-sm text-red-700">{error}</p>}
      </div>
    </div>
  );
}
