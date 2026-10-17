// Read-only data access for course browsing (server only).
import { isValidObjectId, Types } from "mongoose";
import { connection } from "next/server";
import { cache } from "react";
import { connectDB } from "@/lib/db";
import { getReadUrl } from "@/lib/storage";
import { Course, Lesson, LESSON_TYPES } from "@/models";

export type LessonType = (typeof LESSON_TYPES)[number];

export type CourseCard = {
  id: string;
  title: string;
  description: string;
  level: string;
  thumbnailUrl?: string | null;
  lessonCount: number;
};

export async function listCourseLevels(): Promise<string[]> {
  await connection(); // request-time data: keep out of prerendering
  await connectDB();
  const levels: string[] = await Course.distinct("level");
  return levels.sort();
}

export async function listCourses(level?: string): Promise<CourseCard[]> {
  await connection(); // request-time data: keep out of prerendering
  await connectDB();
  const courses = await Course.find(level ? { level } : {})
    .select("title description level thumbnailUrl")
    .sort({ createdAt: 1 })
    .lean();
  if (!courses.length) return [];

  // Count lessons per course in the database; cues are never loaded.
  const counts = await Lesson.aggregate<{ _id: Types.ObjectId; count: number }>([
    { $match: { courseId: { $in: courses.map((c) => c._id) } } },
    { $group: { _id: "$courseId", count: { $sum: 1 } } },
  ]);
  const countById = new Map(counts.map((c) => [String(c._id), c.count]));

  return courses.map((c) => ({
    id: String(c._id),
    title: c.title,
    description: c.description ?? "",
    level: c.level,
    thumbnailUrl: c.thumbnailUrl,
    lessonCount: countById.get(String(c._id)) ?? 0,
  }));
}

export async function getCourseWithLessons(id: string) {
  if (!isValidObjectId(id)) return null;
  await connection(); // request-time data: keep out of prerendering
  await connectDB();
  const course = await Course.findById(id).select("title description level thumbnailUrl").lean();
  if (!course) return null;

  const lessons = await Lesson.find({ courseId: course._id }, { cues: 0, content: 0, media: 0 })
    .sort({ order: 1 })
    .lean();

  return {
    id: String(course._id),
    title: course.title,
    description: course.description ?? "",
    level: course.level,
    lessons: lessons.map((l) => ({
      id: String(l._id),
      title: l.title,
      order: l.order,
      lessonType: l.lessonType as LessonType,
    })),
  };
}

export type Cue = { startMs: number; endMs: number; en: string; vi?: string };

// Cached per request so generateMetadata and the page share one query.
// Cues are embedded in the lesson and are loaded with it (no extra API call).
export const getLesson = cache(async (id: string) => {
  if (!isValidObjectId(id)) return null;
  await connection(); // request-time data: keep out of prerendering
  await connectDB();
  const lesson = await Lesson.findById(id).lean();
  if (!lesson) return null;
  const course = await Course.findById(lesson.courseId).select("title").lean();

  return {
    id: String(lesson._id),
    title: lesson.title,
    lessonType: lesson.lessonType as LessonType,
    content: lesson.content ?? "",
    media: lesson.media
      ? { url: lesson.media.url, key: lesson.media.key ?? undefined, kind: lesson.media.kind }
      : null,
    cues: (lesson.cues ?? [])
      .map((c): Cue => ({ startMs: c.startMs, endMs: c.endMs, en: c.en, ...(c.vi ? { vi: c.vi } : {}) }))
      .sort((a, b) => a.startMs - b.startMs),
    course: course ? { id: String(course._id), title: course.title } : null,
  };
});

export type VideoSource =
  | { kind: "FILE"; url: string }
  | { kind: "YOUTUBE"; videoId: string };

/** 11-char YouTube id from a watch/share/embed URL or a bare id. */
export function parseYouTubeId(input: string): string | null {
  const bare = /^[\w-]{11}$/;
  if (bare.test(input)) return input;
  try {
    const url = new URL(input);
    const host = url.hostname.replace(/^www\.|^m\./, "");
    let id: string | null = null;
    if (host === "youtu.be") id = url.pathname.slice(1);
    else if (host.endsWith("youtube.com") || host.endsWith("youtube-nocookie.com")) {
      id = url.searchParams.get("v") ?? url.pathname.match(/\/(?:embed|shorts|live)\/([\w-]{11})/)?.[1] ?? null;
    }
    return id && bare.test(id) ? id : null;
  } catch {
    return null;
  }
}

/**
 * Playable source for a lesson's media. Stored files (with a storage key) get a
 * 1-hour signed URL; plain URLs (e.g. /sample/...) are used as-is.
 */
export async function resolveVideoSource(
  media: { url: string; key?: string; kind: string } | null
): Promise<VideoSource | null> {
  if (!media) return null;
  if (media.kind === "YOUTUBE") {
    const videoId = parseYouTubeId(media.url);
    return videoId ? { kind: "YOUTUBE", videoId } : null;
  }
  return { kind: "FILE", url: media.key ? await getReadUrl(media.key) : media.url };
}
