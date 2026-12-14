import { Markdown } from "@/components/Markdown";

/** Reading passage shown beside the questions while taking a reading exam (English only). */
export function ExamPassage({ title, paragraphs, credit }: { title: string; paragraphs: string[]; credit?: string }) {
  return (
    <article aria-label="Bài đọc" className="surface p-5 sm:p-7">
      <p className="text-xs font-semibold tracking-wide text-brand-700 uppercase">Bài đọc</p>
      <h2 className="mt-1 text-xl font-bold text-slate-800">{title}</h2>
      <div className="mt-4 space-y-4 text-[17px] leading-8 text-slate-700">
        {paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
      {credit && (
        <div className="mt-5 border-t border-slate-200 pt-3 text-xs text-slate-500">
          <Markdown>{credit}</Markdown>
        </div>
      )}
    </article>
  );
}
