// Read-only data access for course browsing (server only).
import { isValidObjectId, Types } from "mongoose";
import { connection } from "next/server";
import { connectDB } from "@/lib/db";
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

export async function getLesson(id: string) {
  if (!isValidObjectId(id)) return null;
  await connection(); // request-time data: keep out of prerendering
  await connectDB();
  const lesson = await Lesson.findById(id, { cues: 0 }).lean();
  if (!lesson) return null;
  const course = await Course.findById(lesson.courseId).select("title").lean();

  return {
    id: String(lesson._id),
    title: lesson.title,
    lessonType: lesson.lessonType as LessonType,
    content: lesson.content ?? "",
    course: course ? { id: String(course._id), title: course.title } : null,
  };
}
