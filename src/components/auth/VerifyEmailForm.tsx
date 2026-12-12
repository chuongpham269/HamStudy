"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Field } from "@/components/auth/Field";
import { MSG, otpCode } from "@/lib/validation/auth";

const COOLDOWN_SEC = 60;

/** Countdown for "send again"; start() restarts it. */
export function useCooldown(initial: number) {
  const [left, setLeft] = useState(initial);
  useEffect(() => {
    if (left <= 0) return;
    const t = setTimeout(() => setLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [left]);
  return { left, start: () => setLeft(COOLDOWN_SEC) };
}

/**
 * Second step of sign-up: enter the 6-digit code sent to `email`.
 * From the login page no code has been sent yet, so `sendOnMount` asks for one.
 */
export function VerifyEmailForm({ email, next = "/dashboard?welcome=1", sendOnMount = false }: { email: string; next?: string; sendOnMount?: boolean }) {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [loading, setLoading] = useState(false);
  const cooldown = useCooldown(sendOnMount ? 0 : COOLDOWN_SEC);
  const sentOnMount = useRef(false);

  async function resend() {
    setError("");
    setInfo("");
    cooldown.start();
    try {
      const res = await fetch("/api/auth/verify-email/resend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) setError(data.error ?? MSG.serverError);
      else setInfo(`Đã gửi mã mới tới ${email}.`);
    } catch {
      setError(MSG.serverError);
    }
  }

  useEffect(() => {
    if (sendOnMount && !sentOnMount.current) {
      sentOnMount.current = true;
      void resend();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sendOnMount]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const parsed = otpCode.safeParse(code);
    if (!parsed.success) {
      setError(parsed.error.issues[0].message);
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/auth/verify-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, code: parsed.data }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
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

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <p className="text-sm text-slate-600">
        Nhập mã 6 số đã gửi tới <strong className="text-slate-800">{email}</strong>. Mã có hiệu lực trong 10 phút.
      </p>
      {info && <p className="rounded-lg bg-green-50 px-3 py-2 text-sm text-green-700 ring-1 ring-green-200">{info}</p>}
      <Field label="Mã xác minh" name="code" autoComplete="one-time-code" inputMode="numeric" maxLength={6}
        value={code} onChange={(v) => setCode(v.replace(/\D/g, ""))} error={error} />
      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-lg bg-brand-600 px-4 py-2.5 font-medium text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Đang xác minh..." : "Xác minh"}
      </button>
      <button
        type="button"
        onClick={() => void resend()}
        disabled={cooldown.left > 0}
        className="w-full text-center text-sm font-medium text-brand-600 hover:underline disabled:cursor-not-allowed disabled:text-slate-400 disabled:no-underline"
      >
        {cooldown.left > 0 ? `Gửi lại mã sau ${cooldown.left} giây` : "Gửi lại mã"}
      </button>
    </form>
  );
}
