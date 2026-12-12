// Admin data access for learning path units and the placement test bank.
import { isValidObjectId } from "mongoose";
import { connection } from "next/server";
import { connectDB } from "@/lib/db";
import { PLACEMENT_SETTING_KEY, type BankQuestion } from "@/lib/path";
import type { UnitInput } from "@/lib/validation/unit";
import { LearnerPath, PathQuiz, Setting, SpeakingTopic, Unit, WritingPrompt } from "@/models";

export class UnitAdminError extends Error {}

export async function listUnitsAdmin() {
  await connection();
  await connectDB();
  const [units, passed] = await Promise.all([
    Unit.find().select("level order title published questions vocab").sort({ level: 1, order: 1 }).lean(),
    LearnerPath.aggregate<{ _id: unknown; n: number }>([
      { $unwind: "$units" },
      { $match: { "units.passedAt": { $ne: null } } },
      { $group: { _id: "$units.unitId", n: { $sum: 1 } } },
    ]),
  ]);
  const byId = new Map(passed.map((p) => [String(p._id), p.n]));
  return units.map((u) => ({
    id: String(u._id),
    level: u.level,
    order: u.order,
    title: u.title,
    published: u.published,
    questionCount: u.questions.length,
    vocabCount: u.vocab.length,
    passedCount: byId.get(String(u._id)) ?? 0,
  }));
}

export async function getUnitAdmin(id: string): Promise<(UnitInput & { id: string }) | null> {
  if (!isValidObjectId(id)) return null;
  await connection();
  await connectDB();
  const u = await Unit.findById(id).lean();
  if (!u) return null;
  return {
    id,
    level: u.level as UnitInput["level"],
    order: u.order,
    title: u.title,
    description: u.description ?? "",
    published: u.published,
    grammar: u.grammar ?? "",
    vocab: u.vocab.map((v) => ({ term: v.term, meaningVi: v.meaningVi, ...(v.example ? { example: v.example } : {}) })),
    listening: {
      title: u.listening?.title ?? "",
      audioUrl: u.listening?.audioUrl ?? "",
      transcript: u.listening?.transcript ?? [],
      credit: u.listening?.credit ?? "",
    },
    reading: { title: u.reading?.title ?? "", paragraphs: u.reading?.paragraphs ?? [], credit: u.reading?.credit ?? "" },
    questions: u.questions.map((q) => ({
      section: q.section,
      content: q.content,
      options: [...q.options],
      correctIndex: q.correctIndex,
      ...(q.explanation ? { explanation: q.explanation } : {}),
      ...(q.say ? { say: q.say } : {}),
    })),
    writingPromptId: u.writingPromptId ? String(u.writingPromptId) : null,
    speakingTopicId: u.speakingTopicId ? String(u.speakingTopicId) : null,
  };
}

const isDuplicate = (err: unknown) => (err as { code?: number }).code === 11000;
const DUP_MSG = "Cấp độ này đã có Unit cùng thứ tự.";

export async function createUnit(input: UnitInput) {
  await connectDB();
  try {
    return String((await Unit.create(input))._id);
  } catch (err) {
    if (isDuplicate(err)) throw new UnitAdminError(DUP_MSG);
    throw err;
  }
}

export async function updateUnit(id: string, input: UnitInput) {
  await connectDB();
  try {
    const res = await Unit.updateOne({ _id: id }, { $set: input }, { runValidators: true });
    return res.matchedCount > 0;
  } catch (err) {
    if (isDuplicate(err)) throw new UnitAdminError(DUP_MSG);
    throw err;
  }
}

/** Delete a unit and every learner's progress on it. */
export async function deleteUnit(id: string) {
  await connectDB();
  const res = await Unit.deleteOne({ _id: id });
  if (!res.deletedCount) return false;
  await LearnerPath.updateMany({}, { $pull: { units: { unitId: id } } });
  await PathQuiz.deleteMany({ kind: "UNIT", target: id });
  return true;
}

export async function listTaskOptions() {
  await connectDB();
  const [writing, speaking] = await Promise.all([
    WritingPrompt.find().select("title level").sort({ level: 1, title: 1 }).lean(),
    SpeakingTopic.find().select("title level").sort({ level: 1, title: 1 }).lean(),
  ]);
  const map = (rows: { _id: unknown; title: string; level: string }[]) => rows.map((r) => ({ id: String(r._id), label: `${r.level} · ${r.title}` }));
  return { writing: map(writing), speaking: map(speaking) };
}

export async function getPlacementBank(): Promise<BankQuestion[]> {
  await connection();
  await connectDB();
  const s = await Setting.findOne({ key: PLACEMENT_SETTING_KEY }).select("value").lean();
  return (s?.value ?? []) as BankQuestion[];
}

export async function savePlacementBank(questions: BankQuestion[]) {
  await connectDB();
  await Setting.updateOne({ key: PLACEMENT_SETTING_KEY }, { $set: { value: questions } }, { upsert: true });
}
