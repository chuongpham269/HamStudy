"use client";

import { useRef, useState } from "react";
import { OPTION_LETTERS } from "@/components/exams/labels";
import { TtsPlayer } from "@/components/path/TtsPlayer";
import { SECTION_LABEL, type UnitSection } from "@/lib/path";
import type { QuizPart, QuizView } from "@/lib/path-store";

/** Tab names; a section with several texts gets numbered ("Đọc 1", "Đọc 2"). */
function partNames(parts: QuizPart[]) {
  return parts.map((p, i) => {
    const same = parts.filter((o) => o.section === p.section);
    const label = SECTION_LABEL[p.section as UnitSection] ?? p.section;
    return same.length > 1 ? `${label} ${parts.slice(0, i + 1).filter((o) => o.section === p.section).length}` : label;
  });
}

/** The recording or text of a part. It stays available while answering. */
function Material({ part }: { part: QuizPart }) {
  if (part.audioUrl || part.lines?.length) {
    return (
      <div className="sticky top-16 z-10 -mx-1 mt-4 bg-(--surface) px-1 pb-2">
        <p className="pt-2 font-bold text-slate-800">{part.title}</p>
        {part.audioUrl ? (
          <audio controls preload="metadata" src={part.audioUrl} className="mt-2 w-full">
            Trình duyệt không hỗ trợ phát âm thanh.
          </audio>
        ) : (
          <TtsPlayer lines={part.lines!} />
        )}
        <p className="mt-2 text-xs text-slate-500">Bạn có thể nghe lại nhiều lần trong khi trả lời.</p>
      </div>
    );
  }
  if (part.paragraphs?.length) {
    return (
      <div
        tabIndex={0}
        role="region"
        aria-label={`Bài đọc: ${part.title}`}
        className="mt-4 max-h-[45vh] overflow-y-auto rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5"
      >
        <p className="font-bold text-slate-800">{part.title}</p>
        <div className="mt-2 space-y-3 text-[15px] leading-7 text-slate-800">
          {part.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </div>
    );
  }
  return null;
}

/** Answer a quiz part by part, with each part's own recording or text next to its questions. */
export function QuizParts({
  quiz,
  answers,
  onAnswer,
  onSubmit,
  busy,
}: {
  quiz: QuizView;
  answers: (number | null)[];
  onAnswer: (index: number, option: number) => void;
  onSubmit: () => void;
  busy: boolean;
}) {
  const [current, setCurrent] = useState(0);
  const topRef = useRef<HTMLDivElement>(null);
  // A short check has no parts: its material is already on the page.
  const parts: QuizPart[] = quiz.parts.length ? quiz.parts : [{ section: "", indexes: quiz.questions.map((_, i) => i) }];
  const names = partNames(parts);
  const part = parts[current];
  const last = current === parts.length - 1;
  const missing = answers.filter((a) => a === null).length;

  function go(to: number) {
    setCurrent(to);
    topRef.current?.scrollIntoView({ block: "start" });
  }

  return (
    <div ref={topRef} className="scroll-mt-20">
      {parts.length > 1 && (
        <nav aria-label="Các phần của đề" className="flex flex-wrap gap-1.5">
          {parts.map((p, i) => {
            const answered = p.indexes.filter((k) => answers[k] !== null).length;
            return (
              <button
                key={i}
                type="button"
                aria-current={i === current ? "step" : undefined}
                onClick={() => go(i)}
                className={`rounded-xl px-3 py-2 text-sm font-semibold transition ${
                  i === current ? "bg-brand-600 text-white" : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-brand-50"
                }`}
              >
                {names[i]}{" "}
                <span className={i === current ? "text-white/80" : answered === p.indexes.length ? "text-emerald-700" : "text-slate-500"}>
                  {answered}/{p.indexes.length}
                </span>
              </button>
            );
          })}
        </nav>
      )}

      {/* Keyed by part: leaving a part stops its recording. */}
      <Material key={current} part={part} />

      <ol className="mt-5 space-y-6">
        {part.indexes.map((qi, n) => {
          const q = quiz.questions[qi];
          const labelId = `quiz-${quiz.quizId}-${qi}`;
          return (
            <li key={qi}>
              <p id={labelId} className="whitespace-pre-line font-semibold text-slate-800">
                <span className="text-brand-700">Câu {n + 1}.</span> {q.content}
              </p>
              <div role="radiogroup" aria-labelledby={labelId} className="mt-2 grid gap-2 sm:grid-cols-2">
                {q.options.map((opt, i) => {
                  const selected = answers[qi] === i;
                  return (
                    <button
                      key={i}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => onAnswer(qi, i)}
                      className={`flex w-full items-start gap-3 rounded-xl px-4 py-2.5 text-left text-sm ring-1 transition ${
                        selected ? "bg-brand-50 ring-2 ring-brand-400" : "bg-white ring-slate-200 hover:bg-brand-50/40"
                      }`}
                    >
                      <span className={`font-bold ${selected ? "text-brand-700" : "text-slate-400"}`}>{OPTION_LETTERS[i]}</span>
                      <span className="text-slate-800">{opt}</span>
                    </button>
                  );
                })}
              </div>
            </li>
          );
        })}
      </ol>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        {current > 0 && (
          <button type="button" onClick={() => go(current - 1)} className="btn-secondary px-4 py-2">
            ← {names[current - 1]}
          </button>
        )}
        {last ? (
          <button type="button" onClick={onSubmit} disabled={busy} className="btn-success ml-auto py-2">
            {busy ? "Đang chấm..." : `Nộp bài${missing ? ` (còn ${missing} câu trống)` : ""}`}
          </button>
        ) : (
          <button type="button" onClick={() => go(current + 1)} className="btn-primary ml-auto py-2">
            Phần sau: {names[current + 1]} →
          </button>
        )}
      </div>
    </div>
  );
}
