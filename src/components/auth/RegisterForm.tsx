"use client";

import Link from "next/link";
import { useState } from "react";
import { Field } from "@/components/auth/Field";
import { VerifyEmailForm } from "@/components/auth/VerifyEmailForm";
import { MSG, registerSchema } from "@/lib/validation/auth";

const EMPTY = { fullName: "", username: "", email: "", phone: "", password: "", confirmPassword: "" };

export function RegisterForm() {
  const [form, setForm] = useState(EMPTY);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  // Set once the account is created: show the code step.
  const [pendingEmail, setPendingEmail] = useState<string | null>(null);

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
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        else setError(data.error ?? MSG.serverError);
        return;
      }
      setPendingEmail(data.email ?? parsed.data.email);
    } catch {
      setError(MSG.serverError);
    } finally {
      setLoading(false);
    }
  }

  if (pendingEmail) return <VerifyEmailForm email={pendingEmail} />;

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      {error && (
        <div role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 ring-1 ring-red-200">
          {error}
        </div>
      )}
      <Field label="Họ tên" name="fullName" autoComplete="name"
        value={form.fullName} onChange={set("fullName")} error={fieldErrors.fullName} />
      <Field label="Tên đăng nhập" name="username" autoComplete="username" hint="3–20 ký tự: chữ thường, số hoặc dấu _"
        value={form.username} onChange={set("username")} error={fieldErrors.username} />
      <Field label="Email" name="email" type="email" autoComplete="email"
        value={form.email} onChange={set("email")} error={fieldErrors.email} />
      <Field label="Số điện thoại" name="phone" type="tel" autoComplete="tel" inputMode="tel"
        value={form.phone} onChange={set("phone")} error={fieldErrors.phone} />
      <Field label="Mật khẩu" name="password" type="password" autoComplete="new-password"
        hint="Tối thiểu 6 ký tự"
        value={form.password} onChange={set("password")} error={fieldErrors.password} />
      <Field label="Xác nhận mật khẩu" name="confirmPassword" type="password" autoComplete="new-password"
        value={form.confirmPassword} onChange={set("confirmPassword")} error={fieldErrors.confirmPassword} />
      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-lg bg-brand-600 px-4 py-2.5 font-medium text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Đang tạo tài khoản..." : "Đăng ký"}
      </button>
      <p className="text-center text-sm text-slate-600">
        Đã có tài khoản?{" "}
        <Link href="/login" className="font-medium text-brand-600 hover:underline">
          Đăng nhập
        </Link>
      </p>
    </form>
  );
}
