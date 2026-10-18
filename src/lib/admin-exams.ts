// Exam management for the admin CMS. Callers must have checked the ADMIN role.
import { isValidObjectId, Types } from "mongoose";
import { connection } from "next/server";
import { AdminInputError } from "@/lib/admin-courses";
import { connectDB } from "@/lib/db";
import { MAX_QUESTIONS, type QuestionInput } from "@/lib/exam-questions";
import type { ExamMeta } from "@/lib/validation/admin";
import { Attempt, Exam, Result } from "@/models";


export type AdminExamRow = ExamMeta & { id: string; questionCount: number; submissionCount: number };

async function submissionCounts(examIds: Types.ObjectId[]) {
  const rows = await Result.aggregate<{ _id: Types.ObjectId; count: number }>([
    { $match: { kind: "EXAM", refId: { $in: examIds } } },
    { $group: { _id: "$refId", count: { $sum: 1 } } },
  ]);
  return new Map(rows.map((r) => [String(r._id), r.count]));
}

export async function listExamsAdmin(): Promise<AdminExamRow[]> {
  await connection(); // request-time data: keep out of prerendering
  await connectDB();
  const exams = await Exam.aggregate([
    { $sort: { createdAt: 1 } },
    {
      $project: {
        title: 1,
        type: 1,
        skill: 1,
        durationMin: 1,
        level: 1,
        questionCount: { $size: { $ifNull: ["$questions", []] } },
      },
    },
  ]);
  const counts = await submissionCounts(exams.map((e) => e._id));
  return exams.map((e) => ({
    id: String(e._id),
    title: e.title,
    type: e.type,
    skill: e.skill,
    durationMin: e.durationMin,
    level: e.level ?? "",
    questionCount: e.questionCount,
    submissionCount: counts.get(String(e._id)) ?? 0,
  }));
}

export async function getExamAdmin(id: string) {
  if (!isValidObjectId(id)) return null;
  await connection();
  await connectDB();
  const exam = await Exam.findById(id).select("title type skill durationMin level questions").lean();
  if (!exam) return null;
  const counts = await submissionCounts([exam._id]);
  return {
    id: String(exam._id),
    title: exam.title,
    type: exam.type,
    skill: exam.skill,
    durationMin: exam.durationMin,
    level: exam.level ?? "",
    submissionCount: counts.get(String(exam._id)) ?? 0,
    questions: (exam.questions ?? [])
      .slice()
      .sort((a, b) => a.order - b.order)
      .map((q) => ({
        id: String(q._id),
        content: q.content,
        options: [...q.options],
        correctIndex: q.correctIndex,
        explanation: q.explanation ?? "",
        audioUrl: q.audioUrl ?? "",
      })),
  };
}

/** "" level means "every level": stored as absent. */
function metaUpdate(meta: ExamMeta) {
  const { level, ...rest } = meta;
  return level ? { $set: { ...rest, level } } : { $set: rest, $unset: { level: 1 } };
}

export async function createExam(meta: ExamMeta): Promise<string> {
  await connectDB();
  const { level, ...rest } = meta;
  const exam = await Exam.create({ ...rest, ...(level ? { level } : {}), questions: [] });
  return String(exam._id);
}

export async function updateExamMeta(id: string, meta: ExamMeta) {
  if (!isValidObjectId(id)) throw new AdminInputError(404, "Không tìm thấy đề thi.");
  await connectDB();
  const res = await Exam.updateOne({ _id: id }, metaUpdate(meta), { runValidators: true });
  if (!res.matchedCount) throw new AdminInputError(404, "Không tìm thấy đề thi.");
}

export async function examImpact(id: string) {
  if (!isValidObjectId(id)) return null;
  await connectDB();
  if (!(await Exam.exists({ _id: id }))) return null;
  const [resultCount, inProgress] = await Promise.all([
    Result.countDocuments({ kind: "EXAM", refId: id }),
    Attempt.countDocuments({ examId: id, status: "IN_PROGRESS" }),
  ]);
  return { resultCount, inProgress };
}

/** Delete an exam and its attempts. Results are kept so learners' statistics stay intact. */
export async function deleteExam(id: string) {
  if (!isValidObjectId(id)) throw new AdminInputError(404, "Không tìm thấy đề thi.");
  await connectDB();
  const res = await Exam.deleteOne({ _id: id });
  if (!res.deletedCount) throw new AdminInputError(404, "Không tìm thấy đề thi.");
  await Attempt.deleteMany({ examId: id });
}

function toStored(q: QuestionInput, order: number, keepId: boolean) {
  return {
    _id: keepId && q.id ? new Types.ObjectId(q.id) : new Types.ObjectId(),
    order,
    content: q.content,
    options: q.options,
    correctIndex: q.correctIndex,
    ...(q.explanation ? { explanation: q.explanation } : {}),
    ...(q.audioUrl ? { audioUrl: q.audioUrl } : {}),
  };
}

/**
 * Replace the question list (order = array position). Existing question ids are
 * kept so answers already saved on attempts still match their questions.
 */
export async function replaceQuestions(id: string, questions: QuestionInput[]) {
  if (!isValidObjectId(id)) throw new AdminInputError(404, "Không tìm thấy đề thi.");
  await connectDB();
  const exam = await Exam.findById(id).select("questions._id").lean();
  if (!exam) throw new AdminInputError(404, "Không tìm thấy đề thi.");
  const existing = new Set((exam.questions ?? []).map((q) => String(q._id)));
  const seen = new Set<string>();
  const stored = questions.map((q, i) => {
    // Only reuse ids that belong to this exam, once each.
    const keep = !!q.id && existing.has(q.id) && !seen.has(q.id);
    if (keep) seen.add(q.id!);
    return toStored(q, i + 1, keep);
  });
  await Exam.updateOne({ _id: id }, { $set: { questions: stored } }, { runValidators: true });
}

/** Append imported questions after the existing ones. */
export async function appendQuestions(id: string, questions: QuestionInput[]) {
  if (!isValidObjectId(id)) throw new AdminInputError(404, "Không tìm thấy đề thi.");
  await connectDB();
  const exam = await Exam.findById(id).select("questions.order").lean();
  if (!exam) throw new AdminInputError(404, "Không tìm thấy đề thi.");
  const current = exam.questions ?? [];
  if (current.length + questions.length > MAX_QUESTIONS) {
    throw new AdminInputError(400, `Một đề tối đa ${MAX_QUESTIONS} câu (hiện có ${current.length}).`);
  }
  const start = current.reduce((max, q) => Math.max(max, q.order), 0);
  await Exam.updateOne(
    { _id: id },
    { $push: { questions: { $each: questions.map((q, i) => toStored(q, start + i + 1, false)) } } },
    { runValidators: true }
  );
}
