import type { Metadata } from "next";
import { UnitForm } from "@/components/admin/UnitForm";
import { BackLink } from "@/components/ui/BackLink";
import { requireAdminPage } from "@/lib/admin";
import { listTaskOptions } from "@/lib/admin-units";

export const instant = false;
export const metadata: Metadata = { title: "Thêm Unit" };

export default async function NewUnitPage() {
  await requireAdminPage("/admin/units/new");
  const tasks = await listTaskOptions();
  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-8">
      <BackLink href="/admin/units">Lộ trình học</BackLink>
      <h1 className="mt-4 mb-5 text-2xl font-semibold text-slate-800">Thêm Unit</h1>
      <UnitForm tasks={tasks} />
    </main>
  );
}
