// AI Speaking: topic queries and audio grading with Gemini. Audio is sent
// inline to Gemini and never stored.
import { isValidObjectId } from "mongoose";
import { connection } from "next/server";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import { SpeakingTopic } from "@/models";

export const MAX_AUDIO_BYTES = 2 * 1024 * 1024;
export const MAX_RECORD_SEC = 60;
export const DAILY_SUBMIT_LIMIT = 10;
export const AI_BUSY_MSG = "Hệ thống AI đang bận. Vui lòng thử lại sau ít phút.";

const AI_TIMEOUT_MS = 25_000;
const DEFAULT_MODEL = "gemini-3.8-flash";

/** Base audio types Gemini accepts from browser recorders. */
export const AUDIO_TYPES = ["audio/webm", "audio/ogg", "audio/mp4", "audio/mpeg", "audio/wav", "audio/aac", "audio/flac"];

export type SpeakingTopicItem = { id: string; title: string; prompt: string; level: string };

function toItem(t: { _id: unknown; title: string; prompt: string; level: string }): SpeakingTopicItem {
  return { id: String(t._id), title: t.title, prompt: t.prompt, level: t.level };
}

export async function listTopics(): Promise<SpeakingTopicItem[]> {
  await connection(); // request-time data: keep out of prerendering
  await connectDB();
  const rows = await SpeakingTopic.find().select("title prompt level").sort({ level: 1, title: 1 }).lean();
  return rows.map(toItem);
}

export async function getTopic(id: string): Promise<SpeakingTopicItem | null> {
  if (!isValidObjectId(id)) return null;
  await connection();
  await connectDB();
  const t = await SpeakingTopic.findById(id).select("title prompt level").lean();
  return t ? toItem(t) : null;
}

// ---------- grading ----------

const score = z.number().min(0).max(100).transform(Math.round);

export const speakingFeedbackSchema = z.object({
  pronunciation: score,
  fluency: score,
  grammar: score,
  overall: score,
  comments: z.array(z.string().trim().min(1).max(500)).min(1).max(10),
  correctedSentences: z.array(z.string().trim().min(1).max(500)).max(10),
});

export type SpeakingFeedback = z.infer<typeof speakingFeedbackSchema>;

/** Gemini failed, timed out or kept returning malformed JSON. */
export class AiBusyError extends Error {}

const scoreProp = { type: "INTEGER", minimum: 0, maximum: 100 };
const RESPONSE_SCHEMA = {
  type: "OBJECT",
  properties: {
    pronunciation: scoreProp,
    fluency: scoreProp,
    grammar: scoreProp,
    overall: scoreProp,
    comments: { type: "ARRAY", items: { type: "STRING" } },
    correctedSentences: { type: "ARRAY", items: { type: "STRING" } },
  },
  required: ["pronunciation", "fluency", "grammar", "overall", "comments", "correctedSentences"],
};

function buildPrompt(topic: SpeakingTopicItem): string {
  return [
    "You are an English speaking examiner. The attached audio is a learner's spoken answer.",
    `Learner level: ${topic.level}. Task: "${topic.prompt}"`,
    "Score pronunciation, fluency, grammar and overall from 0 to 100 (overall also reflects how well the answer addresses the task).",
    "If the audio is silent, unintelligible or not in English, give low scores and say so.",
    "comments: 2-5 short, specific comments written in Vietnamese.",
    "correctedSentences: up to 5 sentences the learner said that contained errors, rewritten correctly in English (empty array if none).",
    "Respond with JSON only: {pronunciation, fluency, grammar, overall, comments: string[], correctedSentences: string[]}.",
  ].join("\n");
}

type GeminiResponse = { candidates?: { content?: { parts?: { text?: string }[] } }[] };

/** One Gemini call; returns the raw text, or throws AiBusyError on HTTP/network failure. */
async function callGemini(body: string, signal: AbortSignal): Promise<string | undefined> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error("speaking: GEMINI_API_KEY is not set");
    throw new AiBusyError();
  }
  const model = process.env.GEMINI_SPEAKING_MODEL || DEFAULT_MODEL;
  let res: Response;
  try {
    res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
      body,
      signal,
    });
  } catch (err) {
    console.error("speaking: Gemini request failed", err instanceof Error ? err.name : err);
    throw new AiBusyError();
  }
  if (!res.ok) {
    console.error("speaking: Gemini HTTP", res.status, (await res.text().catch(() => "")).slice(0, 300));
    throw new AiBusyError();
  }
  const data = (await res.json().catch(() => null)) as GeminiResponse | null;
  return data?.candidates?.[0]?.content?.parts?.map((p) => p.text ?? "").join("") || undefined;
}

function parseFeedback(text: string | undefined): SpeakingFeedback | null {
  if (!text) return null;
  try {
    const json: unknown = JSON.parse(text.replace(/^```(?:json)?\s*|\s*```$/g, ""));
    const parsed = speakingFeedbackSchema.safeParse(json);
    return parsed.success ? parsed.data : null;
  } catch {
    return null;
  }
}

/**
 * Grade a recording. Retries once on malformed JSON; both attempts share a
 * 25-second deadline. Throws AiBusyError when no valid result is obtained.
 */
export async function gradeSpeaking(
  topic: SpeakingTopicItem,
  audio: Buffer,
  mimeType: string
): Promise<SpeakingFeedback> {
  const body = JSON.stringify({
    contents: [
      {
        role: "user",
        parts: [
          { text: buildPrompt(topic) },
          { inlineData: { mimeType, data: audio.toString("base64") } },
        ],
      },
    ],
    generationConfig: {
      temperature: 0.2,
      responseMimeType: "application/json",
      responseSchema: RESPONSE_SCHEMA,
      thinkingConfig: { thinkingBudget: 0 },
    },
  });
  const signal = AbortSignal.timeout(AI_TIMEOUT_MS);

  for (let attempt = 0; attempt < 2; attempt++) {
    const feedback = parseFeedback(await callGemini(body, signal));
    if (feedback) return feedback;
    console.warn(`speaking: malformed AI JSON (attempt ${attempt + 1})`);
  }
  throw new AiBusyError();
}
