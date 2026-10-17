"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Field } from "@/components/auth/Field";
import { MSG, registerSchema } from "@/lib/validation/auth";

const EMPTY = { fullName: "", email: "", password: "", confirmPassword: "" };

export function RegisterForm() {
  const router = useRouter();
  const [form, setForm] = useState(EMPTY);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const set = (key: keyof typeof EMPTY) => (value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setFieldErrors({});

    const parsed = registerSchema.safeParse(form);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const issue of parsed.error.issues) errs[String(issue.path[0])] ??= issue.message;
      setFieldErrors(errs);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        else setError(data.error ?? MSG.serverError);
        return;
      }
      router.replace("/dashboard?welcome=1");
      router.refresh();
    } catch {
      setError(MSG.serverError);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      {error && (
        <div role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 ring-1 ring-red-200">
          {error}
        </div>
      )}
      <Field label="Họ tên" name="fullName" autoComplete="name"
        value={form.fullName} onChange={set("fullName")} error={fieldErrors.fullName} />
      <Field label="Email" name="email" type="email" autoComplete="email"
        value={form.email} onChange={set("email")} error={fieldErrors.email} />
      <Field label="Mật khẩu" name="password" type="password" autoComplete="new-password"
        value={form.password} onChange={set("password")} error={fieldErrors.password} />
      <Field label="Xác nhận mật khẩu" name="confirmPassword" type="password" autoComplete="new-password"
        value={form.confirmPassword} onChange={set("confirmPassword")} error={fieldErrors.confirmPassword} />
      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-lg bg-blue-600 px-4 py-2.5 font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Đang tạo tài khoản..." : "Đăng ký"}
      </button>
      <p className="text-center text-sm text-gray-600">
        Đã có tài khoản?{" "}
        <Link href="/login" className="font-medium text-blue-600 hover:underline">
          Đăng nhập
        </Link>
      </p>
    </form>
  );
}
