"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Field } from "@/components/auth/Field";
import { VerifyEmailForm } from "@/components/auth/VerifyEmailForm";
import { loginSchema, MSG } from "@/lib/validation/auth";

export function LoginForm({ next, notice }: { next: string; notice?: string }) {
  const router = useRouter();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  // Correct password but the email isn't verified yet: switch to the code step.
  const [verifyEmail, setVerifyEmail] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setFieldErrors({});

    const parsed = loginSchema.safeParse({ identifier, password });
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const issue of parsed.error.issues) errs[String(issue.path[0])] ??= issue.message;
      setFieldErrors(errs);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        if (data.needsVerification && data.email) {
          setVerifyEmail(data.email);
          return;
        }
        setFieldErrors(data.fieldErrors ?? {});
        setError(data.error ?? MSG.serverError);
        return;
      }
      router.replace(next);
      router.refresh();
    } catch {
      setError(MSG.serverError);
    } finally {
      setLoading(false);
    }
  }

  if (verifyEmail) {
    return (
      <div className="space-y-3">
        <p role="alert" className="rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-800 ring-1 ring-amber-200">
          {MSG.needsVerification}
        </p>
        <VerifyEmailForm email={verifyEmail} next={next} sendOnMount />
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      {notice && !error && (
        <div role="status" className="rounded-lg bg-green-50 px-3 py-2 text-sm text-green-700 ring-1 ring-green-200">
          {notice}
        </div>
      )}
      {error && (
        <div role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 ring-1 ring-red-200">
          {error}
        </div>
      )}
      <Field label="Email hoặc tên đăng nhập" name="identifier" autoComplete="username"
        value={identifier} onChange={setIdentifier} error={fieldErrors.identifier} />
      <Field label="Mật khẩu" name="password" type="password" autoComplete="current-password"
        value={password} onChange={setPassword} error={fieldErrors.password} />
      <div className="-mt-2 text-right">
        <Link href="/forgot-password" className="text-sm font-medium text-brand-600 hover:underline">
          Quên mật khẩu?
        </Link>
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-lg bg-brand-600 px-4 py-2.5 font-medium text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Đang đăng nhập..." : "Đăng nhập"}
      </button>
      <p className="text-center text-sm text-slate-600">
        Chưa có tài khoản?{" "}
        <Link href="/register" className="font-medium text-brand-600 hover:underline">
          Đăng ký
        </Link>
      </p>
    </form>
  );
}
