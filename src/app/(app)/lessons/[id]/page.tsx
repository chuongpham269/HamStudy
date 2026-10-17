import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { LESSON_TYPE_LABEL, LessonTypeIcon } from "@/components/courses/LessonTypeIcon";
import { Markdown } from "@/components/Markdown";
import { getCurrentUser } from "@/lib/auth";
import { VideoLesson } from "@/components/video/VideoLesson";
import { getLesson, resolveVideoSource, type LessonType, type VideoSource } from "@/lib/courses";

// Resolve the lesson before streaming starts so a bad id returns a real 404.
export const instant = false;

export async function generateMetadata({ params }: PageProps<"/lessons/[id]">) {
  const lesson = await getLesson((await params).id);
  return { title: lesson?.title ?? "Bài học" };
}

function ComingSoon({ type }: { type: LessonType }) {
  return (
    <div className="rounded-2xl bg-white p-10 text-center ring-1 ring-gray-200">
      <p className="text-4xl" aria-hidden>
        🚧
      </p>
      <p className="mt-3 font-medium text-gray-900">Đang phát triển</p>
      <p className="mt-1 text-sm text-gray-500">
        Giao diện học dạng {LESSON_TYPE_LABEL[type].toLowerCase()} sẽ sớm ra mắt.
      </p>
    </div>
  );
}

export default async function LessonPage({ params }: PageProps<"/lessons/[id]">) {
  const { id } = await params;
  if (!(await getCurrentUser())) redirect(`/login?next=/lessons/${encodeURIComponent(id)}`);
  const lesson = await getLesson(id);
  if (!lesson) notFound();

  const isVideo = lesson.lessonType === "VIDEO";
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
    <main className={`mx-auto w-full px-4 py-8 sm:py-10 ${isVideo ? "max-w-6xl" : "max-w-3xl"}`}>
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
      ) : lesson.lessonType === "GRAMMAR" ? (
        <article className="rounded-2xl bg-white p-5 ring-1 ring-gray-200 sm:p-8">
          {lesson.content ? (
            <Markdown>{lesson.content}</Markdown>
          ) : (
            <p className="text-gray-500">Bài học chưa có nội dung.</p>
          )}
        </article>
      ) : (
        <ComingSoon type={lesson.lessonType} />
      )}
    </main>
  );
}
