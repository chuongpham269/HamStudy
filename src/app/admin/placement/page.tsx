import type { Metadata } from "next";
import { PlacementForm } from "@/components/admin/PlacementForm";
import { BackLink } from "@/components/ui/BackLink";
import { requireAdminPage } from "@/lib/admin";
import { getPlacementBank } from "@/lib/admin-units";

export const instant = false;
export const metadata: Metadata = { title: "Kiểm tra đầu vào" };

export default async function AdminPlacementPage() {
  await requireAdminPage("/admin/placement");
  const bank = await getPlacementBank();
  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-8">
      <BackLink href="/admin/units">Lộ trình học</BackLink>
      <h1 className="mt-4 mb-5 text-2xl font-semibold text-slate-800">Ngân hàng câu hỏi kiểm tra đầu vào</h1>
      <PlacementForm initial={bank} />
    </main>
  );
}
