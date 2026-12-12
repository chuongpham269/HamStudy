import type { Metadata } from "next";
import Link from "next/link";
import { SimpleDeleteButton } from "@/components/admin/SimpleDeleteButton";
import { requireAdminPage } from "@/lib/admin";
import { listUnitsAdmin } from "@/lib/admin-units";

export const instant = false;
export const metadata: Metadata = { title: "Lộ trình học" };

export default async function AdminUnitsPage() {
  await requireAdminPage("/admin/units");
  const units = await listUnitsAdmin();

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold text-slate-800">Lộ trình học</h1>
        <div className="flex gap-2">
          <Link href="/admin/placement" className="rounded-lg px-4 py-2 text-sm font-medium text-brand-700 ring-1 ring-brand-200 hover:bg-brand-50">
            Kiểm tra đầu vào
          </Link>
          <Link href="/admin/units/new" className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700">
            + Thêm Unit
          </Link>
        </div>
      </div>
      {units.length === 0 ? (
        <p className="rounded-xl bg-white p-8 text-center text-slate-500 ring-1 ring-slate-200">Chưa có Unit nào.</p>
      ) : (
        <div className="overflow-x-auto rounded-xl bg-white ring-1 ring-slate-200">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3 font-medium">Unit</th>
                <th className="px-4 py-3 text-right font-medium">Từ vựng</th>
                <th className="px-4 py-3 text-right font-medium">Câu hỏi</th>
                <th className="px-4 py-3 text-right font-medium">Học viên đã qua</th>
                <th className="px-4 py-3 text-right font-medium">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {units.map((u) => (
                <tr key={u.id} className={u.published ? "" : "bg-slate-50 text-slate-400"}>
                  <td className="px-4 py-3">
                    <Link href={`/admin/units/${u.id}`} className="font-medium text-slate-800 hover:text-brand-600">
                      {u.level} · Unit {u.order}: {u.title}
                    </Link>
                    {!u.published && <span className="ml-2 text-xs">(ẩn)</span>}
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums">{u.vocabCount}</td>
                  <td className={`px-4 py-3 text-right tabular-nums ${u.questionCount < 12 ? "font-semibold text-red-600" : ""}`}>{u.questionCount}</td>
                  <td className="px-4 py-3 text-right tabular-nums">{u.passedCount}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex justify-end gap-3">
                      <Link href={`/admin/units/${u.id}`} className="text-sm font-medium text-brand-600 hover:underline">
                        Sửa
                      </Link>
                      <SimpleDeleteButton
                        url={`/api/admin/units/${u.id}`}
                        name={u.title}
                        message="Xóa Unit này? Tiến độ của học viên ở Unit này cũng bị xóa."
                      />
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
