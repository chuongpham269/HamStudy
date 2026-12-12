import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { SkillLink } from "@/components/catalog/SkillLevelMemory";
import { getCurrentUser } from "@/lib/auth";
import { skillProgressByLevel } from "@/lib/catalog";
import { slugForSkill, type LessonSkill } from "@/lib/taxonomy";

export const metadata: Metadata = { title: "Kỹ năng" };

const SKILLS: { skill: LessonSkill; title: string; icon: string; blurb: string }[] = [
  { skill: "LISTENING", title: "Nghe", icon: "🎧", blurb: "Video hội thoại có phụ đề và bài luyện nghe." },
  { skill: "SPEAKING", title: "Nói", icon: "🎙️", blurb: "Ghi âm theo chủ đề, AI chấm phát âm và độ trôi chảy." },
  { skill: "READING", title: "Đọc", icon: "📖", blurb: "Bài đọc theo cấp độ và đề đọc hiểu." },
  { skill: "WRITING", title: "Viết", icon: "✍️", blurb: "Viết email, mô tả, bài luận; AI chấm theo tiêu chí." },
];
const FOUNDATION = { skill: "GRAMMAR" as LessonSkill, title: "Ngữ pháp", icon: "🧩", blurb: "Nền tảng cho cả 4 kỹ năng: bài lý thuyết và quiz." };

async function SkillCard({ skill, title, icon, blurb }: (typeof SKILLS)[number]) {
  const user = await getCurrentUser();
  if (!user) redirect("/login?next=/skills");
  const { ALL } = await skillProgressByLevel(user.id, skill);
  const pct = ALL.total ? Math.round((ALL.done / ALL.total) * 100) : 0;

  return (
    <SkillLink
      skill={skill}
      slug={slugForSkill(skill)}
      className="block h-full rounded-2xl bg-white p-5 ring-1 ring-slate-200 transition hover:shadow-lift hover:ring-brand-300"
    >
      <span className="text-3xl" aria-hidden>
        {icon}
      </span>
      <h2 className="mt-2 text-lg font-semibold text-slate-800">{title}</h2>
      <p className="mt-1 text-sm text-slate-500">{blurb}</p>
      <div className="mt-3">
        <div className="flex justify-between text-xs text-slate-500">
          <span>Tiến độ</span>
          <span>
            {ALL.done}/{ALL.total}
          </span>
        </div>
        <div
          className="mt-1 h-1.5 overflow-hidden rounded-full bg-slate-200"
          role="progressbar"
          aria-label={`Tiến độ ${title}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={pct}
        >
          <div className="h-full rounded-full bg-brand-600" style={{ width: `${pct}%` }} />
        </div>
      </div>
    </SkillLink>
  );
}

const cardSkeleton = <div className="h-48 animate-pulse rounded-2xl bg-slate-200" aria-busy="true" />;

export default function SkillsPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:py-10">
      <h1 className="text-2xl font-semibold text-slate-800 sm:text-3xl">Kỹ năng</h1>
      <p className="mt-1 text-sm text-slate-600">Chọn kỹ năng, sau đó chọn cấp độ để bắt đầu học.</p>

      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SKILLS.map((s) => (
          <li key={s.skill}>
            <Suspense fallback={cardSkeleton}>
              <SkillCard {...s} />
            </Suspense>
          </li>
        ))}
      </ul>

      <h2 className="mt-10 mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">Nền tảng</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Suspense fallback={cardSkeleton}>
          <SkillCard {...FOUNDATION} />
        </Suspense>
      </div>
    </main>
  );
}
