import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { getCurrentUser } from "@/lib/auth";
import { listTopics } from "@/lib/speaking";

export const metadata: Metadata = { title: "Luyện nói" };

async function TopicList() {
  if (!(await getCurrentUser())) redirect("/login?next=/speaking");
  const topics = await listTopics();

  if (topics.length === 0) {
    return (
      <p className="rounded-xl bg-white p-8 text-center text-gray-500 ring-1 ring-gray-200">
        Chưa có chủ đề luyện nói nào.
      </p>
    );
  }
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {topics.map((t) => (
        <li key={t.id}>
          <Link
            href={`/speaking/${t.id}`}
            className="block h-full rounded-2xl bg-white p-5 ring-1 ring-gray-200 transition hover:shadow-md hover:ring-blue-300"
          >
            <span className="rounded-full bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700">{t.level}</span>
            <h2 className="mt-2 font-semibold text-gray-900">{t.title}</h2>
            <p className="mt-1 line-clamp-2 text-sm text-gray-500">{t.prompt}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function SpeakingPage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8 sm:py-10">
      <h1 className="text-2xl font-semibold text-gray-900 sm:text-3xl">Luyện nói AI</h1>
      <p className="mb-6 mt-1 text-sm text-gray-600">
        Chọn một chủ đề, ghi âm câu trả lời (tối đa 60 giây) và nhận nhận xét từ AI.
      </p>
      <Suspense
        fallback={
          <div className="grid gap-4 sm:grid-cols-2">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="h-28 animate-pulse rounded-2xl bg-gray-200" />
            ))}
          </div>
        }
      >
        <TopicList />
      </Suspense>
    </main>
  );
}
