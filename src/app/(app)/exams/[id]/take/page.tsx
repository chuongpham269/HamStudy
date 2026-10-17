import { notFound, redirect } from "next/navigation";
import { ExamTaker } from "@/components/exams/ExamTaker";
import { getCurrentUser } from "@/lib/auth";
import { getActiveAttempt, getExamSummary } from "@/lib/exams";

// Resolve the exam and attempt before streaming so redirects/404s are real.
export const instant = false;

export async function generateMetadata({ params }: PageProps<"/exams/[id]/take">) {
  const exam = await getExamSummary((await params).id);
  return { title: exam ? `Làm bài: ${exam.title}` : "Làm bài" };
}

export default async function TakeExamPage({ params }: PageProps<"/exams/[id]/take">) {
  const { id } = await params;
  const user = await getCurrentUser();
  if (!user) redirect(`/login?next=/exams/${encodeURIComponent(id)}/take`);
  const exam = await getExamSummary(id);
  if (!exam) notFound();

  // Resume the in-progress attempt (deadline comes from the server, so a
  // reload doesn't reset the timer). No attempt -> back to the intro page.
  const attempt = await getActiveAttempt(user.id, exam.id);
  if (!attempt) redirect(`/exams/${exam.id}`);
  // Time ran out while away: it has just been graded from the saved answers.
  if ("expired" in attempt) redirect(`/exams/${exam.id}/result/${attempt.expired}`);

  return (
    <main className="mx-auto w-full max-w-5xl px-4 pb-10">
      <ExamTaker examId={exam.id} title={exam.title} data={attempt.active} />
    </main>
  );
}
