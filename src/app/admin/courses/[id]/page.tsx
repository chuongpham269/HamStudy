import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CourseForm } from "@/components/admin/CourseForm";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { requireAdminPage } from "@/lib/admin";
import { getCourseAdmin } from "@/lib/admin-courses";

// Admin pages block on fresh, per-request data.
export const instant = false;

export const metadata: Metadata = { title: "Sửa khóa học" };

const TYPE_LABEL: Record<string, string> = {
  VIDEO: "Video",
  READING: "Bài đọc",
  GRAMMAR: "Ngữ pháp",
};

export default async function EditCoursePage({ params }: PageProps<"/admin/courses/[id]">) {
  const { id } = await params;
  await requireAdminPage(`/admin/courses/${id}`);
  const course = await getCourseAdmin(id);
  if (!course) notFound();

  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-8">
      <Link href="/admin/courses" className="text-sm text-brand-600 hover:underline">
        ← Khóa học
      </Link>
      <div className="mt-2 mb-5 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold text-slate-800">{course.title}</h1>
        <DeleteButton
          url={`/api/admin/courses/${course.id}`}
          kind="course"
          name={course.title}
          redirectTo="/admin/courses"
        />
      </div>

      <CourseForm
        courseId={course.id}
        initial={{ title: course.title, description: course.description, level: course.level }}
      />

      <div className="mt-8 mb-3 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-slate-800">Bài học ({course.lessons.length})</h2>
        <Link
          href={`/admin/courses/${course.id}/lessons/new`}
          className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700"
        >
          + Thêm bài học
        </Link>
      </div>

      {course.lessons.length === 0 ? (
        <p className="rounded-xl bg-white p-6 text-center text-slate-500 ring-1 ring-slate-200">
          Khóa học chưa có bài học.
        </p>
      ) : (
        <div className="overflow-x-auto rounded-xl bg-white ring-1 ring-slate-200">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="w-16 px-4 py-3 font-medium">Thứ tự</th>
                <th className="px-4 py-3 font-medium">Tên bài học</th>
                <th className="px-4 py-3 font-medium">Loại</th>
                <th className="px-4 py-3 text-right font-medium">Phụ đề</th>
                <th className="px-4 py-3 text-right font-medium">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {course.lessons.map((l) => (
                <tr key={l.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 tabular-nums text-slate-500">{l.order}</td>
                  <td className="px-4 py-3 font-medium text-slate-800">
                    <Link href={`/admin/lessons/${l.id}`} className="hover:text-brand-700 hover:underline">
                      {l.title}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-slate-700">{TYPE_LABEL[l.lessonType] ?? l.lessonType}</td>
                  <td className="px-4 py-3 text-right tabular-nums text-slate-500">{l.cueCount || "—"}</td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <Link
                        href={`/admin/lessons/${l.id}`}
                        className="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-700 ring-1 ring-slate-300 hover:bg-slate-50"
                      >
                        Sửa
                      </Link>
                      <DeleteButton url={`/api/admin/lessons/${l.id}`} kind="lesson" name={l.title} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
