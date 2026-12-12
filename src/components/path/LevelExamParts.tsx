"use client";

import { useRouter } from "next/navigation";
import { SpeakingRecorder } from "@/components/speaking/SpeakingRecorder";
import { WritingEditor } from "@/components/writing/WritingEditor";

/** Writing / speaking part of a level exam: refresh the page after grading so the status updates. */
export function LevelWriting(props: { promptId: string; minWords: number; maxWords: number }) {
  const router = useRouter();
  return <WritingEditor {...props} onGraded={() => router.refresh()} />;
}

export function LevelSpeaking({ topicId }: { topicId: string }) {
  const router = useRouter();
  return <SpeakingRecorder topicId={topicId} onGraded={() => router.refresh()} />;
}
