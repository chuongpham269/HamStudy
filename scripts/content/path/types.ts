// Learning path content. A unit either reuses existing material (VOA
// listening/reading in seed-data, grammar lessons in ../grammar.ts, with their
// questions) or carries its own. Questions are written for this app.
import type { UnitSection } from "../../../src/lib/path";
import type { Question } from "../types";

export type Vocab = [term: string, meaningVi: string, example?: string];

export type PathUnitContent = {
  order: number;
  title: string;
  description: string;
  /** Own markdown, or the title of a lesson in ../grammar.ts (its questions come too). */
  grammar: { md: string; questions: Question[] } | { reuse: string };
  vocab: Vocab[];
  vocabQuestions: Question[];
  /** A VOA lesson slug from ../listening.ts, or a dialogue read aloud by the browser. */
  listening: { voa: string } | { title: string; lines: string[]; questions: Question[] };
  /** A VOA article slug from ../reading.ts, or an original text. */
  reading: { voa: string } | { title: string; paragraphs: string[]; questions: Question[] };
  /** Titles of existing writing prompts / speaking topics (../tasks.ts). */
  writing?: string;
  speaking?: string;
};

/** [question, right answer, three wrong answers, explanation] */
export type ExtraRow = [content: string, right: string, wrong1: string, wrong2: string, wrong3: string, explanation: string];

/** More questions per unit, keyed "<level>-<order>". */
export type ExtraQuestions = Record<string, Record<UnitSection, ExtraRow[]>>;
