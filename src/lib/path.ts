// Learning path rules (pure, no DB): placement, unlocking, quiz drawing and
// grading. The store (path-store.ts) applies these to the database.

export const PATH_LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"] as const;
export type PathLevel = (typeof PATH_LEVELS)[number];

export const UNIT_SECTIONS = ["grammar", "vocab", "listening", "reading"] as const;
export type UnitSection = (typeof UNIT_SECTIONS)[number];
export const SECTION_LABEL: Record<UnitSection, string> = {
  grammar: "Ngữ pháp",
  vocab: "Từ vựng",
  listening: "Nghe",
  reading: "Đọc",
};

/** Setting key holding the placement question bank. */
export const PLACEMENT_SETTING_KEY = "placement";

export const PASS_PERCENT = 70;
export const UNIT_QUIZ_SIZE = 12;
export const LEVEL_QUIZ_SIZE = 30;
export const PLACEMENT_PER_LEVEL = 6;
/** Correct answers (out of PLACEMENT_PER_LEVEL) needed to skip a level. */
export const PLACEMENT_SKIP_MIN = 4;

/**
 * Minimum AI score (0-100) for the writing and speaking parts of a level exam.
 * The graders use an absolute scale, so lower levels need lower minimums.
 */
export const PRODUCTION_PASS: Record<PathLevel, number> = { A1: 45, A2: 50, B1: 55, B2: 65, C1: 70, C2: 75 };

export const isPathLevel = (v: unknown): v is PathLevel => (PATH_LEVELS as readonly unknown[]).includes(v);

export function percentOf(correct: number, total: number) {
  return total > 0 ? Math.round((correct / total) * 100) : 0;
}

export const passed = (correct: number, total: number) => total > 0 && correct * 100 >= total * PASS_PERCENT;

/** Start at the first level the learner did not clearly master. */
export function placementLevel(correctByLevel: Partial<Record<PathLevel, number>>): PathLevel {
  return PATH_LEVELS.find((l) => (correctByLevel[l] ?? 0) < PLACEMENT_SKIP_MIN) ?? "C2";
}

export type UnitRef = { id: string; level: PathLevel; order: number };
export type UnitState = "passed" | "open" | "review" | "locked";

export type PathProgress = {
  startLevel: PathLevel;
  passedUnits: ReadonlySet<string>;
  passedLevels: ReadonlySet<PathLevel>;
};

const rank = (l: PathLevel) => PATH_LEVELS.indexOf(l);

/**
 * State of every unit. Levels below the placement level are waived ("review":
 * open but not required). From the start level on, units open one at a time and
 * a level opens only once the previous level's exam is passed.
 */
export function unitStates(units: UnitRef[], p: PathProgress): Map<string, UnitState> {
  const states = new Map<string, UnitState>();
  let blocked = false;
  for (const level of PATH_LEVELS) {
    const inLevel = units.filter((u) => u.level === level).sort((a, b) => a.order - b.order);
    const waived = rank(level) < rank(p.startLevel);
    for (const u of inLevel) {
      if (p.passedUnits.has(u.id)) states.set(u.id, "passed");
      else if (waived) states.set(u.id, "review");
      else if (blocked) states.set(u.id, "locked");
      else {
        states.set(u.id, "open");
        blocked = true;
      }
    }
    // A level with units must have its exam passed before the next one opens.
    if (!waived && inLevel.length && !p.passedLevels.has(level)) blocked = true;
  }
  return states;
}

/** The level exam opens once every unit of a non-waived level is passed. */
export function levelExamOpen(level: PathLevel, units: UnitRef[], p: PathProgress) {
  if (rank(level) < rank(p.startLevel) || p.passedLevels.has(level)) return false;
  const inLevel = units.filter((u) => u.level === level);
  if (!inLevel.length || !inLevel.every((u) => p.passedUnits.has(u.id))) return false;
  return PATH_LEVELS.slice(rank(p.startLevel), rank(level)).every(
    (l) => !units.some((u) => u.level === l) || p.passedLevels.has(l)
  );
}

// ---------- quizzes ----------

export type BankQuestion = {
  section: string;
  content: string;
  options: string[];
  correctIndex: number;
  explanation?: string;
  /** Spoken aloud by the browser (placement listening items). */
  say?: string;
};

export function shuffle<T>(items: readonly T[], rand: () => number = Math.random): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Same question with its options in a random order. */
export function shuffleOptions<T extends BankQuestion>(q: T, rand: () => number = Math.random): T {
  const order = shuffle([0, 1, 2, 3], rand);
  return { ...q, options: order.map((i) => q.options[i]), correctIndex: order.indexOf(q.correctIndex) };
}

/**
 * Draw `size` questions, taking turns between sections so every part of the
 * lesson is tested, then shuffle questions and options.
 */
export function drawQuestions<T extends BankQuestion>(bank: readonly T[], size: number, rand: () => number = Math.random): T[] {
  const bySection = new Map<string, T[]>();
  for (const q of shuffle(bank, rand)) bySection.set(q.section, [...(bySection.get(q.section) ?? []), q]);
  const queues = [...bySection.values()];
  const picked: T[] = [];
  while (picked.length < size && queues.some((q) => q.length)) {
    for (const queue of queues) {
      const q = queue.pop();
      if (q && picked.length < size) picked.push(q);
    }
  }
  return shuffle(picked, rand).map((q) => shuffleOptions(q, rand));
}
