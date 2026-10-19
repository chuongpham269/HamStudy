// Read models for the learner catalog: Giải trí (films/stories by level) and
// Kỹ năng (lessons, exams, writing prompts, speaking topics by skill + level),
// plus per-learner progress. Lesson cues are never loaded: counts/durations
// are computed in the database.
import { isValidObjectId, Types, type PipelineStage } from "mongoose";
import { connection } from "next/server";
import { parseYouTubeId } from "@/lib/courses";
import { connectDB } from "@/lib/db";
import { vnDate, type ActivityKind } from "@/lib/goals";
import { addDailyStat } from "@/lib/stats";
import { LEVELS, type Level, type LessonSkill } from "@/lib/taxonomy";
import { Exam, Lesson, LessonProgress, Result, SpeakingTopic, WritingPrompt } from "@/models";

export type CatalogLesson = {
  id: string;
  title: string;
  lessonType: string;
  level: string | null;
  thumbnailUrl: string | null;
  cueCount: number;
  durationMin: number;
  done: boolean;
};

type LessonRow = {
  _id: Types.ObjectId;
  title: string;
  lessonType: string;
  level?: string;
  media?: { url?: string; kind?: string };
  courseThumb?: string;
  cueCount: number;
  lastEndMs: number | null;
};

async function viewedLessonIds(userId: string, lessonIds: Types.ObjectId[]): Promise<Set<string>> {
  if (!lessonIds.length) return new Set();
  const rows = await LessonProgress.find({ userId, lessonId: { $in: lessonIds } }).select("lessonId").lean();
  return new Set(rows.map((r) => String(r.lessonId)));
}

async function queryLessons(userId: string, match: Record<string, unknown>, limit?: number): Promise<CatalogLesson[]> {
  await connection(); // request-time data: keep out of prerendering
  await connectDB();
  const pipeline: PipelineStage[] = [
    { $match: match },
    { $sort: { level: 1, order: 1, createdAt: 1 } },
    ...(limit ? [{ $limit: limit }] : []),
    { $lookup: { from: "courses", localField: "courseId", foreignField: "_id", as: "course", pipeline: [{ $project: { thumbnailUrl: 1 } }] } },
    {
      $project: {
        title: 1,
        lessonType: 1,
        level: 1,
        media: 1,
        courseThumb: { $first: "$course.thumbnailUrl" },
        cueCount: { $size: { $ifNull: ["$cues", []] } },
        lastEndMs: { $last: "$cues.endMs" },
      },
    },
  ];
  const rows = await Lesson.aggregate<LessonRow>(pipeline);
  const viewed = await viewedLessonIds(userId, rows.map((r) => r._id));
  return rows.map((r) => {
    const yt = r.media?.kind === "YOUTUBE" && r.media.url ? parseYouTubeId(r.media.url) : null;
    return {
      id: String(r._id),
      title: r.title,
      lessonType: r.lessonType,
      level: r.level ?? null,
      thumbnailUrl: yt ? `https://i.ytimg.com/vi/${yt}/mqdefault.jpg` : (r.courseThumb ?? null),
      cueCount: r.cueCount,
      durationMin: r.lastEndMs ? Math.max(1, Math.round(r.lastEndMs / 60_000)) : 0,
      done: viewed.has(String(r._id)),
    };
  });
}

// ---------- Giải trí ----------

export type EntertainmentKind = "movies" | "stories";
export const ENTERTAINMENT_TYPE: Record<EntertainmentKind, "VIDEO" | "STORY"> = { movies: "VIDEO", stories: "STORY" };

export function listEntertainment(userId: string, kind: EntertainmentKind, level?: Level, limit?: number) {
  return queryLessons(
    userId,
    { section: "ENTERTAINMENT", lessonType: ENTERTAINMENT_TYPE[kind], ...(level ? { level } : {}) },
    limit
  );
}

// ---------- Kỹ năng ----------

export type SkillItem = {
  id: string;
  title: string;
  level: string | null;
  href: string;
  /** Short description: question count, word range, prompt excerpt... */
  meta: string;
  kind: "LESSON" | "EXAM" | "WRITING" | "SPEAKING";
  done: boolean;
};

/** Lessons under Kỹ năng for a skill (speaking/writing tasks live elsewhere). */
export function listSkillLessons(userId: string, skill: LessonSkill, level?: Level) {
  return queryLessons(userId, { section: "SKILLS", skill, ...(level ? { level } : {}) });
}

async function doneRefIds(userId: string, kind: "EXAM" | "WRITING" | "SPEAKING", refIds: Types.ObjectId[]) {
  if (!refIds.length) return new Set<string>();
  const ids = await Result.distinct("refId", { userId, kind, refId: { $in: refIds } });
  return new Set(ids.map(String));
}

/** Multiple-choice practice exams for a skill; exams without a level appear at every level. */
export async function listSkillExams(userId: string, skill: "LISTENING" | "READING" | "GRAMMAR", level?: Level): Promise<SkillItem[]> {
  await connection();
  await connectDB();
  const exams = await Exam.aggregate<{ _id: Types.ObjectId; title: string; level?: string; durationMin: number; questionCount: number }>([
    { $match: { skill, ...(level ? { $or: [{ level }, { level: { $exists: false } }] } : {}) } },
    { $sort: { level: 1, createdAt: 1 } },
    { $project: { title: 1, level: 1, durationMin: 1, questionCount: { $size: { $ifNull: ["$questions", []] } } } },
  ]);
  const done = await doneRefIds(userId, "EXAM", exams.map((e) => e._id));
  return exams.map((e) => ({
    id: String(e._id),
    title: e.title,
    level: e.level ?? null,
    href: `/exams/${e._id}`,
    meta: `${e.questionCount} câu · ${e.durationMin} phút`,
    kind: "EXAM",
    done: done.has(String(e._id)),
  }));
}

export async function listWritingPrompts(userId: string, level?: Level): Promise<SkillItem[]> {
  await connection();
  await connectDB();
  const rows = await WritingPrompt.find(level ? { level } : {})
    .select("title level kind minWords maxWords")
    .sort({ level: 1, title: 1 })
    .lean();
  const done = await doneRefIds(userId, "WRITING", rows.map((r) => r._id));
  const KIND: Record<string, string> = { EMAIL: "Email", ESSAY: "Bài luận", DESCRIPTION: "Mô tả" };
  return rows.map((r) => ({
    id: String(r._id),
    title: r.title,
    level: r.level,
    href: `/skills/writing/${r._id}`,
    meta: `${KIND[r.kind] ?? r.kind} · ${r.minWords}–${r.maxWords} từ`,
    kind: "WRITING",
    done: done.has(String(r._id)),
  }));
}

export async function listSpeakingTopics(userId: string, level?: Level): Promise<SkillItem[]> {
  await connection();
  await connectDB();
  const rows = await SpeakingTopic.find(level ? { level } : {}).select("title level prompt").sort({ level: 1, title: 1 }).lean();
  const done = await doneRefIds(userId, "SPEAKING", rows.map((r) => r._id));
  return rows.map((r) => ({
    id: String(r._id),
    title: r.title,
    level: r.level,
    href: `/speaking/${r._id}`,
    meta: r.prompt.length > 90 ? `${r.prompt.slice(0, 90)}…` : r.prompt,
    kind: "SPEAKING",
    done: done.has(String(r._id)),
  }));
}

/** Everything listed under one skill at one level (or all levels). */
export async function listSkillItems(userId: string, skill: LessonSkill, level?: Level): Promise<SkillItem[]> {
  const lessonsAsItems = async () =>
    (await listSkillLessons(userId, skill, level)).map(
      (l): SkillItem => ({
        id: l.id,
        title: l.title,
        level: l.level,
        href: `/lessons/${l.id}`,
        meta: l.lessonType === "VIDEO" ? `Video${l.durationMin ? ` · ${l.durationMin} phút` : ""}` : l.lessonType === "GRAMMAR" ? "Bài ngữ pháp" : "Bài đọc",
        kind: "LESSON",
        done: l.done,
      })
    );
  switch (skill) {
    case "WRITING":
      return listWritingPrompts(userId, level);
    case "SPEAKING":
      return listSpeakingTopics(userId, level);
    default: {
      const [lessons, exams] = await Promise.all([lessonsAsItems(), listSkillExams(userId, skill, level)]);
      return [...lessons, ...exams];
    }
  }
}

export type SkillProgress = { done: number; total: number };

/** Done/total per level for one skill (for the level chips and skill cards). */
export async function skillProgressByLevel(userId: string, skill: LessonSkill): Promise<Record<Level | "ALL", SkillProgress>> {
  const items = await listSkillItems(userId, skill);
  const out = { ALL: { done: 0, total: 0 } } as Record<Level | "ALL", SkillProgress>;
  for (const l of LEVELS) out[l] = { done: 0, total: 0 };
  for (const item of items) {
    // Level-less exams count once, under "all levels" only.
    for (const key of item.level ? (["ALL", item.level] as const) : (["ALL"] as const)) {
      const bucket = out[key as Level | "ALL"];
      if (!bucket) continue;
      bucket.total++;
      if (item.done) bucket.done++;
    }
  }
  return out;
}

// ---------- progress ----------

/** Record that the learner opened a lesson (counts as "đã học"). */
/**
 * Mark the lesson opened. The first open of each (VN) day also counts one
 * lesson of `activity` towards that day's goals.
 */
export async function recordLessonView(userId: string, lessonId: string, activity?: ActivityKind) {
  if (!isValidObjectId(lessonId)) return;
  await connectDB();
  const now = new Date();
  const before = await LessonProgress.findOneAndUpdate(
    { userId, lessonId },
    { $set: { lastViewedAt: now } },
    { upsert: true, returnDocument: "before" }
  )
    .select("lastViewedAt")
    .lean()
    .catch((err) => {
      if ((err as { code?: number }).code !== 11000) throw err;
      return undefined; // a parallel request created it and counts the view
    });
  if (activity && before !== undefined && (!before || vnDate(before.lastViewedAt) !== vnDate(now))) {
    await addDailyStat(userId, `items.${activity}`);
  }
}
