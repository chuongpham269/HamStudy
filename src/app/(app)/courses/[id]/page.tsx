import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { LESSON_TYPE_LABEL, LessonTypeIcon } from "@/components/courses/LessonTypeIcon";
import { getCurrentUser } from "@/lib/auth";
import { getCourseWithLessons } from "@/lib/courses";

// Resolve the course before streaming starts so a bad id returns a real 404.
export const instant = false;

export async function generateMetadata({ params }: PageProps<"/courses/[id]">) {
  const course = await getCourseWithLessons((await params).id);
  return { title: course?.title ?? "Khóa học" };
}

export default async function CourseDetailPage({ params }: PageProps<"/courses/[id]">) {
  const { id } = await params;
  if (!(await getCurrentUser())) redirect(`/login?next=/courses/${encodeURIComponent(id)}`);
  const course = await getCourseWithLessons(id);
  if (!course) notFound();

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8 sm:py-10">
      <Link href="/courses" className="text-sm text-blue-600 hover:underline">
        ← Tất cả khóa học
      </Link>
      <div className="mt-3">
        <span className="rounded-full bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700">{course.level}</span>
        <h1 className="mt-2 text-2xl font-semibold text-gray-900 sm:text-3xl">{course.title}</h1>
        {course.description && <p className="mt-2 text-gray-600">{course.description}</p>}
      </div>

      <h2 className="mt-8 mb-3 text-sm font-semibold uppercase tracking-wide text-gray-500">
        {course.lessons.length} bài học
      </h2>
      {course.lessons.length === 0 ? (
        <p className="rounded-xl bg-white p-6 text-center text-gray-500 ring-1 ring-gray-200">
          Khóa học này chưa có bài học.
        </p>
      ) : (
        <ol className="space-y-3">
          {course.lessons.map((lesson, i) => (
            <li key={lesson.id}>
              <Link
                href={`/lessons/${lesson.id}`}
                className="flex items-center gap-4 rounded-xl bg-white p-4 ring-1 ring-gray-200 transition hover:ring-blue-300"
              >
                <LessonTypeIcon type={lesson.lessonType} />
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-gray-500">
                    Bài {i + 1} · {LESSON_TYPE_LABEL[lesson.lessonType]}
                  </p>
                  <p className="truncate font-medium text-gray-900">{lesson.title}</p>
                </div>
                <span aria-hidden className="text-gray-400">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ol>
      )}
    </main>
  );
}
