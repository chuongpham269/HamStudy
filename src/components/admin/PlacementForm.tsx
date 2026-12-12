"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useToast } from "@/components/ui/Toast";
import { PATH_LEVELS, PLACEMENT_PER_LEVEL, type BankQuestion } from "@/lib/path";
import { formatQuestions, parseQuestions } from "@/lib/unit-format";

export function PlacementForm({ initial }: { initial: BankQuestion[] }) {
  const router = useRouter();
  const toast = useToast();
  const [text, setText] = useState(formatQuestions(initial));
  const [errors, setErrors] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const parsed = parseQuestions(text, PATH_LEVELS);

  async function save() {
    setErrors(parsed.errors);
    if (parsed.errors.length) return;
    setBusy(true);
    try {
      const res = await fetch("/api/admin/placement", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ questions: parsed.questions }),
      });
      if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error ?? "Lưu thất bại.");
      toast.show("Đã lưu ngân hàng câu hỏi đầu vào.");
      router.refresh();
    } catch (err) {
      setErrors([(err as Error).message]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-4">
      <ul className="flex flex-wrap gap-2 text-xs">
        {PATH_LEVELS.map((l) => {
          const n = parsed.questions.filter((q) => q.section === l).length;
          return (
            <li key={l} className={`rounded-full px-3 py-1 font-medium ${n >= PLACEMENT_PER_LEVEL ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>
              {l}: {n} câu
            </li>
          );
        })}
      </ul>
      <p className="text-xs text-slate-500">
        Mỗi lượt rút {PLACEMENT_PER_LEVEL} câu mỗi cấp. Dòng đầu mỗi câu: &quot;[A1] nội dung&quot;; thêm dòng &quot;~ câu đọc to&quot; cho câu nghe
        (trình duyệt đọc bằng giọng tiếng Anh).
      </p>
      <textarea rows={30} value={text} onChange={(e) => setText(e.target.value)} className="block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm" />
      {errors.length > 0 && (
        <ul role="alert" className="space-y-1 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700 ring-1 ring-red-200">
          {errors.map((e, i) => (
            <li key={i}>{e}</li>
          ))}
        </ul>
      )}
      <button type="button" onClick={save} disabled={busy} className="rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-700 disabled:opacity-50">
        {busy ? "Đang lưu..." : "Lưu"}
      </button>
    </div>
  );
}
