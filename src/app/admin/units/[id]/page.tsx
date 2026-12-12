import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { UnitForm } from "@/components/admin/UnitForm";
import { BackLink } from "@/components/ui/BackLink";
import { requireAdminPage } from "@/lib/admin";
import { getUnitAdmin, listTaskOptions } from "@/lib/admin-units";

export const instant = false;
export const metadata: Metadata = { title: "Sửa Unit" };

export default async function EditUnitPage({ params }: PageProps<"/admin/units/[id]">) {
  const { id } = await params;
  await requireAdminPage(`/admin/units/${id}`);
  const [unit, tasks] = await Promise.all([getUnitAdmin(id), listTaskOptions()]);
  if (!unit) notFound();
  const { id: unitId, ...initial } = unit;
  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-8">
      <BackLink href="/admin/units">Lộ trình học</BackLink>
      <h1 className="mt-4 mb-5 text-2xl font-semibold text-slate-800">
        {unit.level} · Unit {unit.order}: {unit.title}
      </h1>
      <UnitForm unitId={unitId} initial={initial} tasks={tasks} />
    </main>
  );
}
