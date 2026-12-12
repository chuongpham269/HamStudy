"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const RATES = [0.75, 0.9, 1] as const;

const noop = () => () => {};

/** "Anna: Hi!" -> ["Anna", "Hi!"]; lines without a speaker keep the narrator. */
function splitSpeaker(line: string): [string, string] {
  const m = line.match(/^([A-Z][\w .'-]{0,24}):\s+(.+)$/);
  return m ? [m[1], m[2]] : ["", line];
}

/**
 * Plays a written dialogue with the browser's English voices: each speaker gets
 * their own voice when the device has several.
 */
export function TtsPlayer({ lines }: { lines: string[] }) {
  // Assume support while rendering on the server; checked once hydrated.
  const supported = useSyncExternalStore(noop, () => "speechSynthesis" in window, () => true);
  const [playing, setPlaying] = useState(false);
  const [rate, setRate] = useState<number>(0.9);
  const [current, setCurrent] = useState(-1);
  const stopRef = useRef(false);

  useEffect(() => {
    return () => window.speechSynthesis?.cancel();
  }, []);

  function stop() {
    stopRef.current = true;
    window.speechSynthesis.cancel();
    setPlaying(false);
    setCurrent(-1);
  }

  function play() {
    const synth = window.speechSynthesis;
    synth.cancel();
    stopRef.current = false;
    const voices = synth.getVoices().filter((v) => v.lang.toLowerCase().startsWith("en"));
    const speakers = [...new Set(lines.map((l) => splitSpeaker(l)[0]))];
    const voiceOf = (name: string) => (voices.length ? voices[speakers.indexOf(name) % voices.length] : undefined);

    setPlaying(true);
    const speakLine = (i: number) => {
      if (stopRef.current || i >= lines.length) {
        setPlaying(false);
        setCurrent(-1);
        return;
      }
      const [speaker, text] = splitSpeaker(lines[i]);
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "en-US";
      u.rate = rate;
      const voice = voiceOf(speaker);
      if (voice) u.voice = voice;
      u.onend = () => setTimeout(() => speakLine(i + 1), 350);
      u.onerror = () => speakLine(i + 1);
      setCurrent(i);
      synth.speak(u);
    };
    speakLine(0);
  }

  if (!supported) {
    return <p className="mt-4 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-800">Trình duyệt này không đọc được bài nghe. Hãy dùng Chrome, Edge hoặc Safari.</p>;
  }

  return (
    <div className="mt-4 flex flex-wrap items-center gap-3 rounded-xl bg-brand-50 px-4 py-4 ring-1 ring-brand-100">
      <span aria-hidden className="text-2xl">
        🎧
      </span>
      <button
        type="button"
        onClick={playing ? stop : play}
        className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-bold text-white hover:bg-brand-700"
      >
        {playing ? "■ Dừng" : "▶ Phát bài nghe"}
      </button>
      <div role="group" aria-label="Tốc độ đọc" className="flex overflow-hidden rounded-lg ring-1 ring-brand-200">
        {RATES.map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => setRate(r)}
            aria-pressed={rate === r}
            disabled={playing}
            className={`px-2.5 py-1.5 text-xs font-semibold ${rate === r ? "bg-brand-600 text-white" : "bg-white text-slate-700"}`}
          >
            {r}x
          </button>
        ))}
      </div>
      {playing && (
        <span className="text-xs font-medium text-brand-700">
          Câu {current + 1}/{lines.length}
        </span>
      )}
      <p className="w-full text-xs text-slate-500">Giọng đọc do trình duyệt tạo (có thể khác nhau giữa các máy).</p>
    </div>
  );
}
