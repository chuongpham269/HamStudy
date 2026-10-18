"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useToast } from "@/components/ui/Toast";
import type { ReviewWord } from "@/lib/admin-words";

const SOURCE_LABEL: Record<ReviewWord["source"], string> = { DICT: "Từ điển", API: "API", AI: "AI" };

export function WordReviewCard({ word }: { word: ReviewWord }) {
  const router = useRouter();
  const toast = useToast();
  const [meaning, setMeaning] = useState(word.meaningVi);
  const [busy, setBusy] = useState<"save" | "approve" | null>(null);
  const [error, setError] = useState<string | null>(null);
  const dirty = meaning.trim() !== word.meaningVi;
  const approved = word.verified && word.reportedCount === 0;

  async function submit(kind: "save" | "approve") {
    setBusy(kind);
    setError(null);
    try {
      const body = { ...(dirty || kind === "save" ? { meaningVi: meaning } : {}), ...(kind === "approve" ? { verified: true } : {}) };
      const res = await fetch(`/api/admin/words/${word.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error);
      toast.show(kind === "approve" ? `Đã duyệt “${word.headword}”` : "Đã lưu nghĩa");
      router.refresh();
    } catch (err) {
      setError((err as Error).message || "Lưu thất bại.");
    } finally {
      setBusy(null);
    }
  }

  return (
    <li className="rounded-xl bg-white p-4 ring-1 ring-gray-200">
      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <p className="text-lg font-semibold text-gray-900">{word.headword}</p>
        {word.ipa && <span className="text-sm text-gray-500">/{word.ipa.replace(/^\/|\/$/g, "")}/</span>}
        {word.pos && <span className="text-sm italic text-gray-500">{word.pos}</span>}
        <span className="ml-auto flex flex-wrap gap-1.5 text-xs">
          <span className="rounded-full bg-gray-100 px-2 py-0.5 text-gray-700">Nguồn: {SOURCE_LABEL[word.source]}</span>
          {word.reportedCount > 0 && (
            <span className="rounded-full bg-amber-50 px-2 py-0.5 font-medium text-amber-800">{word.reportedCount} báo sai</span>
          )}
          <span
            className={`rounded-full px-2 py-0.5 font-medium ${approved ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}
          >
            {approved ? "Đã duyệt" : "Chưa duyệt"}
          </span>
        </span>
      </div>
      {word.definitionEn && <p className="mt-1 text-sm text-gray-600">{word.definitionEn}</p>}
      {word.example && <p className="mt-0.5 text-sm italic text-gray-500">“{word.example}”</p>}

      <label htmlFor={`meaning-${word.id}`} className="mt-3 block text-sm font-medium text-gray-700">
        Nghĩa tiếng Việt
      </label>
      <textarea
        id={`meaning-${word.id}`}
        value={meaning}
        onChange={(e) => setMeaning(e.target.value)}
        rows={2}
        maxLength={500}
        className="mt-1 w-full rounded-lg border-0 bg-white px-3 py-2 text-sm text-gray-900 ring-1 ring-gray-300 focus:ring-2 focus:ring-blue-500"
      />
      {error && (
        <p role="alert" className="mt-1 text-sm text-red-600">
          {error}
        </p>
      )}
      <div className="mt-2 flex flex-wrap justify-end gap-2">
        <button
          type="button"
          onClick={() => submit("save")}
          disabled={!!busy || !dirty}
          className="rounded-lg px-3 py-1.5 text-sm font-medium text-gray-700 ring-1 ring-gray-300 hover:bg-gray-50 disabled:opacity-50"
        >
          {busy === "save" ? "Đang lưu..." : "Lưu nghĩa"}
        </button>
        <button
          type="button"
          onClick={() => submit("approve")}
          disabled={!!busy || (approved && !dirty)}
          className="rounded-lg bg-green-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-green-700 disabled:opacity-50"
        >
          {busy === "approve" ? "Đang duyệt..." : "Đã duyệt"}
        </button>
      </div>
    </li>
  );
}
