import { redirect } from "next/navigation";
import { Suspense } from "react";
import { getCurrentUser } from "@/lib/auth";

// The session is read at request time, so the guard streams in behind Suspense
// (required with cacheComponents). Children render only after the role check.
async function AdminGuard({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  if (!user) redirect("/login?next=/admin");
  if (user.role !== "ADMIN") redirect("/dashboard");
  return <>{children}</>;
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense
      fallback={
        <main className="mx-auto w-full max-w-4xl px-4 py-10">
          <div className="h-8 w-56 animate-pulse rounded bg-gray-200" />
        </main>
      }
    >
      <AdminGuard>{children}</AdminGuard>
    </Suspense>
  );
}
