// Learning path content. A unit either reuses existing material (VOA
// listening/reading in seed-data, grammar lessons in ../grammar.ts, with their
// questions) or carries its own. Questions are written for this app.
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
