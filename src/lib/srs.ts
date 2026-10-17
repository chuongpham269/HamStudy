// Thin wrapper over ts-fsrs: maps our grades to FSRS ratings and converts
// between the Card document's fsrs fields and ts-fsrs's Card shape.
// The scheduling algorithm itself comes entirely from ts-fsrs.
import { fsrs, generatorParameters, Rating, State, type Card as FsrsCard, type Grade as FsrsGrade } from "ts-fsrs";

export type Grade = "AGAIN" | "HARD" | "GOOD" | "EASY";
export type CardStatus = "NEW" | "LEARNING" | "MASTERED";

/** UI labels; only AGAIN/GOOD are offered for now. */
export const GRADE_LABEL: Record<Grade, string> = {
  AGAIN: "Học lại",
  HARD: "Khó",
  GOOD: "Đã thuộc",
  EASY: "Dễ",
};

const RATING: Record<Grade, FsrsGrade> = {
  AGAIN: Rating.Again,
  HARD: Rating.Hard,
  GOOD: Rating.Good,
  EASY: Rating.Easy,
};

/** A card counts as mastered once FSRS stability reaches this many days. */
export const MASTERED_STABILITY_DAYS = 21;

/** FSRS fields as stored on the Card document. */
export type StoredFsrs = {
  due: Date;
  stability: number;
  difficulty: number;
  reps: number;
  lapses: number;
  state: number;
  lastReview?: Date | null;
  elapsedDays?: number;
  scheduledDays?: number;
  learningSteps?: number;
};

const scheduler = fsrs(generatorParameters({ enable_fuzz: true }));

function toFsrsCard(s: StoredFsrs): FsrsCard {
  return {
    due: new Date(s.due),
    stability: s.stability ?? 0,
    difficulty: s.difficulty ?? 0,
    elapsed_days: s.elapsedDays ?? 0,
    scheduled_days: s.scheduledDays ?? 0,
    learning_steps: s.learningSteps ?? 0,
    reps: s.reps ?? 0,
    lapses: s.lapses ?? 0,
    state: (s.state ?? State.New) as State,
    last_review: s.lastReview ? new Date(s.lastReview) : undefined,
  };
}

function fromFsrsCard(c: FsrsCard): StoredFsrs {
  return {
    due: c.due,
    stability: c.stability,
    difficulty: c.difficulty,
    reps: c.reps,
    lapses: c.lapses,
    state: c.state,
    lastReview: c.last_review ?? null,
    elapsedDays: c.elapsed_days,
    scheduledDays: c.scheduled_days,
    learningSteps: c.learning_steps,
  };
}

export function statusFor(s: StoredFsrs): CardStatus {
  if (!s.reps) return "NEW";
  return s.stability >= MASTERED_STABILITY_DAYS ? "MASTERED" : "LEARNING";
}

/** Apply a review and return the new fsrs fields and status. */
export function reviewCard(
  card: StoredFsrs,
  grade: Grade,
  now: Date = new Date()
): { fsrs: StoredFsrs; status: CardStatus } {
  const next = fromFsrsCard(scheduler.next(toFsrsCard(card), now, RATING[grade]).card);
  return { fsrs: next, status: statusFor(next) };
}

export const reviewAgain = (card: StoredFsrs, now?: Date) => reviewCard(card, "AGAIN", now);
export const reviewHard = (card: StoredFsrs, now?: Date) => reviewCard(card, "HARD", now);
export const reviewGood = (card: StoredFsrs, now?: Date) => reviewCard(card, "GOOD", now);
export const reviewEasy = (card: StoredFsrs, now?: Date) => reviewCard(card, "EASY", now);
