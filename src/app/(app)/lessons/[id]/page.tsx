import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { LESSON_TYPE_LABEL, LessonTypeIcon } from "@/components/courses/LessonTypeIcon";
import { Markdown } from "@/components/Markdown";
import { getCurrentUser } from "@/lib/auth";
import { VideoLesson } from "@/components/video/VideoLesson";
import { ReadingLesson } from "@/components/reading/ReadingLesson";
import { getLesson, resolveVideoSource, type Cue, type VideoSource } from "@/lib/courses";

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

export default async function LessonPage({ params }: PageProps<"/lessons/[id]">) {
  const { id } = await params;
  if (!(await getCurrentUser())) redirect(`/login?next=/lessons/${encodeURIComponent(id)}`);
  const lesson = await getLesson(id);
  if (!lesson) notFound();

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
      {lesson.course && (
        <Link href={`/courses/${lesson.course.id}`} className="text-sm text-blue-600 hover:underline">
          ← {lesson.course.title}
        </Link>
      )}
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
