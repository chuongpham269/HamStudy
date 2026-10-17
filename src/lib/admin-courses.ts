// Course and lesson management for the admin CMS. Callers must have checked
// that the user is an ADMIN.
import { isValidObjectId, Types } from "mongoose";
import { connection } from "next/server";
import { connectDB } from "@/lib/db";
import type { CourseInput, LessonInput } from "@/lib/validation/admin";
import { Course, Exam, Lesson, Result } from "@/models";

export type AdminCourseRow = {
  id: string;
  title: string;
  level: string;
  lessonCount: number;
  updatedAt: string;
};

export type AdminLessonRow = {
  id: string;
  title: string;
  lessonType: string;
  order: number;
  cueCount: number;
  hasMedia: boolean;
};

export async function listCoursesAdmin(): Promise<AdminCourseRow[]> {
  await connection(); // request-time data: keep out of prerendering
  await connectDB();
  const [courses, counts] = await Promise.all([
    Course.find().select("title level updatedAt").sort({ createdAt: 1 }).lean(),
    Lesson.aggregate<{ _id: Types.ObjectId; count: number }>([{ $group: { _id: "$courseId", count: { $sum: 1 } } }]),
  ]);
  const byCourse = new Map(counts.map((c) => [String(c._id), c.count]));
  return courses.map((c) => ({
    id: String(c._id),
    title: c.title,
    level: c.level,
    lessonCount: byCourse.get(String(c._id)) ?? 0,
    updatedAt: c.updatedAt.toISOString(),
  }));
}

export async function getCourseAdmin(id: string) {
  if (!isValidObjectId(id)) return null;
  await connection();
  await connectDB();
  const course = await Course.findById(id).select("title description level").lean();
  if (!course) return null;
  // Cue arrays can be large: count them in the database instead of loading them.
  const lessons = await Lesson.aggregate<{
    _id: Types.ObjectId;
    title: string;
    lessonType: string;
    order: number;
    cueCount: number;
    hasMedia: boolean;
  }>([
    { $match: { courseId: course._id } },
    { $sort: { order: 1, createdAt: 1 } },
    {
      $project: {
        title: 1,
        lessonType: 1,
        order: 1,
        cueCount: { $size: { $ifNull: ["$cues", []] } },
        hasMedia: { $gt: ["$media.url", null] },
      },
    },
  ]);
  return {
    id: String(course._id),
    title: course.title,
    description: course.description ?? "",
    level: course.level,
    lessons: lessons.map(
      (l): AdminLessonRow => ({
        id: String(l._id),
        title: l.title,
        lessonType: l.lessonType,
        order: l.order,
        cueCount: l.cueCount,
        hasMedia: !!l.hasMedia,
      })
    ),
  };
}

export async function getLessonAdmin(id: string) {
  if (!isValidObjectId(id)) return null;
  await connection();
  await connectDB();
  const lesson = await Lesson.findById(id, { cues: 0 }).select("courseId title lessonType order content").lean();
  if (!lesson) return null;
  const course = await Course.findById(lesson.courseId).select("title").lean();
  return {
    id: String(lesson._id),
    courseId: String(lesson.courseId),
    courseTitle: course?.title ?? "",
    title: lesson.title,
    lessonType: lesson.lessonType,
    order: lesson.order,
    content: lesson.content ?? "",
  };
}

export async function createCourse(input: CourseInput) {
  await connectDB();
  const course = await Course.create(input);
  return String(course._id);
}

export async function updateCourse(id: string, input: CourseInput): Promise<boolean> {
  if (!isValidObjectId(id)) return false;
  await connectDB();
  const res = await Course.updateOne({ _id: id }, { $set: input }, { runValidators: true });
  return res.matchedCount > 0;
}

export async function createLesson(courseId: string, input: LessonInput): Promise<string | null> {
  if (!isValidObjectId(courseId)) return null;
  await connectDB();
  if (!(await Course.exists({ _id: courseId }))) return null;
  const lesson = await Lesson.create({ ...input, courseId });
  return String(lesson._id);
}

/** Updates the editable fields only; media and cues are left untouched. */
export async function updateLesson(id: string, input: LessonInput): Promise<boolean> {
  if (!isValidObjectId(id)) return false;
  await connectDB();
  const res = await Lesson.updateOne({ _id: id }, { $set: input }, { runValidators: true });
  return res.matchedCount > 0;
}

/** Results recorded for exams attached to these lessons. */
async function countResultsForLessons(lessonIds: Types.ObjectId[]): Promise<number> {
  if (!lessonIds.length) return 0;
  const exams = await Exam.find({ lessonId: { $in: lessonIds } }).select("_id").lean();
  if (!exams.length) return 0;
  return Result.countDocuments({ kind: "EXAM", refId: { $in: exams.map((e) => e._id) } });
}

export async function lessonImpact(id: string): Promise<{ resultCount: number } | null> {
  if (!isValidObjectId(id)) return null;
  await connectDB();
  const lesson = await Lesson.findById(id).select("_id").lean();
  if (!lesson) return null;
  return { resultCount: await countResultsForLessons([lesson._id]) };
}

export async function courseImpact(id: string): Promise<{ resultCount: number; lessonCount: number } | null> {
  if (!isValidObjectId(id)) return null;
  await connectDB();
  if (!(await Course.exists({ _id: id }))) return null;
  const lessons = await Lesson.find({ courseId: id }).select("_id").lean();
  return {
    lessonCount: lessons.length,
    resultCount: await countResultsForLessons(lessons.map((l) => l._id)),
  };
}

/**
 * Delete lessons. Linked exams (and their results) are kept but detached from
 * the lesson, so learners' exam history stays readable.
 */
async function deleteLessonsById(ids: Types.ObjectId[]) {
  if (!ids.length) return;
  await Exam.updateMany({ lessonId: { $in: ids } }, { $unset: { lessonId: 1 } });
  await Lesson.deleteMany({ _id: { $in: ids } });
}

export async function deleteLesson(id: string): Promise<boolean> {
  if (!isValidObjectId(id)) return false;
  await connectDB();
  const lesson = await Lesson.findById(id).select("_id").lean();
  if (!lesson) return false;
  await deleteLessonsById([lesson._id]);
  return true;
}

/** Delete a course together with its lessons. */
export async function deleteCourse(id: string): Promise<boolean> {
  if (!isValidObjectId(id)) return false;
  await connectDB();
  if (!(await Course.exists({ _id: id }))) return false;
  const lessons = await Lesson.find({ courseId: id }).select("_id").lean();
  await deleteLessonsById(lessons.map((l) => l._id));
  await Course.deleteOne({ _id: id });
  return true;
}
