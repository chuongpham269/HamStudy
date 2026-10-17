import type { Cue } from "@/lib/courses";
import type { CcMode } from "@/components/video/cues";

/** Subtitle lines drawn over the video; clicks pass through to the player. */
export function SubtitleOverlay({ cue, mode }: { cue: Cue | null; mode: CcMode }) {
  if (!cue || mode === "OFF") return null;
  const showEn = mode === "EN" || mode === "BOTH";
  const showVi = (mode === "VI" || mode === "BOTH") && !!cue.vi;
  if (!showEn && !showVi) return null;

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-12 flex justify-center px-3 sm:bottom-14">
      <div className="max-w-[92%] rounded-md bg-black/70 px-3 py-1.5 text-center leading-snug">
        {showEn && <p className="text-sm font-medium text-white sm:text-lg">{cue.en}</p>}
        {showVi && <p className="text-xs text-yellow-200 sm:text-base">{cue.vi}</p>}
      </div>
    </div>
  );
}
