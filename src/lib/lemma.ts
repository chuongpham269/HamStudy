// Word normalisation and lemmatisation, shared by lookups and import scripts.
import lemmatizer from "wink-lemmatizer";

const WORD_RE = /^[a-z]+(?:['-][a-z]+)*$/;

/**
 * Lowercase, unify apostrophes, strip surrounding punctuation and a trailing
 * possessive 's. Returns null if what's left is not a single English word.
 */
export function normalizeWord(raw: string): string | null {
  let w = raw
    .toLowerCase()
    .replace(/[’‘`]/g, "'")
    .trim()
    .replace(/^[^a-z]+|[^a-z]+$/g, "");
  w = w.replace(/'s$/, "");
  if (!w || w.length > 50 || !WORD_RE.test(w)) return null;
  return w;
}

/** Base form, preferring verb, then noun, then adjective lemmas. */
export function lemmatize(word: string): string {
  for (const fn of [lemmatizer.verb, lemmatizer.noun, lemmatizer.adjective]) {
    const lemma = fn(word);
    if (lemma && lemma !== word) return lemma;
  }
  return word;
}
