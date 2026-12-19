import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import { Markdown } from "@/components/Markdown";
import { LevelSpeaking, LevelWriting } from "@/components/path/LevelExamParts";
import { PathQuizRunner } from "@/components/path/PathQuizRunner";
import { BackLink } from "@/components/ui/BackLink";
import { getCurrentUser } from "@/lib/auth";
import { isPathLevel, LEVEL_QUIZ_SIZE, type PathLevel } from "@/lib/path";
import { getLevelExam } from "@/lib/path-store";
import { getTopic } from "@/lib/speaking";
import { getWritingPrompt } from "@/lib/writing";

export const instant = false;

function Part({ n, title, done, children }: { n: number; title: string; done: boolean; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl bg-white p-5 shadow-soft ring-1 ring-slate-200 sm:p-6">
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-bold text-slate-800">
          Phần {n}: {title}
        </h2>
        {done && <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-700">✓ Đạt</span>}
      </div>
      <div className="mt-3">{children}</div>
    </section>
  );
}

async function LevelContent({ level }: { level: PathLevel }) {
  const user = await getCurrentUser();
  if (!user) redirect(`/login?next=/path/level/${level}`);
  const data = await getLevelExam(user.id, level);
  if (!data) redirect("/path");
  const { exam } = data;

  if (exam.passed) {
    return (
      <div className="rounded-2xl bg-emerald-50 p-6 text-center ring-1 ring-emerald-200">
        <p className="text-3xl">🎓</p>
        <p className="mt-2 text-xl font-black text-emerald-800">Bạn đã qua cấp {level}!</p>
        <p className="mt-1 text-sm text-slate-700">Cấp tiếp theo đã được mở trong lộ trình.</p>
      </div>
    );
  }
  if (!exam.open) redirect("/path");

  const [prompt, topic] = await Promise.all([
    exam.writing ? getWritingPrompt(exam.writing.id) : null,
    exam.speaking ? getTopic(exam.speaking.id) : null,
  ]);
  const scoreLine = (best: number | null) =>
    `Cần từ ${exam.minScore}/100 điểm AI. ${best == null ? "Chưa nộp bài." : `Điểm cao nhất của bạn: ${Math.round(best)}.`}`;

  return (
    <div className="space-y-4">
      <Part n={1} title={`Trắc nghiệm (${LEVEL_QUIZ_SIZE} câu, đạt từ 70%)`} done={exam.quizPassed}>
        {exam.quizPassed && <p className="mb-3 text-sm text-slate-600">Bạn đã qua phần trắc nghiệm.</p>}
        {/* Always rendered: passing refreshes the page and must not drop the result. */}
        <PathQuizRunner
          start={{ kind: "LEVEL", target: level }}
          startLabel={exam.quizPassed ? "Làm lại để ôn" : "Bắt đầu phần trắc nghiệm"}
        />
      </Part>

      {prompt && exam.writing && (
        <Part n={2} title="Viết" done={(exam.writing.best ?? 0) >= exam.minScore}>
          <p className="mb-3 text-sm text-slate-600">{scoreLine(exam.writing.best)}</p>
          <div className="mb-4 rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200">
            <p className="font-semibold text-slate-800">{prompt.title}</p>
            <Markdown>{prompt.prompt}</Markdown>
          </div>
          {(exam.writing.best ?? 0) < exam.minScore && (
            <LevelWriting promptId={prompt.id} minWords={prompt.minWords} maxWords={prompt.maxWords} />
          )}
        </Part>
      )}

      {topic && exam.speaking && (
        <Part n={3} title="Nói" done={(exam.speaking.best ?? 0) >= exam.minScore}>
          <p className="mb-3 text-sm text-slate-600">{scoreLine(exam.speaking.best)}</p>
          <div className="mb-4 rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200">
            <p className="font-semibold text-slate-800">{topic.title}</p>
            <p className="mt-1 text-sm text-slate-700">{topic.prompt}</p>
          </div>
          {(exam.speaking.best ?? 0) < exam.minScore && <LevelSpeaking topicId={topic.id} />}
        </Part>
      )}
    </div>
  );
}

export default async function LevelExamPage({ params }: PageProps<"/path/level/[level]">) {
  const { level } = await params;
  if (!isPathLevel(level)) notFound();
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8 sm:py-10">
      <BackLink href="/path">Lộ trình</BackLink>
      <h1 className="mt-4 text-2xl font-black text-slate-800 sm:text-3xl">Bài thi lên cấp {level}</h1>
      <p className="mt-1 mb-5 text-sm text-slate-600">
        Qua đủ cả 3 phần để mở khóa mọi Unit đến hết cấp {level} và bài đầu của cấp tiếp theo. Mỗi phần làm lại được nhiều lần; phần trắc nghiệm đổi đề mỗi lần.
      </p>
      <Suspense fallback={<div className="h-64 animate-pulse rounded-2xl bg-slate-200" />}>
        <LevelContent level={level} />
      </Suspense>
    </main>
  );
}
