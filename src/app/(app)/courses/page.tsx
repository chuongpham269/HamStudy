import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { getCurrentUser } from "@/lib/auth";
import { listCourseLevels, listCourses, type CourseCard } from "@/lib/courses";

export const metadata: Metadata = { title: "Khóa học" };

function CourseThumb({ course }: { course: CourseCard }) {
  if (course.thumbnailUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- thumbnails come from external storage
      <img src={course.thumbnailUrl} alt="" className="aspect-video w-full object-cover" />
    );
  }
  return (
    <div className="flex aspect-video w-full items-center justify-center bg-gradient-to-br from-blue-500 to-indigo-600 text-3xl font-bold text-white/90">
      {course.level}
    </div>
  );
}

async function CourseGrid({ searchParams }: { searchParams: PageProps<"/courses">["searchParams"] }) {
  if (!(await getCurrentUser())) redirect("/login?next=/courses");

  const { level: rawLevel } = await searchParams;
  const levels = await listCourseLevels();
  const level = typeof rawLevel === "string" && levels.includes(rawLevel) ? rawLevel : undefined;
  const courses = await listCourses(level);

  const chip = (active: boolean) =>
    `rounded-full px-3.5 py-1.5 text-sm font-medium ring-1 transition ${
      active ? "bg-blue-600 text-white ring-blue-600" : "bg-white text-gray-700 ring-gray-300 hover:bg-gray-50"
    }`;

  return (
    <>
      <nav aria-label="Lọc theo trình độ" className="mb-6 flex flex-wrap gap-2">
        <Link href="/courses" className={chip(!level)} aria-current={!level ? "page" : undefined}>
          Tất cả
        </Link>
        {levels.map((l) => (
          <Link
            key={l}
            href={`/courses?level=${encodeURIComponent(l)}`}
            className={chip(level === l)}
            aria-current={level === l ? "page" : undefined}
          >
            {l}
          </Link>
        ))}
      </nav>

      {courses.length === 0 ? (
        <p className="rounded-xl bg-white p-8 text-center text-gray-500 ring-1 ring-gray-200">
          Chưa có khóa học nào ở trình độ này.
        </p>
      ) : (
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((c) => (
            <li key={c.id}>
              <Link
                href={`/courses/${c.id}`}
                className="group block h-full overflow-hidden rounded-2xl bg-white ring-1 ring-gray-200 transition hover:shadow-md hover:ring-blue-300"
              >
                <CourseThumb course={c} />
                <div className="p-4">
                  <div className="flex items-center gap-2 text-xs font-medium">
                    <span className="rounded-full bg-blue-50 px-2 py-0.5 text-blue-700">{c.level}</span>
                    <span className="text-gray-500">{c.lessonCount} bài học</span>
                  </div>
                  <h2 className="mt-2 font-semibold text-gray-900 group-hover:text-blue-700">{c.title}</h2>
                  {c.description && <p className="mt-1 line-clamp-2 text-sm text-gray-600">{c.description}</p>}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

function GridSkeleton() {
  return (
    <>
      <div className="mb-6 flex gap-2">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-8 w-16 animate-pulse rounded-full bg-gray-200" />
        ))}
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-64 animate-pulse rounded-2xl bg-gray-200" />
        ))}
      </div>
    </>
  );
}

export default function CoursesPage({ searchParams }: PageProps<"/courses">) {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:py-10">
      <h1 className="mb-4 text-2xl font-semibold text-gray-900 sm:text-3xl">Khóa học</h1>
      <Suspense fallback={<GridSkeleton />}>
        <CourseGrid searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
