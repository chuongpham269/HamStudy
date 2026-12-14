import { notFound, redirect } from "next/navigation";
import { ExamPassage } from "@/components/exams/ExamPassage";
import { ExamTaker } from "@/components/exams/ExamTaker";
import { getCurrentUser } from "@/lib/auth";
import { bundleForExamAttempt } from "@/lib/bundles";
import { getLesson, resolveVideoSource } from "@/lib/courses";
import { getActiveAttempt, getExamSummary } from "@/lib/exams";
import { ActivityPing } from "@/components/goals/ActivityPing";

// Resolve the exam and attempt before streaming so redirects/404s are real.
export const instant = false;

export async function generateMetadata({ params }: PageProps<"/exams/[id]/take">) {
  const exam = await getExamSummary((await params).id);
  return { title: exam ? `Làm bài: ${exam.title}` : "Làm bài" };
}

/** Passage of the reading lesson an exam is attached to: its cues, else its markdown paragraphs. */
async function readingPassage(lessonId: string) {
  const lesson = await getLesson(lessonId);
  if (!lesson) return null;
  const fromCues = lesson.cues.length > 0;
  const paragraphs = fromCues
    ? lesson.cues.map((c) => c.en)
    : lesson.content
        .split(/\n\s*\n/)
        .map((p) => p.replace(/^#+\s*/, "").replace(/\*\*|__/g, "").replace(/\s+/g, " ").trim())
        .filter((p) => p && p.toLowerCase() !== lesson.title.toLowerCase());
  if (!paragraphs.length) return null;
  // With cues, the markdown content holds the source credit.
  return { title: lesson.title, paragraphs, credit: fromCues && lesson.content ? lesson.content : undefined };
}

export default async function TakeExamPage({ params, searchParams }: PageProps<"/exams/[id]/take">) {
  const { id } = await params;
  const { bundle } = await searchParams;
  const user = await getCurrentUser();
  if (!user) redirect(`/login?next=/exams/${encodeURIComponent(id)}/take`);
  const exam = await getExamSummary(id);
  if (!exam) notFound();

  // Resume the in-progress attempt (deadline comes from the server, so a
  // reload doesn't reset the timer). No attempt -> back to the intro page.
  // ?bundle= must be the user's own full test that contains this exam.
  const bundleId = typeof bundle === "string" ? await bundleForExamAttempt(user.id, bundle, exam.id) : null;
  if (typeof bundle === "string" && !bundleId) notFound();
  const runHref = bundleId ? `/exams/bundles/run/${bundleId}` : undefined;

  const attempt = await getActiveAttempt(user.id, exam.id);
  if (!attempt) redirect(runHref ?? `/exams/${exam.id}`);
  // Time ran out while away: it has just been graded from the saved answers.
  if ("expired" in attempt) redirect(runHref ?? `/exams/${exam.id}/result/${attempt.expired}`);

  // A listening exam attached to a lesson plays that lesson's audio above the questions
  // (lesson pages are no longer reachable, so the questions are answered here).
  let audioUrl: string | null = null;
  if (exam.skill === "LISTENING" && exam.lessonId) {
    const lesson = await getLesson(exam.lessonId);
    const source = lesson ? await resolveVideoSource(lesson.media).catch(() => null) : null;
    audioUrl = source?.kind === "FILE" ? source.url : null;
  }

  // Reading questions are answered with the passage on the same page.
  const passage = exam.skill === "READING" && exam.lessonId ? await readingPassage(exam.lessonId) : null;

  if (passage) {
    return (
      <main className="mx-auto w-full max-w-7xl px-4 pt-4 pb-10">
        <ActivityPing kind="EXAM" />
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-start">
          {/* Passage scrolls on its own so the questions stay in view. */}
          <div className="min-w-0 lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto">
            <ExamPassage {...passage} />
          </div>
          <ExamTaker examId={exam.id} title={exam.title} data={attempt.active} afterSubmitHref={runHref} compact />
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-5xl px-4 pb-10">
      <ActivityPing kind="EXAM" />
      {audioUrl ? (
        <div className="surface mt-4 p-4">
          <p className="mb-2 text-xs font-semibold tracking-wide text-brand-700 uppercase">🎧 Bài nghe · nghe lại được khi làm</p>
          <audio controls preload="metadata" src={audioUrl} className="w-full" aria-label="Bài nghe">
            Trình duyệt không hỗ trợ phát audio.
          </audio>
        </div>
      ) : (
        exam.skill === "LISTENING" &&
        exam.lessonId && (
          <p role="alert" className="mt-4 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-800 ring-1 ring-amber-200">
            Không tải được bài nghe của đề này. Vui lòng thử lại sau.
          </p>
        )
      )}
      <ExamTaker examId={exam.id} title={exam.title} data={attempt.active} afterSubmitHref={runHref} />
    </main>
  );
}
