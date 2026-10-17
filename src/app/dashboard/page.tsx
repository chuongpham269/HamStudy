import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { getCurrentUser } from "@/lib/auth";

export const metadata: Metadata = { title: "Bảng điều khiển" };

async function Greeting({ searchParams }: { searchParams: PageProps<"/dashboard">["searchParams"] }) {
  const user = await getCurrentUser();
  if (!user) redirect("/login?next=/dashboard");
  const { welcome } = await searchParams;

  return (
    <>
      {welcome === "1" && (
        <div role="status" className="mb-6 rounded-lg bg-green-50 px-4 py-3 text-sm text-green-800 ring-1 ring-green-200">
          Tạo tài khoản thành công!
        </div>
      )}
      <h1 className="text-2xl font-semibold sm:text-3xl">Xin chào {user.fullName}</h1>
    </>
  );
}

export default function DashboardPage({ searchParams }: PageProps<"/dashboard">) {
  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-10">
      <Suspense fallback={<div className="h-8 w-56 animate-pulse rounded bg-gray-200" />}>
        <Greeting searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
