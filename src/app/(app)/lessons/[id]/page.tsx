import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { LESSON_TYPE_LABEL, LessonTypeIcon } from "@/components/courses/LessonTypeIcon";
import { Markdown } from "@/components/Markdown";
import { getCurrentUser } from "@/lib/auth";
import { VideoLesson } from "@/components/video/VideoLesson";
import { ReadingLesson } from "@/components/reading/ReadingLesson";
import { recordLessonView } from "@/lib/catalog";
import { ACTIVITY_KINDS, type ActivityKind } from "@/lib/goals";
import { SKILL_LABEL, slugForSkill, type LessonSkill } from "@/lib/taxonomy";
import { getLesson, resolveVideoSource, type Cue, type VideoSource } from "@/lib/courses";
import { ActivityPing } from "@/components/goals/ActivityPing";

// Resolve the lesson before streaming starts so a bad id returns a real 404.
export const instant = false;

export async function generateMetadata({ params }: PageProps<"/lessons/[id]">) {
  const lesson = await getLesson((await params).id);
  return { title: lesson?.title ?? "Bài học" };
}

/**
 * Fallback for reading lessons stored as markdown without cues: one English-only
 * block per paragraph, dropping a heading that just repeats the lesson title.
 */
function paragraphsToCues(content: string, title: string): Cue[] {
  return content
    .split(/\n\s*\n/)
    .map((p) => p.replace(/^#+\s*/, "").replace(/\*\*|__/g, "").replace(/\s+/g, " ").trim())
    .filter((p) => p && p.toLowerCase() !== title.toLowerCase())
    .map((en, i) => ({ startMs: i, endMs: i + 1, en }));
}

/** Back to the list the lesson belongs to (Giải trí or the skill), at its level. */
function backLink(lesson: { section: string; skill: LessonSkill; lessonType: string; level: string | null }) {
  const query = lesson.level ? `?level=${lesson.level}` : "";
  if (lesson.section === "ENTERTAINMENT") {
    const story = lesson.lessonType === "STORY";
    return { href: `/entertainment/${story ? "stories" : "movies"}${query}`, label: `Giải trí · ${story ? "Truyện" : "Phim"}` };
  }
  return { href: `/skills/${slugForSkill(lesson.skill)}${query}`, label: `Kỹ năng · ${SKILL_LABEL[lesson.skill]}` };
}

/** Goal activity a lesson counts towards. */
function activityOf(lesson: { section: string; skill: string }): ActivityKind {
  if (lesson.section === "ENTERTAINMENT") return "ENTERTAINMENT";
  return (ACTIVITY_KINDS as readonly string[]).includes(lesson.skill) ? (lesson.skill as ActivityKind) : "READING";
}

export default async function LessonPage({ params }: PageProps<"/lessons/[id]">) {
  const { id } = await params;
  const user = await getCurrentUser();
  if (!user) redirect(`/login?next=/lessons/${encodeURIComponent(id)}`);
  const lesson = await getLesson(id);
  if (!lesson) notFound();

  // Opening a lesson counts towards skill progress ("đã học").
  await recordLessonView(user.id, lesson.id, activityOf(lesson));
  const back = backLink(lesson);

  const isVideo = lesson.lessonType === "VIDEO";
  const isReading = lesson.lessonType === "STORY" || lesson.lessonType === "READING";
  let video: VideoSource | null = null;
  let videoError = "";
  if (isVideo) {
    try {
      video = await resolveVideoSource(lesson.media);
    } catch (err) {
      console.error("resolve video source failed", err);
      videoError = "Không tải được video. Vui lòng thử lại sau.";
    }
  }

  return (
    <main className={`mx-auto w-full px-4 py-8 sm:py-10 ${isVideo ? "max-w-6xl" : isReading ? "max-w-5xl" : "max-w-3xl"}`}>
      <ActivityPing kind={activityOf(lesson)} />
      <Link href={back.href} className="text-sm text-blue-600 hover:underline">
        ← {back.label}
      </Link>
      <div className="mt-3 mb-6 flex items-center gap-3">
        <LessonTypeIcon type={lesson.lessonType} size={44} />
        <div className="min-w-0">
          <p className="text-xs text-gray-500">{LESSON_TYPE_LABEL[lesson.lessonType]}</p>
          <h1 className="text-2xl font-semibold text-gray-900 sm:text-3xl">{lesson.title}</h1>
        </div>
      </div>

      {isVideo ? (
        video ? (
          <VideoLesson source={video} cues={lesson.cues} lessonId={lesson.id} />
        ) : (
          <p role="alert" className="rounded-2xl bg-white p-8 text-center text-gray-600 ring-1 ring-gray-200">
            {videoError || "Bài học này chưa có video."}
          </p>
        )
      ) : isReading ? (
        <ReadingLesson
          lessonId={lesson.id}
          cues={lesson.cues.length ? lesson.cues : paragraphsToCues(lesson.content, lesson.title)}
        />
      ) : (
        <article className="rounded-2xl bg-white p-5 ring-1 ring-gray-200 sm:p-8">
          {lesson.content ? (
            <Markdown>{lesson.content}</Markdown>
          ) : (
            <p className="text-gray-500">Bài học chưa có nội dung.</p>
          )}
        </article>
      )}
    </main>
  );
}
