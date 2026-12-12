"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Field } from "@/components/auth/Field";
import { useCooldown } from "@/components/auth/VerifyEmailForm";
import { emailOnlySchema, MSG, resetPasswordSchema } from "@/lib/validation/auth";

function firstErrors(issues: { path: PropertyKey[]; message: string }[]) {
  const errs: Record<string, string> = {};
  for (const i of issues) errs[String(i.path[0])] ??= i.message;
  return errs;
}

/** Step 1: email → code is sent. Step 2: code + new password. */
export function ForgotPasswordForm() {
  const router = useRouter();
  const [step, setStep] = useState<"email" | "reset">("email");
  const [form, setForm] = useState({ email: "", code: "", password: "", confirmPassword: "" });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [loading, setLoading] = useState(false);
  const cooldown = useCooldown(0);

  const set = (key: keyof typeof form) => (value: string) =>
    setForm((f) => ({ ...f, [key]: key === "code" ? value.replace(/\D/g, "") : value }));

  async function post(url: string, body: unknown) {
    const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    return { ok: res.ok, data: await res.json().catch(() => ({})) };
  }

  async function sendCode(e?: React.FormEvent) {
    e?.preventDefault();
    setError("");
    setFieldErrors({});
    const parsed = emailOnlySchema.safeParse({ email: form.email });
    if (!parsed.success) {
      setFieldErrors(firstErrors(parsed.error.issues));
      return;
    }
    setLoading(true);
    try {
      const { ok, data } = await post("/api/auth/forgot-password", parsed.data);
      if (!ok) {
        setError(data.error ?? MSG.serverError);
        return;
      }
      setInfo(data.message ?? MSG.codeSent);
      setStep("reset");
      cooldown.start();
    } catch {
      setError(MSG.serverError);
    } finally {
      setLoading(false);
    }
  }

  async function reset(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setFieldErrors({});
    const parsed = resetPasswordSchema.safeParse(form);
    if (!parsed.success) {
      setFieldErrors(firstErrors(parsed.error.issues));
      return;
    }
    setLoading(true);
    try {
      const { ok, data } = await post("/api/auth/reset-password", parsed.data);
      if (!ok) {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        else setError(data.error ?? MSG.serverError);
        return;
      }
      router.replace("/login?reset=1");
      router.refresh();
    } catch {
      setError(MSG.serverError);
    } finally {
      setLoading(false);
    }
  }

  const button =
    "w-full rounded-lg bg-brand-600 px-4 py-2.5 font-medium text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60";

  return (
    <form onSubmit={step === "email" ? sendCode : reset} noValidate className="space-y-4">
      {error && (
        <div role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 ring-1 ring-red-200">
          {error}
        </div>
      )}
      {step === "email" ? (
        <>
          <p className="text-sm text-slate-600">Nhập email đã đăng ký, chúng tôi sẽ gửi mã 6 số để đặt lại mật khẩu.</p>
          <Field label="Email" name="email" type="email" autoComplete="email"
            value={form.email} onChange={set("email")} error={fieldErrors.email} />
          <button type="submit" disabled={loading} className={button}>
            {loading ? "Đang gửi mã..." : "Gửi mã"}
          </button>
        </>
      ) : (
        <>
          {info && <p className="rounded-lg bg-green-50 px-3 py-2 text-sm text-green-700 ring-1 ring-green-200">{info}</p>}
          <Field label="Mã xác minh" name="code" autoComplete="one-time-code" inputMode="numeric" maxLength={6}
            value={form.code} onChange={set("code")} error={fieldErrors.code} />
          <Field label="Mật khẩu mới" name="password" type="password" autoComplete="new-password" hint="Tối thiểu 6 ký tự"
            value={form.password} onChange={set("password")} error={fieldErrors.password} />
          <Field label="Xác nhận mật khẩu mới" name="confirmPassword" type="password" autoComplete="new-password"
            value={form.confirmPassword} onChange={set("confirmPassword")} error={fieldErrors.confirmPassword} />
          <button type="submit" disabled={loading} className={button}>
            {loading ? "Đang đặt lại..." : "Đặt lại mật khẩu"}
          </button>
          <button
            type="button"
            onClick={() => void sendCode()}
            disabled={cooldown.left > 0 || loading}
            className="w-full text-center text-sm font-medium text-brand-600 hover:underline disabled:cursor-not-allowed disabled:text-slate-400 disabled:no-underline"
          >
            {cooldown.left > 0 ? `Gửi lại mã sau ${cooldown.left} giây` : "Gửi lại mã"}
          </button>
        </>
      )}
      <p className="text-center text-sm text-slate-600">
        <Link href="/login" className="font-medium text-brand-600 hover:underline">
          ← Quay lại đăng nhập
        </Link>
      </p>
    </form>
  );
}
