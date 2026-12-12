import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import { UnitStudy } from "@/components/path/UnitStudy";
import { ActivityPing } from "@/components/goals/ActivityPing";
import { BackLink } from "@/components/ui/BackLink";
import { getCurrentUser } from "@/lib/auth";
import { getUnitForLearner, PathError, requiredSections } from "@/lib/path-store";

export const instant = false;

async function UnitContent({ id }: { id: string }) {
  const user = await getCurrentUser();
  if (!user) redirect(`/login?next=/units/${encodeURIComponent(id)}`);
  let unit;
  try {
    unit = await getUnitForLearner(user.id, id);
  } catch (err) {
    if (err instanceof PathError && err.status === 404) notFound();
    if (err instanceof PathError) redirect(err.message.includes("đầu vào") ? "/placement" : "/path");
    throw err;
  }
  return (
    <>
      <ActivityPing kind="GRAMMAR" />
      <p className="mt-4 text-xs font-bold text-slate-400">
        Cấp {unit.level} · Unit {unit.order}
        {unit.state === "review" && " · Ôn tập (đã miễn theo kiểm tra đầu vào)"}
      </p>
      <h1 className="mt-1 text-2xl font-black text-slate-800 sm:text-3xl">{unit.title}</h1>
      {unit.description && <p className="mt-1 text-sm text-slate-600">{unit.description}</p>}
      <div className="mt-5">
        <UnitStudy unit={unit} required={requiredSections(unit)} />
      </div>
    </>
  );
}

export default async function UnitPage({ params }: PageProps<"/units/[id]">) {
  const { id } = await params;
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8 sm:py-10">
      <BackLink href="/path">Lộ trình</BackLink>
      <Suspense fallback={<div className="mt-6 h-64 animate-pulse rounded-2xl bg-slate-200" />}>
        <UnitContent id={id} />
      </Suspense>
    </main>
  );
}
