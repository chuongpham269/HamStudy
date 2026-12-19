// Seed the learning path: 6 units per level (A1→C2) and the placement bank.
// Units reuse VOA listening/reading and grammar lessons where the content
// files say so. Upserts by {level, order}; learner progress is kept.
// Run: npm run seed:path
import "dotenv/config";
import mongoose, { type Types } from "mongoose";
import { connectDB } from "../src/lib/db";
import { PLACEMENT_SETTING_KEY, UNIT_SECTIONS, type BankQuestion, type PathLevel } from "../src/lib/path";
import { Setting, SpeakingTopic, Unit, WritingPrompt } from "../src/models";
import { GRAMMAR } from "./content/grammar";
import { LISTENING } from "./content/listening";
import { A1 } from "./content/path/a1";
import { A2 } from "./content/path/a2";
import { B1 } from "./content/path/b1";
import { B2 } from "./content/path/b2";
import { C1 } from "./content/path/c1";
import { C2 } from "./content/path/c2";
import { EXTRA_A1_B1 } from "./content/path/extra-a1-b1";
import { EXTRA_B2_C2 } from "./content/path/extra-b2-c2";
import { PLACEMENT } from "./content/path/placement";
import type { PathUnitContent } from "./content/path/types";
import { READING } from "./content/reading";
import { SPEAKING, WRITING } from "./content/tasks";
import type { Question } from "./content/types";
import { credit, readJson, readingParagraphs, type ListeningJson, type ReadingJson } from "./seed-content";

const LEVELS: [PathLevel, PathUnitContent[]][] = [
  ["A1", A1],
  ["A2", A2],
  ["B1", B1],
  ["B2", B2],
  ["C1", C1],
  ["C2", C2],
];

const EXTRA = { ...EXTRA_A1_B1, ...EXTRA_B2_C2 };

const upsertOpts = { upsert: true, returnDocument: "after", runValidators: true, setDefaultsOnInsert: true } as const;

const tag = (section: string, qs: Question[]): BankQuestion[] =>
  qs.map(({ content, options, correctIndex, explanation }) => ({ section, content, options, correctIndex, explanation }));

function must<T>(value: T | undefined, what: string): T {
  if (value === undefined) throw new Error(`Không tìm thấy ${what}`);
  return value;
}

async function taskIds() {
  const writing: Record<string, Types.ObjectId> = {};
  const speaking: Record<string, Types.ObjectId> = {};
  for (const { title, ...rest } of WRITING) writing[title] = (await WritingPrompt.findOneAndUpdate({ title }, { $set: rest }, upsertOpts))._id;
  for (const { title, ...rest } of SPEAKING) speaking[title] = (await SpeakingTopic.findOneAndUpdate({ title }, { $set: rest }, upsertOpts))._id;
  return { writing, speaking };
}

function buildUnit(level: PathLevel, u: PathUnitContent, ids: Awaited<ReturnType<typeof taskIds>>) {
  const questions: BankQuestion[] = [];

  let grammar: string;
  if ("reuse" in u.grammar) {
    const title = u.grammar.reuse;
    const g = must(GRAMMAR.find((x) => x.title === title), `bài ngữ pháp "${title}"`);
    grammar = `${g.content}\n\nĐọc thêm: [${g.source.title}](${g.source.url}) — VOA Learning English (Everyday Grammar, public domain).`;
    questions.push(...tag("grammar", g.questions));
  } else {
    grammar = u.grammar.md;
    questions.push(...tag("grammar", u.grammar.questions));
  }

  questions.push(...tag("vocab", u.vocabQuestions));

  let listening: { title: string; audioUrl: string; transcript: string[]; credit: string };
  if ("voa" in u.listening) {
    const slug = u.listening.voa;
    const item = must(LISTENING.find((x) => x.slug === slug), `bài nghe "${slug}"`);
    const json = readJson<ListeningJson>("listening", slug);
    listening = {
      title: `Let's Learn English: ${json.title}`,
      audioUrl: `/audio/listening/${slug}.mp3`,
      transcript: json.lines.filter((l) => !/kbps \| MP3/.test(l)),
      credit: credit("Let's Learn English", json.page),
    };
    questions.push(...tag("listening", item.questions));
  } else {
    listening = { title: u.listening.title, audioUrl: "", transcript: u.listening.lines, credit: "" };
    questions.push(...tag("listening", u.listening.questions));
  }

  let reading: { title: string; paragraphs: string[]; credit: string };
  if ("voa" in u.reading) {
    const slug = u.reading.voa;
    const item = must(READING.find((x) => x.slug === slug), `bài đọc "${slug}"`);
    const json = readJson<ReadingJson>("reading", slug);
    reading = { title: json.title, paragraphs: readingParagraphs(json, item.drop, item.dropFrom), credit: credit(json.title, json.page) };
    questions.push(...tag("reading", item.questions));
  } else {
    reading = { title: u.reading.title, paragraphs: u.reading.paragraphs, credit: "" };
    questions.push(...tag("reading", u.reading.questions));
  }

  // Appended last: the short checks keep using each section's first questions.
  const extra = must(EXTRA[`${level}-${u.order}`], `câu hỏi bổ sung ${level}-${u.order}`);
  for (const section of UNIT_SECTIONS) {
    for (const [content, right, wrong1, wrong2, wrong3, explanation] of extra[section]) {
      questions.push({ section, content, options: [right, wrong1, wrong2, wrong3], correctIndex: 0, explanation });
    }
  }

  return {
    level,
    order: u.order,
    title: u.title,
    description: u.description,
    published: true,
    grammar,
    vocab: u.vocab.map(([term, meaningVi, example]) => ({ term, meaningVi, ...(example ? { example } : {}) })),
    listening,
    reading,
    questions,
    writingPromptId: u.writing ? must(ids.writing[u.writing], `đề viết "${u.writing}"`) : undefined,
    speakingTopicId: u.speaking ? must(ids.speaking[u.speaking], `chủ đề nói "${u.speaking}"`) : undefined,
  };
}

export async function seedPath() {
  const ids = await taskIds();
  let count = 0;
  for (const [level, units] of LEVELS) {
    for (const u of units) {
      const doc = buildUnit(level, u, ids);
      const unset: Record<string, 1> = {};
      if (!doc.writingPromptId) unset.writingPromptId = 1;
      if (!doc.speakingTopicId) unset.speakingTopicId = 1;
      const { writingPromptId, speakingTopicId, ...rest } = doc;
      const set = { ...rest, ...(writingPromptId ? { writingPromptId } : {}), ...(speakingTopicId ? { speakingTopicId } : {}) };
      await Unit.findOneAndUpdate(
        { level, order: u.order },
        Object.keys(unset).length ? { $set: set, $unset: unset } : { $set: set },
        upsertOpts
      );
      count++;
    }
  }
  await Setting.updateOne({ key: PLACEMENT_SETTING_KEY }, { $set: { value: PLACEMENT } }, { upsert: true });
  return { units: count, placement: PLACEMENT.length };
}

async function main() {
  if (process.env.NODE_ENV === "production" && !process.argv.includes("--force")) {
    console.error("Từ chối seed khi NODE_ENV=production. Dùng --force nếu chắc chắn.");
    process.exitCode = 1;
    return;
  }
  await connectDB();
  const { units, placement } = await seedPath();
  console.log(`Xong. Lộ trình: ${units} unit; bài kiểm tra đầu vào: ${placement} câu.`);
}

if (require.main === module) {
  main()
    .catch((err) => {
      console.error("Seed lộ trình thất bại:", err instanceof Error ? err.message : err);
      process.exitCode = 1;
    })
    .finally(() => mongoose.disconnect());
}
