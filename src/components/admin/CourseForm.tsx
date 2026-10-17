"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useToast } from "@/components/ui/Toast";
import { courseSchema } from "@/lib/validation/admin";
import { LEVELS } from "@/lib/validation/profile";

const input =
  "block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-base outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 sm:text-sm";

type Values = { title: string; description: string; level: string };

export function CourseForm({ courseId, initial }: { courseId?: string; initial?: Values }) {
  const router = useRouter();
  const toast = useToast();
  const [values, setValues] = useState<Values>(initial ?? { title: "", description: "", level: "A1" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = courseSchema.safeParse(values);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const i of parsed.error.issues) errs[String(i.path[0])] ??= i.message;
      setErrors(errs);
      return;
    }
    setErrors({});
    setBusy(true);
    try {
      const res = await fetch(courseId ? `/api/admin/courses/${courseId}` : "/api/admin/courses", {
        method: courseId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrors(data.fieldErrors ?? { form: data.error ?? "Lưu thất bại." });
        return;
      }
      toast.show(courseId ? "Đã lưu khóa học" : "Đã tạo khóa học");
      if (courseId) router.refresh();
      else router.push(`/admin/courses/${data.id}`);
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
      <div className="grid gap-4 sm:grid-cols-[1fr_160px]">
        <div>
          <label htmlFor="c-title" className="mb-1 block text-sm font-medium text-gray-700">
            Tên khóa học
          </label>
          <input
            id="c-title"
            value={values.title}
            onChange={(e) => setValues({ ...values, title: e.target.value })}
            className={input}
            aria-invalid={!!errors.title}
          />
          {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title}</p>}
        </div>
        <div>
          <label htmlFor="c-level" className="mb-1 block text-sm font-medium text-gray-700">
            Trình độ
          </label>
          <select
            id="c-level"
            value={values.level}
            onChange={(e) => setValues({ ...values, level: e.target.value })}
            className={input}
          >
            {LEVELS.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>
          {errors.level && <p className="mt-1 text-sm text-red-600">{errors.level}</p>}
        </div>
      </div>
      <div>
        <label htmlFor="c-desc" className="mb-1 block text-sm font-medium text-gray-700">
          Mô tả
        </label>
        <textarea
          id="c-desc"
          rows={3}
          value={values.description}
          onChange={(e) => setValues({ ...values, description: e.target.value })}
          className={input}
        />
        {errors.description && <p className="mt-1 text-sm text-red-600">{errors.description}</p>}
      </div>
      <button
        type="submit"
        disabled={busy}
        className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-60"
      >
        {busy ? "Đang lưu..." : courseId ? "Lưu thay đổi" : "Tạo khóa học"}
      </button>
    </form>
  );
}
