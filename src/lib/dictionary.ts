// Word lookup: local dictionary first, then dictionaryapi.dev for English data
// and Gemini for a Vietnamese meaning. External failures degrade to partial
// results instead of throwing.
import { connectDB } from "@/lib/db";
import { lemmatize, normalizeWord } from "@/lib/lemma";
import { Word } from "@/models";

export type WordEntry = {
  headword: string;
  lemma: string;
  ipa?: string;
  pos?: string;
  meaningVi?: string;
  definitionEn?: string;
  example?: string;
  audioUrl?: string;
  source?: "DICT" | "API" | "AI";
  verified: boolean;
};

const FIELDS = "headword lemma ipa pos meaningVi definitionEn example audioUrl source verified";
const EXTERNAL_TIMEOUT_MS = 8000;
const GEMINI_MODEL = "gemini-2.5-flash";

type ApiData = Pick<WordEntry, "ipa" | "pos" | "definitionEn" | "example" | "audioUrl">;

function clean(value: unknown, max = 500): string | undefined {
  if (typeof value !== "string") return undefined;
  const v = value.trim();
  return v ? v.slice(0, max) : undefined;
}

// ---------- dictionaryapi.dev ----------

type FreeDictEntry = {
  phonetic?: string;
  phonetics?: { text?: string; audio?: string }[];
  meanings?: {
    partOfSpeech?: string;
    definitions?: { definition?: string; example?: string }[];
  }[];
};

type FreeDictResult = { status: "ok"; data: ApiData } | { status: "notfound" } | { status: "error" };

/** Fetch English data; prefers senses matching `preferPos` when known. */
async function fetchFreeDictionary(word: string, preferPos?: string): Promise<FreeDictResult> {
  try {
    const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`, {
      signal: AbortSignal.timeout(EXTERNAL_TIMEOUT_MS),
    });
    if (res.status === 404) return { status: "notfound" };
    if (!res.ok) return { status: "error" };
    const entries = (await res.json()) as FreeDictEntry[];
    if (!Array.isArray(entries) || !entries.length) return { status: "notfound" };

    const phonetics = entries.flatMap((e) => e.phonetics ?? []);
    const audios = phonetics.map((p) => p.audio).filter((a): a is string => !!a);
    const allMeanings = entries.flatMap((e) => e.meanings ?? []);
    const matching = preferPos
      ? allMeanings.filter((m) => m.partOfSpeech?.toLowerCase() === preferPos.toLowerCase())
      : [];
    const meanings = matching.length ? matching : allMeanings;
    const definitions = meanings.flatMap((m) => m.definitions ?? []);

    return {
      status: "ok",
      data: {
        ipa: clean(entries.find((e) => e.phonetic)?.phonetic ?? phonetics.find((p) => p.text)?.text, 80),
        pos: clean(meanings[0]?.partOfSpeech, 40),
        definitionEn: clean(definitions[0]?.definition),
        example: clean(definitions.find((d) => d.example)?.example),
        audioUrl: clean(audios.find((a) => a.includes("-us")) ?? audios[0], 300),
      },
    };
  } catch {
    return { status: "error" };
  }
}

async function fetchEnglishData(lemma: string, word: string, preferPos?: string): Promise<ApiData | null> {
  const first = await fetchFreeDictionary(lemma, preferPos);
  if (first.status === "ok") return first.data;
  // Retry the inflected form only on a real "not found" (not after a timeout).
  if (first.status === "notfound" && lemma !== word) {
    const second = await fetchFreeDictionary(word, preferPos);
    if (second.status === "ok") return second.data;
  }
  return null;
}

// ---------- Gemini ----------

async function fetchMeaningVi(word: string, pos?: string, context?: string): Promise<string | undefined> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return undefined;

  const prompt = [
    `Give the concise Vietnamese meaning (a few words) of the English word "${word}"`,
    pos ? ` (part of speech: ${pos})` : "",
    context ? ` as used in this sentence: "${context}"` : "",
    `. Respond with JSON only: {"meaningVi": "..."}.`,
  ].join("");

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.2,
            responseMimeType: "application/json",
            responseSchema: {
              type: "OBJECT",
              properties: { meaningVi: { type: "STRING" } },
              required: ["meaningVi"],
            },
            thinkingConfig: { thinkingBudget: 0 },
          },
        }),
        signal: AbortSignal.timeout(EXTERNAL_TIMEOUT_MS),
      }
    );
    if (!res.ok) return undefined;
    const data = (await res.json()) as {
      candidates?: { content?: { parts?: { text?: string }[] } }[];
    };
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) return undefined;
    const parsed: unknown = JSON.parse(text);
    return clean((parsed as { meaningVi?: unknown })?.meaningVi, 200);
  } catch {
    return undefined;
  }
}

// ---------- lookup ----------

function toEntry(doc: Record<string, unknown>): WordEntry {
  return {
    headword: String(doc.headword),
    lemma: String(doc.lemma),
    ipa: clean(doc.ipa),
    pos: clean(doc.pos),
    meaningVi: clean(doc.meaningVi),
    definitionEn: clean(doc.definitionEn),
    example: clean(doc.example),
    audioUrl: clean(doc.audioUrl),
    source: doc.source as WordEntry["source"],
    verified: !!doc.verified,
  };
}

/**
 * Look up a clicked word. Returns null only when `raw` is not a word; missing
 * fields stay undefined when external services fail.
 */
export async function lookupWord(raw: string, context?: string): Promise<WordEntry | null> {
  const word = normalizeWord(raw);
  if (!word) return null;
  const lemma = lemmatize(word);
  const ctx = context?.replace(/\s+/g, " ").trim().slice(0, 300) || undefined;

  await connectDB();
  const existing =
    (await Word.findOne({ headword: word }).select(FIELDS).lean()) ??
    (await Word.findOne({ headword: lemma }).select(FIELDS).lean()) ??
    (await Word.findOne({ lemma }).select(FIELDS).lean());

  const entry: WordEntry = existing
    ? toEntry(existing as unknown as Record<string, unknown>)
    : { headword: lemma, lemma, verified: false };
  if (entry.meaningVi && entry.definitionEn) return entry;

  // Fill gaps from external sources in parallel (each capped at 8s); the base
  // form gives better dictionary results.
  const [api, meaningVi] = await Promise.all([
    entry.definitionEn ? null : fetchEnglishData(lemma, word, entry.pos),
    entry.meaningVi ? undefined : fetchMeaningVi(entry.headword, entry.pos, ctx),
  ]);

  // Only fill fields that are missing; never overwrite curated data.
  const patch: Partial<WordEntry> = {};
  for (const key of ["ipa", "pos", "definitionEn", "example", "audioUrl"] as const) {
    if (!entry[key] && api?.[key]) patch[key] = api[key];
  }
  if (meaningVi) patch.meaningVi = meaningVi;
  if (!Object.keys(patch).length) return entry;

  Object.assign(entry, patch);
  try {
    if (existing) {
      await Word.updateOne({ headword: entry.headword }, { $set: patch });
    } else {
      entry.source = meaningVi ? "AI" : "API";
      entry.verified = false;
      await Word.updateOne(
        { headword: entry.headword },
        { $setOnInsert: { lemma, source: entry.source, verified: false }, $set: patch },
        { upsert: true }
      );
    }
  } catch (err) {
    // A concurrent lookup may have inserted the same headword; the data is still returned.
    if ((err as { code?: number }).code !== 11000) console.error("save word failed", err);
  }
  return entry;
}

/** Count a "wrong meaning" report. */
export async function reportWord(headword: string): Promise<boolean> {
  const word = normalizeWord(headword);
  if (!word) return false;
  await connectDB();
  const res = await Word.updateOne({ headword: word }, { $inc: { reportedCount: 1 } });
  return res.matchedCount > 0;
}
