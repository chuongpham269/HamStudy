import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { PlacementStart } from "@/components/path/PlacementStart";
import { getCurrentUser } from "@/lib/auth";
import { hasPath } from "@/lib/path-store";

export const instant = false;

export const metadata: Metadata = { title: "Kiểm tra đầu vào" };

async function Placement() {
  const user = await getCurrentUser();
  if (!user) redirect("/login?next=/placement");
  if (await hasPath(user.id)) redirect("/path");
  return <PlacementStart />;
}

export default function PlacementPage() {
  return (
    <main className="mx-auto w-full max-w-2xl px-4 py-8 sm:py-10">
      <h1 className="text-2xl font-black text-slate-800 sm:text-3xl">Kiểm tra đầu vào</h1>
      <p className="mt-2 text-sm text-slate-600">
        36 câu từ dễ đến khó (A1 → C2): ngữ pháp, từ vựng, đọc hiểu và nghe. Kết quả xếp bạn vào cấp độ phù hợp để bắt đầu lộ
        trình. Bài chỉ làm một lần — hãy làm thật, đừng đoán bừa.
      </p>
      <div className="mt-6">
        <Suspense fallback={<div className="h-24 animate-pulse rounded-2xl bg-slate-200" />}>
          <Placement />
        </Suspense>
      </div>
    </main>
  );
}
