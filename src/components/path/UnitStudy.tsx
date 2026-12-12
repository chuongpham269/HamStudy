"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ClickableText } from "@/components/dictionary/ClickableText";
import { WordLookupProvider } from "@/components/dictionary/WordLookupProvider";
import { Markdown } from "@/components/Markdown";
import { PathQuizRunner } from "@/components/path/PathQuizRunner";
import { TtsPlayer } from "@/components/path/TtsPlayer";
import { SECTION_LABEL, type UnitSection } from "@/lib/path";
import type { UnitView } from "@/lib/path-store";

const ICON: Record<UnitSection | "quiz", string> = { grammar: "📘", vocab: "🔤", listening: "🎧", reading: "📖", quiz: "📝" };

/** Study a unit part by part, then take its test once every part is done. */
export function UnitStudy({ unit, required }: { unit: UnitView; required: UnitSection[] }) {
  const router = useRouter();
  const [done, setDone] = useState<string[]>(unit.done);
  const firstTodo = required.find((s) => !unit.done.includes(s));
  const [tab, setTab] = useState<UnitSection | "quiz">(firstTodo ?? "quiz");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [showTranscript, setShowTranscript] = useState(false);

  const allDone = required.every((s) => done.includes(s));

  async function markDone(section: UnitSection) {
    setBusy(true);
    setError("");
    try {
      const res = await fetch(`/api/path/units/${unit.id}/sections`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ section }),
      });
      if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error ?? "Không lưu được. Vui lòng thử lại.");
      const next = [...new Set([...done, section])];
      setDone(next);
      setTab(required.find((s) => !next.includes(s)) ?? "quiz");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  const doneButton = (section: UnitSection, label: string) =>
    done.includes(section) ? (
      <p className="mt-6 text-sm font-semibold text-emerald-700">✓ Đã học xong phần {SECTION_LABEL[section].toLowerCase()}</p>
    ) : (
      <button
        type="button"
        onClick={() => markDone(section)}
        disabled={busy}
        className="mt-6 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-700 disabled:opacity-50"
      >
        {busy ? "Đang lưu..." : label}
      </button>
    );

  const tabs: (UnitSection | "quiz")[] = [...required, "quiz"];

  return (
    <WordLookupProvider>
      <div className="flex gap-1.5 overflow-x-auto pb-1" role="tablist">
        {tabs.map((t) => {
          const isDone = t === "quiz" ? unit.state === "passed" : done.includes(t);
          const locked = t === "quiz" && !allDone;
          return (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={tab === t}
              onClick={() => setTab(t)}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-semibold transition ${
                tab === t ? "bg-sky-600 text-white shadow-sm" : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50"
              }`}
            >
              <span aria-hidden>{locked ? "🔒" : isDone ? "✅" : ICON[t]}</span>
              {t === "quiz" ? "Kiểm tra" : SECTION_LABEL[t]}
            </button>
          );
        })}
      </div>

      <section className="mt-4 rounded-2xl bg-white p-5 shadow-xs ring-1 ring-slate-200 sm:p-6">
        {tab === "grammar" && (
          <>
            <Markdown>{unit.grammar}</Markdown>
            {doneButton("grammar", "Tôi đã hiểu phần ngữ pháp")}
          </>
        )}

        {tab === "vocab" && (
          <>
            <p className="text-sm text-slate-600">
              Học {unit.vocab.length} từ dưới đây. Khi đánh dấu xong, các từ được thêm vào bộ thẻ <strong>Lộ trình {unit.level}</strong>{" "}
              để ôn hằng ngày.
            </p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {unit.vocab.map((v) => (
                <li key={v.term} className="rounded-xl bg-slate-50 p-3 ring-1 ring-slate-200">
                  <p className="font-bold text-slate-900">
                    {v.term} <span className="font-normal text-slate-600">— {v.meaningVi}</span>
                  </p>
                  {v.example && <p className="mt-1 text-sm italic text-slate-600">{v.example}</p>}
                </li>
              ))}
            </ul>
            {doneButton("vocab", "Tôi đã học hết từ vựng")}
          </>
        )}

        {tab === "listening" && (
          <>
            <h2 className="font-bold text-slate-900">{unit.listening.title}</h2>
            <p className="mt-1 text-sm text-slate-600">Nghe ít nhất 2 lần, cố gắng hiểu ý chính trước khi xem lời thoại.</p>
            {unit.listening.audioUrl ? (
              <audio controls preload="metadata" src={unit.listening.audioUrl} className="mt-4 w-full">
                Trình duyệt không hỗ trợ phát âm thanh.
              </audio>
            ) : (
              <TtsPlayer lines={unit.listening.transcript} />
            )}
            {done.includes("listening") || showTranscript ? (
              <div className="mt-4 space-y-2 rounded-xl bg-slate-50 p-4 text-sm leading-7 text-slate-800 ring-1 ring-slate-200">
                {unit.listening.transcript.map((line, i) => (
                  <p key={i}>
                    <ClickableText text={line} />
                  </p>
                ))}
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setShowTranscript(true)}
                className="mt-4 rounded-xl px-4 py-2 text-sm font-semibold text-sky-700 ring-1 ring-sky-200 hover:bg-sky-50"
              >
                Hiện lời thoại
              </button>
            )}
            {unit.listening.credit && (
              <div className="mt-3 text-xs text-slate-500">
                <Markdown>{unit.listening.credit}</Markdown>
              </div>
            )}
            {doneButton("listening", "Tôi đã nghe xong")}
          </>
        )}

        {tab === "reading" && (
          <>
            <h2 className="text-lg font-bold text-slate-900">{unit.reading.title}</h2>
            <p className="mt-1 text-xs text-slate-500">Bấm vào một từ để tra nghĩa.</p>
            <div className="mt-4 space-y-4 text-[17px] leading-8 text-slate-800">
              {unit.reading.paragraphs.map((p, i) => (
                <p key={i}>
                  <ClickableText text={p} />
                </p>
              ))}
            </div>
            {unit.reading.credit && (
              <div className="mt-3 text-xs text-slate-500">
                <Markdown>{unit.reading.credit}</Markdown>
              </div>
            )}
            {doneButton("reading", "Tôi đã đọc xong")}
          </>
        )}

        {tab === "quiz" &&
          (allDone ? (
            <>
              <h2 className="font-bold text-slate-900">Bài kiểm tra cuối Unit</h2>
              <p className="mt-1 mb-4 text-sm text-slate-600">
                12 câu rút ngẫu nhiên từ ngữ pháp, từ vựng, nghe và đọc của Unit. Cần đạt từ 70% để mở bài tiếp theo.
                {unit.bestPercent != null && ` Điểm cao nhất của bạn: ${unit.bestPercent}%.`}
              </p>
              {unit.state === "passed" ? (
                <div className="space-y-4">
                  <p className="rounded-xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800 ring-1 ring-emerald-200">
                    ✓ Bạn đã qua Unit này.
                  </p>
                  {unit.next?.open && (
                    <Link href={`/units/${unit.next.id}`} className="inline-block rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-sky-700">
                      Sang Unit tiếp theo →
                    </Link>
                  )}
                  <PathQuizRunner start={{ kind: "UNIT", target: unit.id }} startLabel="Làm lại để ôn" />
                </div>
              ) : (
                <PathQuizRunner start={{ kind: "UNIT", target: unit.id }} onDone={() => router.refresh()} />
              )}
            </>
          ) : (
            <p className="text-sm text-slate-600">
              🔒 Hãy học xong các phần: {required.filter((s) => !done.includes(s)).map((s) => SECTION_LABEL[s]).join(", ")} để mở bài kiểm tra.
            </p>
          ))}

        {error && (
          <p role="alert" className="mt-3 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700 ring-1 ring-red-200">
            {error}
          </p>
        )}
      </section>

      {(unit.writingPromptId || unit.speakingTopicId) && (
        <section className="mt-4 rounded-2xl bg-white p-5 ring-1 ring-slate-200">
          <h2 className="text-sm font-bold text-slate-900">Luyện thêm (AI chấm, không bắt buộc)</h2>
          <p className="mt-1 text-xs text-slate-500">Phần Viết và Nói là bắt buộc ở bài thi lên cấp — luyện trước ở đây.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {unit.writingPromptId && (
              <Link href={`/skills/writing/${unit.writingPromptId}`} className="rounded-xl px-4 py-2 text-sm font-semibold text-sky-700 ring-1 ring-sky-200 hover:bg-sky-50">
                ✍️ Luyện viết
              </Link>
            )}
            {unit.speakingTopicId && (
              <Link href={`/speaking/${unit.speakingTopicId}`} className="rounded-xl px-4 py-2 text-sm font-semibold text-sky-700 ring-1 ring-sky-200 hover:bg-sky-50">
                🎤 Luyện nói
              </Link>
            )}
          </div>
        </section>
      )}
    </WordLookupProvider>
  );
}
