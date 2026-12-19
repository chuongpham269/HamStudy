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
/** Unit test: this many questions from each of the four sections. */
export const UNIT_QUESTIONS_PER_SECTION = 5;
export const LEVEL_QUIZ_SIZE = 30;
/** Short check at the end of each part of a unit. */
export const CHECK_PASS_PERCENT = 60;
export const CHECK_SIZE: Record<UnitSection, number> = { grammar: 3, vocab: 5, listening: 3, reading: 3 };
/** Questions per listening or reading text in a test. */
export const QUESTIONS_PER_TEXT = 5;
/** Level exam: how many listening and how many reading texts. */
export const LEVEL_TEXTS = 2;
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

export const passed = (correct: number, total: number, percent = PASS_PERCENT) =>
  total > 0 && correct * 100 >= total * percent;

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

/** Levels up to the returned rank are done: an exam pass also covers every lower level. */
const clearedRank = (p: PathProgress) => Math.max(rank(p.startLevel) - 1, ...[...p.passedLevels].map(rank));

/**
 * State of every unit. Levels below the placement level, and levels up to the
 * highest passed exam, are waived ("review": open but not required). After
 * them units open one at a time, starting with the next level's first unit.
 */
export function unitStates(units: UnitRef[], p: PathProgress): Map<string, UnitState> {
  const states = new Map<string, UnitState>();
  let blocked = false;
  for (const level of PATH_LEVELS) {
    const inLevel = units.filter((u) => u.level === level).sort((a, b) => a.order - b.order);
    const waived = rank(level) <= clearedRank(p);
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
    if (!waived && inLevel.length) blocked = true;
  }
  return states;
}

/** The exam of every level not done yet is open, so learners can skip ahead. */
export function levelExamOpen(level: PathLevel, units: UnitRef[], p: PathProgress) {
  return rank(level) > clearedRank(p) && units.some((u) => u.level === level);
}

/** The learner has passed every unit of their current level: its exam is the next step. */
export function levelExamReady(level: PathLevel, units: UnitRef[], p: PathProgress) {
  const current = PATH_LEVELS.find((l) => levelExamOpen(l, units, p));
  return level === current && units.filter((u) => u.level === level).every((u) => p.passedUnits.has(u.id));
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
  /** Unit whose recording or text a listening/reading question is about. */
  unitId?: string;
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

export type TestMaterial = {
  vocab: { term: string; meaningVi: string }[];
  transcript: string[];
  paragraphs: string[];
};

/** Four options with the right one first (callers shuffle them). */
function withDistractors(answer: string, pool: string[], rand: () => number): string[] | null {
  const others = shuffle([...new Set(pool)].filter((v) => v !== answer), rand).slice(0, 3);
  return others.length === 3 ? [answer, ...others] : null;
}

/** "What does X mean?" and "Which word means X?" questions from the unit's word list. */
export function vocabQuestions(vocab: TestMaterial["vocab"], size: number, rand: () => number = Math.random): BankQuestion[] {
  return shuffle(vocab, rand)
    .slice(0, size)
    .flatMap((v, i) => {
      const toVi = i % 2 === 0;
      const options = withDistractors(toVi ? v.meaningVi : v.term, vocab.map((o) => (toVi ? o.meaningVi : o.term)), rand);
      if (!options) return [];
      const content = toVi ? `"${v.term}" nghĩa là gì?` : `Từ nào có nghĩa là "${v.meaningVi}"?`;
      return [shuffleOptions({ section: "vocab", content, options, correctIndex: 0, explanation: `${v.term} = ${v.meaningVi}.` }, rand)];
    });
}

const GAP_STOPWORDS = new Set(
  "about after again also because been before being could does doing down each even every from have having here into just like many more most much only other over same should some such than that their them then there these they this those through under until very want were what when where which while will with would your yours".split(" ")
);

/** Fill-the-gap questions: one word is removed from a sentence of the text. */
export function gapQuestions(
  section: "listening" | "reading",
  lines: string[],
  size: number,
  rand: () => number = Math.random
): BankQuestion[] {
  const wordsOf = (s: string) => s.match(/(?<![\w'’-])[a-z]{4,}(?![\w'’-])/g)?.filter((w) => !GAP_STOPWORDS.has(w)) ?? [];
  const sentences = lines
    .map((l) => l.replace(/^[A-Z][\w .'-]{0,24}:\s+/, ""))
    .flatMap((l) => l.split(/(?<=[.!?])(?<!\b(?:Mr|Ms|Mrs|Dr)\.)\s+/))
    .filter((s) => s.split(/\s+/).length >= 4 && s.length <= 160);
  const pool = lines.flatMap(wordsOf);
  const out: BankQuestion[] = [];
  for (const sentence of shuffle([...new Set(sentences)], rand)) {
    if (out.length >= size) break;
    const inSentence = wordsOf(sentence);
    // The word must occur once, or the rest of the sentence would give it away.
    const answer = shuffle(inSentence, rand).find((w) => sentence.toLowerCase().split(w).length === 2);
    if (!answer) continue;
    const options = withDistractors(answer, pool.filter((w) => !inSentence.includes(w)), rand);
    if (!options) continue;
    const prompt = section === "listening" ? "Nghe và chọn từ còn thiếu" : "Chọn từ còn thiếu theo bài đọc";
    out.push(
      shuffleOptions(
        { section, content: `${prompt}:\n${sentence.replace(answer, "_____")}`, options, correctIndex: 0, explanation: sentence },
        rand
      )
    );
  }
  return out;
}

/**
 * Each bank question belongs either to the short check of its section or to
 * the unit test, so the check does not give away the test.
 */
export function splitBank<T extends BankQuestion>(bank: readonly T[], section: UnitSection): { check: T[]; test: T[] } {
  const own = bank.filter((q) => q.section === section);
  // Vocabulary checks are generated from the word list instead.
  const wanted = section === "vocab" ? 0 : section === "grammar" ? CHECK_SIZE.grammar : 2;
  const n = Math.max(0, Math.min(wanted, own.length - UNIT_QUESTIONS_PER_SECTION));
  return { check: own.slice(0, n), test: own.slice(n) };
}

/** The short check of one section; empty when there is nothing to ask. */
export function drawCheck(
  bank: readonly BankQuestion[],
  material: TestMaterial,
  section: UnitSection,
  rand: () => number = Math.random
): BankQuestion[] {
  const size = CHECK_SIZE[section];
  if (section === "vocab") return vocabQuestions(material.vocab, size, rand);
  const own = shuffle(splitBank(bank, section).check, rand).map((q) => shuffleOptions(q, rand));
  if (section === "grammar") return own;
  const lines = section === "listening" ? material.transcript : material.paragraphs;
  return [...gapQuestions(section, lines, size - own.length, rand), ...own];
}

/** Unit test, ordered by section. A retake may also draw the check's questions. */
export function drawUnitTest(bank: readonly BankQuestion[], retake: boolean, rand: () => number = Math.random): BankQuestion[] {
  return UNIT_SECTIONS.flatMap((section) =>
    shuffle(retake ? bank.filter((q) => q.section === section) : splitBank(bank, section).test, rand)
      .slice(0, UNIT_QUESTIONS_PER_SECTION)
      .map((q) => shuffleOptions(q, rand))
  );
}

/** Level exam: a few whole texts with their questions, the rest grammar and vocabulary. */
export function drawLevelTest(
  units: readonly { id: string; questions: readonly BankQuestion[] }[],
  rand: () => number = Math.random
): BankQuestion[] {
  const texts = (section: UnitSection, used: string[]) => {
    const all = shuffle(units, rand).filter((u) => u.questions.some((q) => q.section === section));
    // Prefer units not used yet, so the listening and reading topics differ.
    return [...all.filter((u) => !used.includes(u.id)), ...all.filter((u) => used.includes(u.id))].slice(0, LEVEL_TEXTS);
  };
  const ask = (section: UnitSection, from: ReturnType<typeof texts>) =>
    from.flatMap((u) =>
      shuffle(u.questions.filter((q) => q.section === section), rand)
        .slice(0, QUESTIONS_PER_TEXT)
        .map((q) => shuffleOptions({ ...q, unitId: u.id }, rand))
    );
  const listenUnits = texts("listening", []);
  const listening = ask("listening", listenUnits);
  const reading = ask("reading", texts("reading", listenUnits.map((u) => u.id)));
  const language = drawQuestions(
    units.flatMap((u) => u.questions.filter((q) => q.section === "grammar" || q.section === "vocab")),
    LEVEL_QUIZ_SIZE - listening.length - reading.length,
    rand
  );
  return [
    ...language.filter((q) => q.section === "grammar"),
    ...language.filter((q) => q.section === "vocab"),
    ...listening,
    ...reading,
  ];
}

export type QuestionGroup = { section: string; unitId?: string; indexes: number[] };

/** Group a quiz into parts: one per section, and one per listening/reading text. */
export function groupQuestions(questions: readonly { section: string; unitId?: string | null }[]): QuestionGroup[] {
  const groups = new Map<string, QuestionGroup>();
  questions.forEach((q, i) => {
    const key = `${q.section}:${q.unitId ?? ""}`;
    const group = groups.get(key) ?? { section: q.section, ...(q.unitId ? { unitId: q.unitId } : {}), indexes: [] };
    group.indexes.push(i);
    groups.set(key, group);
  });
  const order = (g: QuestionGroup) => (UNIT_SECTIONS as readonly string[]).indexOf(g.section);
  return [...groups.values()].sort((a, b) => order(a) - order(b));
}
