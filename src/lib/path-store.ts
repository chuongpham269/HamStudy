// Learning path data access. All unlock and pass rules are enforced here, on
// the server, from the learner's own progress.
import { isValidObjectId, Types } from "mongoose";
import { connection } from "next/server";
import { connectDB } from "@/lib/db";
import { importBatch } from "@/lib/deck-terms";
import {
  CHECK_PASS_PERCENT,
  drawCheck,
  drawLevelTest,
  drawUnitTest,
  groupQuestions,
  levelExamOpen,
  levelExamReady,
  PATH_LEVELS,
  passed,
  percentOf,
  PLACEMENT_PER_LEVEL,
  PLACEMENT_SETTING_KEY,
  placementLevel,
  PRODUCTION_PASS,
  shuffle,
  shuffleOptions,
  UNIT_SECTIONS,
  unitStates,
  type BankQuestion,
  type PathLevel,
  type PathProgress,
  type UnitRef,
  type UnitSection,
  type UnitState,
} from "@/lib/path";
import { addDailyStat } from "@/lib/stats";
import { Deck, LearnerPath, PathQuiz, Result, Setting, Unit } from "@/models";
import type { IUnit } from "@/models/Unit";


export class PathError extends Error {
  constructor(
    public status: number,
    message: string
  ) {
    super(message);
  }
}

export type UnitCard = UnitRef & { title: string; description: string; state: UnitState; bestPercent: number | null };

export type LevelExamStatus = {
  open: boolean;
  /** Every unit of the learner's current level is passed. */
  ready: boolean;
  passed: boolean;
  quizPassed: boolean;
  minScore: number;
  writing: { id: string; best: number | null } | null;
  speaking: { id: string; best: number | null } | null;
};

async function loadUnits() {
  const rows = await Unit.find({ published: true })
    .select("level order title description writingPromptId speakingTopicId")
    .sort({ level: 1, order: 1 })
    .lean();
  return rows.map((u) => ({
    id: String(u._id),
    level: u.level as PathLevel,
    order: u.order,
    title: u.title,
    description: u.description ?? "",
    writingPromptId: u.writingPromptId ? String(u.writingPromptId) : null,
    speakingTopicId: u.speakingTopicId ? String(u.speakingTopicId) : null,
  }));
}

type LoadedUnit = Awaited<ReturnType<typeof loadUnits>>[number];

async function loadPath(userId: string) {
  return LearnerPath.findOne({ userId }).lean();
}

type PathDoc = NonNullable<Awaited<ReturnType<typeof loadPath>>>;

function progressOf(doc: PathDoc): PathProgress {
  return {
    startLevel: doc.startLevel as PathLevel,
    passedUnits: new Set(doc.units.filter((u) => u.passedAt).map((u) => String(u.unitId))),
    passedLevels: new Set(doc.levels.filter((l) => l.passedAt).map((l) => l.level as PathLevel)),
  };
}

/** The unit that holds the level exam's writing and speaking tasks: the last one that has them. */
function productionTasks(units: LoadedUnit[], level: PathLevel) {
  const inLevel = units.filter((u) => u.level === level).reverse();
  return {
    writingId: inLevel.find((u) => u.writingPromptId)?.writingPromptId ?? null,
    speakingId: inLevel.find((u) => u.speakingTopicId)?.speakingTopicId ?? null,
  };
}

async function bestScore(userId: string, kind: "WRITING" | "SPEAKING", refId: string) {
  const top = await Result.findOne({ userId, kind, refId }).sort({ score: -1 }).select("score").lean();
  return top ? top.score : null;
}

/**
 * Exam status of one level. Passing needs the quiz plus the writing and
 * speaking tasks, so this also records the level as passed once all three are in.
 */
async function levelStatus(userId: string, level: PathLevel, units: LoadedUnit[], doc: PathDoc): Promise<LevelExamStatus> {
  const progress = progressOf(doc);
  const record = doc.levels.find((l) => l.level === level);
  const { writingId, speakingId } = productionTasks(units, level);
  const [writingBest, speakingBest] = await Promise.all([
    writingId ? bestScore(userId, "WRITING", writingId) : null,
    speakingId ? bestScore(userId, "SPEAKING", speakingId) : null,
  ]);
  const minScore = PRODUCTION_PASS[level];
  const open = levelExamOpen(level, units, progress);
  let isPassed = progress.passedLevels.has(level);

  const done =
    open &&
    !!record?.quizPassedAt &&
    (!writingId || (writingBest ?? 0) >= minScore) &&
    (!speakingId || (speakingBest ?? 0) >= minScore);
  if (done) {
    await LearnerPath.updateOne({ userId, "levels.level": level }, { $set: { "levels.$.passedAt": new Date() } });
    isPassed = true;
  }

  return {
    open: open && !isPassed,
    ready: !isPassed && levelExamReady(level, units, progress),
    passed: isPassed,
    quizPassed: !!record?.quizPassedAt,
    minScore,
    writing: writingId ? { id: writingId, best: writingBest } : null,
    speaking: speakingId ? { id: speakingId, best: speakingBest } : null,
  };
}

/** Record any level whose three parts are now complete, then return fresh data. */
async function snapshot(userId: string) {
  const units = await loadUnits();
  let doc = await loadPath(userId);
  if (!doc) return null;
  // Only exams whose quiz is passed can have become complete.
  const progress = progressOf(doc);
  const pending = doc.levels
    .filter((l) => l.quizPassedAt && levelExamOpen(l.level as PathLevel, units, progress))
    .map((l) => l.level as PathLevel);
  for (const level of pending) {
    if ((await levelStatus(userId, level, units, doc)).passed) doc = (await loadPath(userId))!;
  }
  return { units, doc, states: unitStates(units, progressOf(doc)) };
}

export type PathOverview = {
  startLevel: PathLevel;
  levels: { level: PathLevel; units: UnitCard[]; exam: LevelExamStatus }[];
};

/** The whole path for the learner, or null before the placement test. */
export async function getPathOverview(userId: string): Promise<PathOverview | null> {
  await connection(); // request-time data: keep out of prerendering
  await connectDB();
  const snap = await snapshot(userId);
  if (!snap) return null;
  const { units, doc, states } = snap;
  const best = new Map(doc.units.map((u) => [String(u.unitId), u.bestPercent ?? null]));
  const levels = await Promise.all(
    PATH_LEVELS.filter((l) => units.some((u) => u.level === l)).map(async (level) => ({
      level,
      units: units
        .filter((u) => u.level === level)
        .map((u) => ({
          id: u.id,
          level: u.level,
          order: u.order,
          title: u.title,
          description: u.description,
          state: states.get(u.id)!,
          bestPercent: best.get(u.id) ?? null,
        })),
      exam: await levelStatus(userId, level, units, doc),
    }))
  );
  return { startLevel: doc.startLevel as PathLevel, levels };
}

export async function getLevelExam(userId: string, level: PathLevel) {
  return (await getPathOverview(userId))?.levels.find((l) => l.level === level) ?? null;
}

async function requireOpenUnit(userId: string, unitId: string) {
  if (!isValidObjectId(unitId)) throw new PathError(404, "Không tìm thấy bài học.");
  await connectDB();
  const snap = await snapshot(userId);
  if (!snap) throw new PathError(403, "Bạn cần làm bài kiểm tra đầu vào trước.");
  const state = snap.states.get(unitId);
  if (!state) throw new PathError(404, "Không tìm thấy bài học.");
  if (state === "locked") throw new PathError(403, "Bài này chưa mở. Hãy hoàn thành bài trước.");
  return { ...snap, state };
}

/** A unit's material for an unlocked learner; the question bank never leaves the server. */
export async function getUnitForLearner(userId: string, unitId: string) {
  await connection();
  const { doc, states, units } = await requireOpenUnit(userId, unitId);
  const unit = await Unit.findById(unitId).lean();
  if (!unit) throw new PathError(404, "Không tìm thấy bài học.");
  const progress = doc.units.find((u) => String(u.unitId) === unitId);
  const next = units[units.findIndex((u) => u.id === unitId) + 1];
  return {
    id: unitId,
    level: unit.level as PathLevel,
    order: unit.order,
    title: unit.title,
    description: unit.description ?? "",
    grammar: unit.grammar ?? "",
    vocab: unit.vocab.map((v) => ({ term: v.term, meaningVi: v.meaningVi, example: v.example ?? "" })),
    listening: {
      title: unit.listening?.title ?? "",
      audioUrl: unit.listening?.audioUrl ?? "",
      transcript: unit.listening?.transcript ?? [],
      credit: unit.listening?.credit ?? "",
    },
    reading: {
      title: unit.reading?.title ?? "",
      paragraphs: unit.reading?.paragraphs ?? [],
      credit: unit.reading?.credit ?? "",
    },
    writingPromptId: unit.writingPromptId ? String(unit.writingPromptId) : null,
    speakingTopicId: unit.speakingTopicId ? String(unit.speakingTopicId) : null,
    state: states.get(unitId)!,
    done: (progress?.sections ?? []) as string[],
    /** Sections that end with a short check; the others are just marked as studied. */
    checks: UNIT_SECTIONS.filter((s) => checkFor(unit, s).length > 0),
    bestPercent: progress?.bestPercent ?? null,
    next: next ? { id: next.id, open: states.get(next.id) !== "locked" } : null,
  };
}

export type UnitView = Awaited<ReturnType<typeof getUnitForLearner>>;

async function ensureProgress(userId: string, unitId: string) {
  await LearnerPath.updateOne(
    { userId, "units.unitId": { $ne: unitId } },
    { $push: { units: { unitId: new Types.ObjectId(unitId), sections: [] } } }
  );
}

/** Put the unit's words into the learner's "Lộ trình <level>" deck. */
async function addVocabToDeck(userId: string, unitId: string) {
  const unit = await Unit.findById(unitId).select("level vocab").lean();
  if (!unit?.vocab.length) return;
  const name = `Lộ trình ${unit.level}`;
  const deck = await Deck.findOneAndUpdate(
    { userId, name },
    { $setOnInsert: { userId, name, cardCount: 0 } },
    { upsert: true, returnDocument: "after" }
  )
    .select("_id")
    .lean();
  await importBatch(
    userId,
    String(deck!._id),
    `path-${unitId}`,
    unit.vocab.map((v, i) => ({ line: i + 1, term: v.term, meaningVi: v.meaningVi, example: v.example ?? undefined })),
    false
  );
}

type CheckSource = Pick<IUnit, "questions" | "vocab" | "listening" | "reading">;

function checkFor(unit: CheckSource, section: UnitSection) {
  return drawCheck(
    unit.questions as BankQuestion[],
    {
      vocab: unit.vocab.map((v) => ({ term: v.term, meaningVi: v.meaningVi })),
      transcript: unit.listening?.transcript ?? [],
      paragraphs: unit.reading?.paragraphs ?? [],
    },
    section
  );
}

async function sectionQuestions(userId: string, unitId: string, section: UnitSection) {
  await requireOpenUnit(userId, unitId);
  const unit = await Unit.findById(unitId).select("questions vocab listening reading").lean();
  if (!unit) throw new PathError(404, "Không tìm thấy bài học.");
  return checkFor(unit, section);
}

/** Mark a section without a check as studied. Sections with one need the check passed. */
export async function completeSection(userId: string, unitId: string, section: UnitSection) {
  if ((await sectionQuestions(userId, unitId, section)).length) {
    throw new PathError(403, "Hãy làm phần kiểm tra nhanh để hoàn thành phần này.");
  }
  await saveSection(userId, unitId, section);
}

async function saveSection(userId: string, unitId: string, section: UnitSection) {
  await ensureProgress(userId, unitId);
  await LearnerPath.updateOne({ userId, "units.unitId": unitId }, { $addToSet: { "units.$.sections": section } });
  if (section === "vocab") await addVocabToDeck(userId, unitId);
}

// ---------- quizzes ----------

export type QuizKind = "PLACEMENT" | "SECTION" | "UNIT" | "LEVEL";

export type QuizPart = {
  section: string;
  /** Indexes into `questions`. */
  indexes: number[];
  /** The recording or text the questions are about, to replay or reread. */
  title?: string;
  audioUrl?: string;
  /** Read aloud by the browser when there is no audio file. */
  lines?: string[];
  paragraphs?: string[];
};

type QuizDoc = { _id: unknown; kind: string; target: string; questions: BankQuestion[] };

/** Parts of a unit test or level exam, each with the material it asks about. */
async function quizParts(quiz: QuizDoc): Promise<QuizPart[]> {
  if (quiz.kind !== "UNIT" && quiz.kind !== "LEVEL") return [];
  const unitIdOf = (g: { unitId?: string }) => g.unitId ?? (quiz.kind === "UNIT" ? quiz.target : undefined);
  const groups = groupQuestions(quiz.questions);
  const ids = groups.filter((g) => g.section === "listening" || g.section === "reading").flatMap((g) => unitIdOf(g) ?? []);
  const units = await Unit.find({ _id: { $in: [...new Set(ids)] } }).select("listening reading").lean();
  return groups.map((g) => {
    const part: QuizPart = { section: g.section, indexes: g.indexes };
    const unit = units.find((u) => String(u._id) === unitIdOf(g));
    if (g.section === "listening" && unit?.listening) {
      const { title, audioUrl, transcript } = unit.listening;
      return { ...part, title: title ?? "", ...(audioUrl ? { audioUrl } : { lines: [...(transcript ?? [])] }) };
    }
    if (g.section === "reading" && unit?.reading) {
      return { ...part, title: unit.reading.title ?? "", paragraphs: [...(unit.reading.paragraphs ?? [])] };
    }
    return part;
  });
}

export type QuizView = {
  quizId: string;
  questions: { content: string; options: string[]; say?: string }[];
  /** Empty for the placement test and short checks. */
  parts: QuizPart[];
};

async function toView(quiz: QuizDoc): Promise<QuizView> {
  return {
    quizId: String(quiz._id),
    questions: quiz.questions.map((q) => ({ content: q.content, options: [...q.options], ...(q.say ? { say: q.say } : {}) })),
    parts: await quizParts(quiz),
  };
}

async function placementQuestions(): Promise<BankQuestion[]> {
  const setting = await Setting.findOne({ key: PLACEMENT_SETTING_KEY }).select("value").lean();
  const bank = (setting?.value ?? []) as BankQuestion[];
  // `section` holds the level of a placement question; easier levels come first.
  const picked = PATH_LEVELS.flatMap((level) =>
    shuffle(bank.filter((q) => q.section === level))
      .slice(0, PLACEMENT_PER_LEVEL)
      .map((q) => shuffleOptions(q))
  );
  if (!picked.length) throw new PathError(503, "Chưa có bài kiểm tra đầu vào.");
  return picked;
}

async function levelQuestions(userId: string, level: PathLevel) {
  const exam = await getLevelExam(userId, level);
  if (!exam?.exam.open) throw new PathError(403, "Bài thi lên cấp chưa mở.");
  const units = await Unit.find({ level, published: true }).select("questions").lean();
  return drawLevelTest(units.map((u) => ({ id: String(u._id), questions: u.questions as BankQuestion[] })));
}

async function unitQuestions(userId: string, unitId: string) {
  const { doc } = await requireOpenUnit(userId, unitId);
  const done = doc.units.find((u) => String(u.unitId) === unitId)?.sections ?? [];
  const unit = await Unit.findById(unitId).select("questions vocab grammar listening reading").lean();
  if (!unit) throw new PathError(404, "Không tìm thấy bài học.");
  if (requiredSections(unit).some((s) => !done.includes(s))) {
    throw new PathError(403, "Hãy học hết các phần trước khi làm bài kiểm tra.");
  }
  const retake = !!(await PathQuiz.exists({ userId, kind: "UNIT", target: unitId, submitted: true }));
  return drawUnitTest(unit.questions as BankQuestion[], retake);
}

/** Sections that have material (an admin may leave one empty). */
export function requiredSections(unit: {
  grammar?: string | null;
  vocab?: unknown[];
  listening?: { audioUrl?: string | null; transcript?: unknown[] } | null;
  reading?: { paragraphs?: unknown[] } | null;
}): UnitSection[] {
  const has: Record<UnitSection, boolean> = {
    grammar: !!unit.grammar,
    vocab: !!unit.vocab?.length,
    // No audio file: the browser reads the transcript aloud.
    listening: !!unit.listening?.audioUrl || !!unit.listening?.transcript?.length,
    reading: !!unit.reading?.paragraphs?.length,
  };
  return UNIT_SECTIONS.filter((s) => has[s]);
}

/** Start a quiz, or resume the unsubmitted one (so reloading can't reroll questions). */
export async function startQuiz(userId: string, kind: QuizKind, target: string): Promise<QuizView> {
  await connectDB();
  if (kind === "PLACEMENT" && (await LearnerPath.exists({ userId }))) throw new PathError(409, "Bạn đã kiểm tra đầu vào rồi.");

  const [unitId, section] = target.split(":");
  const questions =
    kind === "PLACEMENT"
      ? null
      : kind === "SECTION"
        ? await sectionQuestions(userId, unitId, section as UnitSection)
        : kind === "UNIT"
          ? await unitQuestions(userId, target)
          : await levelQuestions(userId, target as PathLevel);
  const key = { userId, kind, target, submitted: false };
  const open = await PathQuiz.findOne(key).lean();
  if (open) return toView(open as unknown as QuizDoc);

  const drawn = questions ?? (await placementQuestions());
  if (!drawn.length) throw new PathError(400, "Bài này chưa có câu hỏi.");
  try {
    const quiz = await PathQuiz.create({ ...key, questions: drawn });
    return toView(quiz.toObject() as unknown as QuizDoc);
  } catch (err) {
    if ((err as { code?: number }).code !== 11000) throw err;
    const again = await PathQuiz.findOne(key).lean();
    return toView(again as unknown as QuizDoc);
  }
}

export type QuizResult = {
  correct: number;
  total: number;
  percent: number;
  passed: boolean;
  /** Set for the placement test. */
  startLevel?: PathLevel;
  /** Wrong answers. Tests reveal keys and explanations only after a pass; short checks always do. */
  review: { content: string; section: string; chosen: string | null; answer?: string; explanation?: string }[];
};

/** Grade a quiz and apply its effect on the path. A quiz can be submitted once. */
export async function submitQuiz(userId: string, quizId: string, answers: (number | null)[]): Promise<QuizResult> {
  if (!isValidObjectId(quizId)) throw new PathError(404, "Không tìm thấy bài làm.");
  await connectDB();
  const quiz = await PathQuiz.findOneAndUpdate({ _id: quizId, userId, submitted: false }, { $set: { submitted: true } }).lean();
  if (!quiz) throw new PathError(409, "Bài này đã được nộp.");

  const questions = quiz.questions as BankQuestion[];
  const right = questions.map((q, i) => answers[i] === q.correctIndex);
  const correct = right.filter(Boolean).length;
  const total = questions.length;
  const percent = percentOf(correct, total);
  const ok = quiz.kind === "SECTION" ? passed(correct, total, CHECK_PASS_PERCENT) : passed(correct, total);
  const reveal = ok || quiz.kind === "SECTION";

  let startLevel: PathLevel | undefined;
  if (quiz.kind === "PLACEMENT") {
    const byLevel: Partial<Record<PathLevel, number>> = {};
    questions.forEach((q, i) => {
      if (right[i]) byLevel[q.section as PathLevel] = (byLevel[q.section as PathLevel] ?? 0) + 1;
    });
    startLevel = placementLevel(byLevel);
    await createPath(userId, startLevel);
  } else if (quiz.kind === "SECTION") {
    const [unitId, section] = quiz.target.split(":");
    if (ok) await saveSection(userId, unitId, section as UnitSection);
  } else if (quiz.kind === "UNIT") {
    await ensureProgress(userId, quiz.target);
    await LearnerPath.updateOne({ userId, "units.unitId": quiz.target }, { $max: { "units.$.bestPercent": percent } });
    if (ok) {
      await LearnerPath.updateOne(
        { userId, units: { $elemMatch: { unitId: quiz.target, passedAt: null } } },
        { $set: { "units.$.passedAt": new Date() } }
      );
    }
    await addDailyStat(userId, "examCount", 1);
  } else {
    if (ok) {
      const level = quiz.target as PathLevel;
      await LearnerPath.updateOne({ userId, "levels.level": { $ne: level } }, { $push: { levels: { level } } });
      await LearnerPath.updateOne({ userId, "levels.level": level }, { $set: { "levels.$.quizPassedAt": new Date() } });
    }
    await addDailyStat(userId, "examCount", 1);
  }

  return {
    correct,
    total,
    percent,
    passed: ok,
    ...(startLevel ? { startLevel } : {}),
    review:
      quiz.kind === "PLACEMENT"
        ? []
        : questions.flatMap((q, i) =>
            right[i]
              ? []
              : [
                    {
                      content: q.content,
                      section: q.section,
                      chosen: answers[i] == null ? null : q.options[answers[i]],
                      ...(reveal ? { answer: q.options[q.correctIndex], explanation: q.explanation ?? undefined } : {}),
                    },
                  ]
          ),
  };
}

/** Create the learner's path (placement result, or "I'm a beginner"). Never overwrites. */
export async function createPath(userId: string, startLevel: PathLevel) {
  await connectDB();
  await LearnerPath.updateOne({ userId }, { $setOnInsert: { userId, startLevel, units: [], levels: [] } }, { upsert: true });
}

export async function hasPath(userId: string) {
  await connection();
  await connectDB();
  return !!(await LearnerPath.exists({ userId }));
}
