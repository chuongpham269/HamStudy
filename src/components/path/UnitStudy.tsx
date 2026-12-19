"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ClickableText } from "@/components/dictionary/ClickableText";
import { WordLookupProvider } from "@/components/dictionary/WordLookupProvider";
import { Markdown } from "@/components/Markdown";
import { PathQuizRunner } from "@/components/path/PathQuizRunner";
import { TtsPlayer } from "@/components/path/TtsPlayer";
import { CHECK_PASS_PERCENT, SECTION_LABEL, type UnitSection } from "@/lib/path";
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

  function goNext(finished: string[]) {
    setTab(required.find((s) => !finished.includes(s)) ?? "quiz");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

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
      goNext(next);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  /** End of a section: its short check, or a plain button when there is nothing to ask. */
  const finish = (section: UnitSection) => {
    const isDone = done.includes(section);
    const doneRow = isDone && (
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <p className="text-sm font-semibold text-emerald-700">✓ Đã hoàn thành phần {SECTION_LABEL[section].toLowerCase()}</p>
        <button type="button" onClick={() => goNext(done)} className="btn-primary ml-auto py-2">
          {allDone ? "Đến đề vượt bài →" : "Học phần tiếp theo →"}
        </button>
      </div>
    );
    if (!unit.checks.includes(section)) {
      return (
        doneRow || (
          <button type="button" onClick={() => markDone(section)} disabled={busy} className="btn-success mt-6">
            {busy ? "Đang lưu..." : "Tôi đã học xong phần này"}
          </button>
        )
      );
    }
    return (
      <div className="mt-8 border-t border-slate-200 pt-6">
        <h3 className="font-bold text-slate-800">✏️ Kiểm tra nhanh: {SECTION_LABEL[section]}</h3>
        <p className="mt-1 mb-4 text-sm text-slate-600">
          Vài câu ngắn về phần vừa học, đúng từ {CHECK_PASS_PERCENT}% để hoàn thành. Bạn có thể kéo lên xem lại bài bất cứ lúc nào.
        </p>
        <PathQuizRunner
          key={section}
          start={{ kind: "SECTION", target: `${unit.id}:${section}` }}
          startLabel={isDone ? "Làm lại để ôn" : "Làm kiểm tra nhanh"}
          onDone={(r) => {
            if (r.passed) setDone((d) => [...new Set([...d, section])]);
          }}
        />
        {doneRow}
      </div>
    );
  };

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
                tab === t ? "bg-brand-600 text-white shadow-soft" : "bg-white text-slate-700 ring-1 ring-slate-200/80 hover:bg-brand-50 hover:text-brand-700"
              }`}
            >
              <span aria-hidden>{locked ? "🔒" : isDone ? "✅" : ICON[t]}</span>
              {t === "quiz" ? "Đề vượt bài" : SECTION_LABEL[t]}
            </button>
          );
        })}
      </div>

      <section className="surface mt-4 p-5 sm:p-6">
        {tab === "grammar" && (
          <>
            <Markdown>{unit.grammar}</Markdown>
            {finish("grammar")}
          </>
        )}

        {tab === "vocab" && (
          <>
            <p className="text-sm text-slate-600">
              Học {unit.vocab.length} từ dưới đây. Khi qua phần kiểm tra nhanh, các từ được thêm vào bộ thẻ <strong>Lộ trình {unit.level}</strong>{" "}
              để ôn hằng ngày.
            </p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {unit.vocab.map((v) => (
                <li key={v.term} className="rounded-xl border-l-4 border-brand-300 bg-brand-50/50 p-3">
                  <p className="font-bold text-slate-800">
                    {v.term} <span className="font-normal text-slate-600">— {v.meaningVi}</span>
                  </p>
                  {v.example && <p className="mt-1 text-sm italic text-slate-600">{v.example}</p>}
                </li>
              ))}
            </ul>
            {finish("vocab")}
          </>
        )}

        {tab === "listening" && (
          <>
            <h2 className="font-bold text-slate-800">{unit.listening.title}</h2>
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
                className="btn-secondary mt-4 px-4 py-2"
              >
                Hiện lời thoại
              </button>
            )}
            {unit.listening.credit && (
              <div className="mt-3 text-xs text-slate-500">
                <Markdown>{unit.listening.credit}</Markdown>
              </div>
            )}
            {finish("listening")}
          </>
        )}

        {tab === "reading" && (
          <>
            <h2 className="text-lg font-bold text-slate-800">{unit.reading.title}</h2>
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
            {finish("reading")}
          </>
        )}

        {tab === "quiz" &&
          (allDone ? (
            <>
              <h2 className="font-bold text-slate-800">Đề kiểm tra vượt bài</h2>
              {unit.state === "passed" ? (
                <div className="mt-3 mb-4 flex flex-wrap items-center gap-3 rounded-xl bg-emerald-50 px-4 py-3 ring-1 ring-emerald-200">
                  {unit.bestPercent != null && <span className="text-3xl font-black text-emerald-700">{unit.bestPercent}%</span>}
                  <p className="text-sm font-semibold text-emerald-800">
                    ✓ Bạn đã qua Unit này.
                    {unit.bestPercent != null && <span className="block text-xs font-medium">Điểm cao nhất của bạn</span>}
                  </p>
                  {unit.next?.open && (
                    <Link href={`/units/${unit.next.id}`} className="btn-primary ml-auto py-2">
                      Sang Unit tiếp theo →
                    </Link>
                  )}
                </div>
              ) : (
                <p className="mt-1 mb-4 text-sm text-slate-600">
                  Cần đạt từ 70% để mở bài tiếp theo.
                  {unit.bestPercent != null && ` Điểm cao nhất của bạn: ${unit.bestPercent}%.`}
                </p>
              )}
              {/* One runner for both states: passing refreshes the page and must not drop the result. */}
              <PathQuizRunner
                start={{ kind: "UNIT", target: unit.id }}
                startLabel={unit.state === "passed" ? "Làm lại để ôn" : undefined}
                onDone={() => router.refresh()}
              />
            </>
          ) : (
            <p className="text-sm text-slate-600">
              🔒 Hãy học xong các phần: {required.filter((s) => !done.includes(s)).map((s) => SECTION_LABEL[s]).join(", ")} để mở đề vượt bài.
            </p>
          ))}

        {error && (
          <p role="alert" className="mt-3 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700 ring-1 ring-red-200">
            {error}
          </p>
        )}
      </section>

      {(unit.writingPromptId || unit.speakingTopicId) && (
        <section className="surface mt-4 p-5">
          <h2 className="text-sm font-bold text-slate-800">Luyện thêm (AI chấm, không bắt buộc)</h2>
          <p className="mt-1 text-xs text-slate-500">Phần Viết và Nói là bắt buộc ở bài thi lên cấp — luyện trước ở đây.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {unit.writingPromptId && (
              <Link href={`/skills/writing/${unit.writingPromptId}`} className="btn-secondary px-4 py-2">
                ✍️ Luyện viết
              </Link>
            )}
            {unit.speakingTopicId && (
              <Link href={`/speaking/${unit.speakingTopicId}`} className="btn-secondary px-4 py-2">
                🎤 Luyện nói
              </Link>
            )}
          </div>
        </section>
      )}
    </WordLookupProvider>
  );
}
