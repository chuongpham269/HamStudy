import type { Metadata } from "next";
import Link from "next/link";
import { DeleteExamButton } from "@/components/admin/DeleteExamButton";
import { SKILL_LABEL, TYPE_LABEL } from "@/components/exams/labels";
import { requireAdminPage } from "@/lib/admin";
import { listExamsAdmin } from "@/lib/admin-exams";

// Admin pages block on fresh, per-request data.
export const instant = false;

export const metadata: Metadata = { title: "Quản lý đề thi" };

export default async function AdminExamsPage() {
  await requireAdminPage("/admin/exams");
  const exams = await listExamsAdmin();

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold text-slate-800">Đề thi</h1>
        <Link href="/admin/exams/new" className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700">
          + Thêm đề thi
        </Link>
      </div>

      {exams.length === 0 ? (
        <p className="rounded-xl bg-white p-8 text-center text-slate-500 ring-1 ring-slate-200">Chưa có đề thi nào.</p>
      ) : (
        <div className="overflow-x-auto rounded-xl bg-white ring-1 ring-slate-200">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3 font-medium">Tên đề</th>
                <th className="px-4 py-3 font-medium">Dạng · Kỹ năng</th>
                <th className="px-4 py-3 text-right font-medium">Số câu</th>
                <th className="px-4 py-3 text-right font-medium">Thời gian</th>
                <th className="px-4 py-3 text-right font-medium">Bài nộp</th>
                <th className="px-4 py-3 text-right font-medium">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {exams.map((e) => (
                <tr key={e.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-medium text-slate-800">
                    <Link href={`/admin/exams/${e.id}`} className="hover:text-brand-700 hover:underline">
                      {e.title}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-slate-700">
                    {TYPE_LABEL[e.type]} · {SKILL_LABEL[e.skill]}
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums text-slate-700">{e.questionCount}</td>
                  <td className="px-4 py-3 text-right tabular-nums text-slate-700">{e.durationMin} phút</td>
                  <td className="px-4 py-3 text-right tabular-nums text-slate-700">{e.submissionCount}</td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <Link
                        href={`/admin/exams/${e.id}`}
                        className="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-700 ring-1 ring-slate-300 hover:bg-slate-50"
                      >
                        Sửa
                      </Link>
                      <DeleteExamButton examId={e.id} title={e.title} />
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
