"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useToast } from "@/components/ui/Toast";
import { LEVELS } from "@/lib/taxonomy";
import { examMetaSchema } from "@/lib/validation/admin";

const input =
  "block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-base outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 sm:text-sm";

type Values = { title: string; type: string; skill: string; durationMin: string; level: string };

export function ExamMetaForm({
  examId,
  initial,
}: {
  examId?: string;
  initial?: { title: string; type: string; skill: string; durationMin: number; level?: string };
}) {
  const router = useRouter();
  const toast = useToast();
  const [values, setValues] = useState<Values>(
    initial
      ? { ...initial, durationMin: String(initial.durationMin), level: initial.level ?? "" }
      : { title: "", type: "QUIZ", skill: "GRAMMAR", durationMin: "15", level: "" }
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);

  const set = (key: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setValues((v) => ({ ...v, [key]: e.target.value }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = examMetaSchema.safeParse({
      ...values,
      durationMin: values.durationMin.trim() === "" ? NaN : Number(values.durationMin),
    });
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const i of parsed.error.issues) errs[String(i.path[0])] ??= i.message;
      setErrors(errs);
      return;
    }
    setErrors({});
    setBusy(true);
    try {
      const res = await fetch(examId ? `/api/admin/exams/${examId}` : "/api/admin/exams", {
        method: examId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrors(data.fieldErrors ?? { form: data.error ?? "Lưu thất bại." });
        return;
      }
      toast.show(examId ? "Đã lưu đề thi" : "Đã tạo đề thi");
      if (examId) router.refresh();
      else router.push(`/admin/exams/${data.id}`);
    } catch {
      setErrors({ form: "Lưu thất bại." });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4 rounded-2xl bg-white p-5 ring-1 ring-gray-200">
      {errors.form && (
        <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
          {errors.form}
        </p>
      )}
      <div>
        <label htmlFor="e-title" className="mb-1 block text-sm font-medium text-gray-700">
          Tên đề thi
        </label>
        <input id="e-title" value={values.title} onChange={set("title")} className={input} aria-invalid={!!errors.title} />
        {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title}</p>}
      </div>
      <div className="grid gap-4 sm:grid-cols-4">
        <div>
          <label htmlFor="e-type" className="mb-1 block text-sm font-medium text-gray-700">
            Dạng đề
          </label>
          <select id="e-type" value={values.type} onChange={set("type")} className={input}>
            <option value="QUIZ">Quiz</option>
            <option value="IELTS">IELTS</option>
            <option value="TOEIC">TOEIC</option>
          </select>
        </div>
        <div>
          <label htmlFor="e-skill" className="mb-1 block text-sm font-medium text-gray-700">
            Kỹ năng
          </label>
          <select id="e-skill" value={values.skill} onChange={set("skill")} className={input}>
            <option value="GRAMMAR">Ngữ pháp</option>
            <option value="READING">Đọc</option>
            <option value="LISTENING">Nghe</option>
          </select>
        </div>
        <div>
          <label htmlFor="e-duration" className="mb-1 block text-sm font-medium text-gray-700">
            Thời gian (phút)
          </label>
          <input
            id="e-duration"
            type="number"
            min={1}
            max={300}
            value={values.durationMin}
            onChange={set("durationMin")}
            className={input}
            aria-invalid={!!errors.durationMin}
          />
          {errors.durationMin && <p className="mt-1 text-sm text-red-600">{errors.durationMin}</p>}
        </div>
        <div>
          <label htmlFor="e-level" className="mb-1 block text-sm font-medium text-gray-700">
            Cấp độ
          </label>
          <select id="e-level" value={values.level} onChange={set("level")} className={input}>
            <option value="">Mọi cấp độ</option>
            {LEVELS.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>
        </div>
      </div>
      <button
        type="submit"
        disabled={busy}
        className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-60"
      >
        {busy ? "Đang lưu..." : examId ? "Lưu thông tin" : "Tạo đề thi"}
      </button>
    </form>
  );
}
