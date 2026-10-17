"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { useToast } from "@/components/ui/Toast";

type ReviewCard = {
  id: string;
  headword: string;
  ipa?: string;
  pos?: string;
  meaningVi?: string;
  audioUrl?: string;
  example?: string;
};

type Grade = "AGAIN" | "GOOD";

type LoadState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "ready"; cards: ReviewCard[] };

function speak(card: ReviewCard) {
  if (card.audioUrl) {
    void new Audio(card.audioUrl).play().catch(() => {});
  } else if ("speechSynthesis" in window) {
    const u = new SpeechSynthesisUtterance(card.headword);
    u.lang = "en-US";
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  }
}

export function ReviewSession({ deckId }: { deckId: string }) {
  const toast = useToast();
  const [load, setLoad] = useState<LoadState>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [results, setResults] = useState({ good: 0, again: 0 });

  // Fetch a session of due cards.
  useEffect(() => {
    const controller = new AbortController();
    fetch(`/api/review?deckId=${encodeURIComponent(deckId)}`, { signal: controller.signal })
      .then(async (res) => {
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.error ?? "Không tải được thẻ ôn tập.");
        setIndex(0);
        setFlipped(false);
        setResults({ good: 0, again: 0 });
        setLoad({ status: "ready", cards: data.cards });
      })
      .catch((err: Error) => {
        if (!controller.signal.aborted) setLoad({ status: "error", message: err.message });
      });
    return () => controller.abort();
  }, [deckId, attempt]);

  const restart = () => {
    setLoad({ status: "loading" });
    setAttempt((a) => a + 1);
  };

  const cards = load.status === "ready" ? load.cards : [];
  const card = cards[index] as ReviewCard | undefined;
  const done = load.status === "ready" && index >= cards.length;

  const grade = useCallback(
    (g: Grade) => {
      if (!card || !flipped) return;
      setResults((r) => (g === "GOOD" ? { ...r, good: r.good + 1 } : { ...r, again: r.again + 1 }));
      setFlipped(false);
      setIndex((i) => i + 1);
      // Save in the background; the session keeps moving.
      fetch("/api/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cardId: card.id, grade: g }),
      })
        .then(async (res) => {
          if (!res.ok) {
            const data = await res.json().catch(() => ({}));
            toast.show(data.error ?? `Không lưu được kết quả cho "${card.headword}".`, "error");
          }
        })
        .catch(() => toast.show(`Không lưu được kết quả cho "${card.headword}".`, "error"));
    },
    [card, flipped, toast]
  );

  // Keyboard: Space flips, 1 = Học lại, 2 = Đã thuộc.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target;
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
      if (el instanceof Element && el.closest("input, textarea, select, [contenteditable]")) return;
      if (e.key === " " || e.code === "Space") {
        e.preventDefault();
        if (card) setFlipped((f) => !f);
      } else if (e.key === "1") {
        grade("AGAIN");
      } else if (e.key === "2") {
        grade("GOOD");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [card, grade]);

  if (load.status === "loading") {
    return (
      <div className="space-y-4" aria-busy="true">
        <div className="h-2 animate-pulse rounded-full bg-gray-200" />
        <div className="mx-auto h-72 max-w-xl animate-pulse rounded-2xl bg-gray-200" />
      </div>
    );
  }

  if (load.status === "error") {
    return (
      <div role="alert" className="rounded-2xl bg-white p-8 text-center ring-1 ring-gray-200">
        <p className="text-red-600">{load.message}</p>
        <button type="button" onClick={restart} className="mt-3 text-sm font-medium text-blue-600 hover:underline">
          Thử lại
        </button>
      </div>
    );
  }

  if (!cards.length) {
    return (
      <div className="rounded-2xl bg-white p-10 text-center ring-1 ring-gray-200">
        <p className="text-4xl" aria-hidden>
          🎉
        </p>
        <p className="mt-3 font-medium text-gray-900">Không có thẻ nào cần ôn lúc này</p>
        <p className="mt-1 text-sm text-gray-500">Quay lại sau nhé!</p>
        <Link href={`/flashcards/${deckId}`} className="mt-5 inline-block text-sm font-medium text-blue-600 hover:underline">
          ← Về deck
        </Link>
      </div>
    );
  }

  if (done) {
    return (
      <div className="mx-auto max-w-md rounded-2xl bg-white p-8 text-center ring-1 ring-gray-200">
        <h2 className="text-xl font-semibold text-gray-900">Hoàn thành phiên ôn tập!</h2>
        <div className="mt-6 grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-green-50 p-4">
            <p className="text-3xl font-bold text-green-700">{results.good}</p>
            <p className="mt-1 text-sm text-green-800">từ đã thuộc</p>
          </div>
          <div className="rounded-xl bg-orange-50 p-4">
            <p className="text-3xl font-bold text-orange-700">{results.again}</p>
            <p className="mt-1 text-sm text-orange-800">từ cần ôn lại</p>
          </div>
        </div>
        <div className="mt-6 flex justify-center gap-3">
          <button
            type="button"
            onClick={restart}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            Ôn tiếp
          </button>
          <Link
            href={`/flashcards/${deckId}`}
            className="rounded-lg px-4 py-2 text-sm font-medium text-gray-700 ring-1 ring-gray-300 hover:bg-gray-50"
          >
            Về deck
          </Link>
        </div>
      </div>
    );
  }

  const current = card!;
  const progress = (index / cards.length) * 100;

  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-sm text-gray-600">
        <span>
          {index + 1} / {cards.length}
        </span>
        <span>
          <span className="text-green-700">{results.good} đã thuộc</span> ·{" "}
          <span className="text-orange-700">{results.again} học lại</span>
        </span>
      </div>
      <div
        className="mb-6 h-2 overflow-hidden rounded-full bg-gray-200"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={cards.length}
        aria-valuenow={index}
      >
        <div className="h-full rounded-full bg-blue-600 transition-all" style={{ width: `${progress}%` }} />
      </div>

      {/* 3D flip card */}
      <div className="mx-auto max-w-xl" style={{ perspective: "1200px" }}>
        <div
          role="button"
          tabIndex={0}
          aria-label={flipped ? "Mặt sau thẻ, bấm để lật lại" : "Mặt trước thẻ, bấm để lật"}
          onClick={() => setFlipped((f) => !f)}
          onKeyDown={(e) => e.key === "Enter" && setFlipped((f) => !f)}
          className="relative h-72 cursor-pointer outline-none transition-transform duration-500 focus-visible:ring-2 focus-visible:ring-blue-500 sm:h-80"
          style={{ transformStyle: "preserve-3d", transform: flipped ? "rotateY(180deg)" : "none" }}
        >
          {/* Front */}
          <div
            className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200"
            style={{ backfaceVisibility: "hidden" }}
            aria-hidden={flipped}
          >
            <p className="text-center text-3xl font-bold text-gray-900 sm:text-4xl">{current.headword}</p>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                speak(current);
              }}
              aria-label="Nghe phát âm"
              className="mt-5 rounded-full bg-blue-50 p-3 text-blue-600 hover:bg-blue-100"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M11 5L6 9H2v6h4l5 4V5z" fill="currentColor" />
                <path d="M15.5 8.5a5 5 0 010 7M19 5a10 10 0 010 14" strokeLinecap="round" />
              </svg>
            </button>
            <p className="absolute bottom-4 text-xs text-gray-400">Bấm thẻ hoặc phím Space để lật</p>
          </div>

          {/* Back */}
          <div
            className="absolute inset-0 flex flex-col items-center justify-center gap-2 overflow-y-auto rounded-2xl bg-blue-50 p-6 text-center shadow-sm ring-1 ring-blue-200"
            style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
            aria-hidden={!flipped}
          >
            <p className="text-2xl font-semibold text-gray-900">
              {current.meaningVi ?? <span className="text-base font-normal text-gray-400">Chưa có nghĩa</span>}
            </p>
            <p className="flex flex-wrap items-center justify-center gap-2 text-sm text-gray-600">
              {current.ipa && <span className="font-mono">{current.ipa}</span>}
              {current.pos && <span className="rounded bg-white px-1.5 py-0.5 text-xs">{current.pos}</span>}
            </p>
            {current.example && <p className="mt-2 max-w-md text-sm italic text-gray-600">“{current.example}”</p>}
          </div>
        </div>
      </div>

      <div className="mx-auto mt-6 grid max-w-xl grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => grade("AGAIN")}
          disabled={!flipped}
          className="rounded-xl bg-orange-500 px-4 py-3 font-medium text-white hover:bg-orange-600 disabled:opacity-40"
        >
          Học lại <span className="ml-1 text-xs opacity-80">(1)</span>
        </button>
        <button
          type="button"
          onClick={() => grade("GOOD")}
          disabled={!flipped}
          className="rounded-xl bg-green-600 px-4 py-3 font-medium text-white hover:bg-green-700 disabled:opacity-40"
        >
          Đã thuộc <span className="ml-1 text-xs opacity-80">(2)</span>
        </button>
      </div>
      {!flipped && <p className="mt-2 text-center text-xs text-gray-500">Lật thẻ để chấm điểm</p>}
    </div>
  );
}
