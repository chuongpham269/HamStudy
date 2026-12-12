"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { OPTION_LETTERS } from "@/components/exams/labels";
import type { QuizResult, QuizView } from "@/lib/path-store";
import { SECTION_LABEL, type UnitSection } from "@/lib/path";

type Start = { kind: "PLACEMENT" } | { kind: "UNIT"; target: string } | { kind: "LEVEL"; target: string };

async function post<T>(url: string, body: unknown): Promise<T> {
  const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error ?? "Có lỗi xảy ra. Vui lòng thử lại.");
  return data as T;
}

/** Reads a listening item aloud with the browser's English voice. */
function speak(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-US";
  u.rate = 0.9;
  window.speechSynthesis.speak(u);
}

/**
 * Start, take and submit a path quiz (placement, unit test or level exam).
 * Questions are shown one at a time; grading happens on the server.
 */
export function PathQuizRunner({
  start,
  startLabel = "Bắt đầu làm bài",
  onDone,
}: {
  start: Start;
  startLabel?: string;
  /** Where to go after the result (default: refresh the page). */
  onDone?: (result: QuizResult) => void;
}) {
  const router = useRouter();
  const [quiz, setQuiz] = useState<QuizView | null>(null);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [index, setIndex] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<QuizResult | null>(null);

  async function begin() {
    setBusy(true);
    setError("");
    try {
      const q = await post<QuizView>("/api/path/quiz/start", start);
      setQuiz(q);
      setAnswers(q.questions.map(() => null));
      setIndex(0);
      setResult(null);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function submit() {
    if (!quiz) return;
    setBusy(true);
    setError("");
    try {
      const r = await post<QuizResult>("/api/path/quiz/submit", { quizId: quiz.quizId, answers });
      setResult(r);
      setQuiz(null);
      if (onDone) onDone(r);
      else router.refresh();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  const errorBox = error && (
    <p role="alert" className="mt-3 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700 ring-1 ring-red-200">
      {error}
    </p>
  );

  if (result && start.kind !== "PLACEMENT") {
    return (
      <div className="space-y-4">
        <div
          className={`rounded-2xl p-5 ring-1 ${result.passed ? "bg-emerald-50 ring-emerald-200" : "bg-amber-50 ring-amber-200"}`}
        >
          <p className={`text-lg font-bold ${result.passed ? "text-emerald-800" : "text-amber-800"}`}>
            {result.passed ? "🎉 Đạt!" : "Chưa đạt"} {result.correct}/{result.total} câu ({result.percent}%)
          </p>
          <p className="mt-1 text-sm text-slate-700">
            {result.passed
              ? start.kind === "UNIT"
                ? "Bạn đã mở khóa bài tiếp theo."
                : "Bạn đã qua phần trắc nghiệm của bài thi lên cấp."
              : "Cần đạt từ 70%. Hãy xem lại các phần bên dưới rồi làm lại — câu hỏi sẽ được đổi."}
          </p>
        </div>
        {result.review.length > 0 && (
          <div className="rounded-2xl bg-white p-5 ring-1 ring-slate-200">
            <h3 className="text-sm font-bold text-slate-900">Câu chưa đúng ({result.review.length})</h3>
            <ul className="mt-3 space-y-3">
              {result.review.map((r, i) => (
                <li key={i} className="rounded-xl bg-slate-50 p-3 text-sm ring-1 ring-slate-200">
                  <p className="text-xs font-semibold text-slate-500">
                    {SECTION_LABEL[r.section as UnitSection] ?? r.section}
                  </p>
                  <p className="mt-1 text-slate-900">{r.content}</p>
                  <p className="mt-1 text-red-700">Bạn chọn: {r.chosen ?? "(bỏ trống)"}</p>
                  {r.answer && <p className="text-emerald-700">Đáp án: {r.answer}</p>}
                  {r.explanation && <p className="mt-1 text-slate-600">{r.explanation}</p>}
                </li>
              ))}
            </ul>
            {!result.passed && (
              <p className="mt-3 text-xs text-slate-500">Đáp án chỉ hiện khi bạn đã đạt, để lần làm lại vẫn có giá trị.</p>
            )}
          </div>
        )}
        {!result.passed && (
          <button
            type="button"
            onClick={begin}
            disabled={busy}
            className="rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-sky-700 disabled:opacity-50"
          >
            {busy ? "Đang tạo đề..." : "Làm lại (đề mới)"}
          </button>
        )}
        {errorBox}
      </div>
    );
  }

  if (!quiz) {
    return (
      <div>
        <button
          type="button"
          onClick={begin}
          disabled={busy}
          className="rounded-xl bg-gradient-to-r from-sky-600 to-sky-700 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-all hover:-translate-y-px hover:shadow-md disabled:opacity-50"
        >
          {busy ? "Đang tải..." : startLabel}
        </button>
        {errorBox}
      </div>
    );
  }

  const q = quiz.questions[index];
  const answered = answers.filter((a) => a !== null).length;
  const last = index === quiz.questions.length - 1;

  return (
    <div className="rounded-2xl bg-white p-5 shadow-xs ring-1 ring-slate-200 sm:p-6">
      <div className="flex items-center justify-between gap-3 text-xs font-semibold text-slate-500">
        <span>
          Câu {index + 1}/{quiz.questions.length}
        </span>
        <span>Đã trả lời {answered}</span>
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100">
        <div className="h-full bg-sky-500 transition-all" style={{ width: `${((index + 1) / quiz.questions.length) * 100}%` }} />
      </div>

      {q.say && (
        <button
          type="button"
          onClick={() => speak(q.say!)}
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-sky-50 px-4 py-2 text-sm font-semibold text-sky-700 ring-1 ring-sky-200 hover:bg-sky-100"
        >
          🔊 Nghe câu này
        </button>
      )}
      <p className="mt-4 whitespace-pre-line text-lg text-slate-900">{q.content}</p>

      <div role="radiogroup" aria-label="Đáp án" className="mt-4 space-y-2">
        {q.options.map((opt, i) => {
          const selected = answers[index] === i;
          return (
            <button
              key={i}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => setAnswers((a) => a.map((v, k) => (k === index ? i : v)))}
              className={`flex w-full items-start gap-3 rounded-xl px-4 py-3 text-left text-sm ring-1 transition ${
                selected ? "bg-sky-50 ring-2 ring-sky-500" : "bg-white ring-slate-200 hover:bg-slate-50"
              }`}
            >
              <span className={`font-bold ${selected ? "text-sky-700" : "text-slate-400"}`}>{OPTION_LETTERS[i]}</span>
              <span className="text-slate-800">{opt}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setIndex((i) => i - 1)}
          disabled={index === 0}
          className="rounded-xl px-4 py-2 text-sm font-medium text-slate-700 ring-1 ring-slate-300 hover:bg-slate-50 disabled:opacity-40"
        >
          ← Câu trước
        </button>
        {last ? (
          <button
            type="button"
            onClick={submit}
            disabled={busy}
            className="ml-auto rounded-xl bg-emerald-600 px-5 py-2 text-sm font-bold text-white hover:bg-emerald-700 disabled:opacity-50"
          >
            {busy ? "Đang chấm..." : `Nộp bài${answered < quiz.questions.length ? ` (còn ${quiz.questions.length - answered} câu trống)` : ""}`}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setIndex((i) => i + 1)}
            className="ml-auto rounded-xl bg-sky-600 px-5 py-2 text-sm font-bold text-white hover:bg-sky-700"
          >
            Câu sau →
          </button>
        )}
      </div>
      {errorBox}
    </div>
  );
}
