import { describe, expect, it } from "vitest";
import { drawCheck, drawLevelTest, drawQuestions, drawUnitTest, groupQuestions, levelExamOpen, levelExamReady, passed, placementLevel, shuffleOptions, unitStates, type PathLevel, type UnitRef } from "./path";

const units: UnitRef[] = [
  { id: "a1-1", level: "A1", order: 1 },
  { id: "a1-2", level: "A1", order: 2 },
  { id: "a2-1", level: "A2", order: 1 },
];
const progress = (startLevel: PathLevel, u: string[] = [], l: PathLevel[] = []) => ({
  startLevel,
  passedUnits: new Set(u),
  passedLevels: new Set(l),
});

describe("unitStates", () => {
  it("opens one unit at a time", () => {
    expect([...unitStates(units, progress("A1")).values()]).toEqual(["open", "locked", "locked"]);
    expect([...unitStates(units, progress("A1", ["a1-1"])).values()]).toEqual(["passed", "open", "locked"]);
  });

  it("keeps the next level locked until the level exam is passed", () => {
    expect(unitStates(units, progress("A1", ["a1-1", "a1-2"])).get("a2-1")).toBe("locked");
    expect(unitStates(units, progress("A1", ["a1-1", "a1-2"], ["A1"])).get("a2-1")).toBe("open");
  });

  it("unlocks every unit up to a passed exam and the next level's first unit", () => {
    const more: UnitRef[] = [...units, { id: "a2-2", level: "A2", order: 2 }, { id: "b1-1", level: "B1", order: 1 }, { id: "b1-2", level: "B1", order: 2 }];
    // A1 exam taken early, then the A2 exam without ever passing the A1 one.
    expect([...unitStates(more, progress("A1", ["a1-1"], ["A1"])).values()]).toEqual(["passed", "review", "open", "locked", "locked", "locked"]);
    expect([...unitStates(more, progress("A1", ["a1-1"], ["A2"])).values()]).toEqual(["passed", "review", "review", "review", "open", "locked"]);
  });

  it("waives levels below the placement level", () => {
    expect([...unitStates(units, progress("A2")).values()]).toEqual(["review", "review", "open"]);
  });
});

describe("levelExamOpen", () => {
  it("is open for every level not done yet", () => {
    expect(levelExamOpen("A1", units, progress("A1"))).toBe(true);
    expect(levelExamOpen("A2", units, progress("A1"))).toBe(true);
    expect(levelExamOpen("A1", units, progress("A2"))).toBe(false);
    expect(levelExamOpen("A1", units, progress("A1", [], ["A2"]))).toBe(false);
    expect(levelExamOpen("B1", units, progress("A1"))).toBe(false); // no units
  });

  it("is the next step once the current level's units are passed", () => {
    expect(levelExamReady("A1", units, progress("A1", ["a1-1"]))).toBe(false);
    expect(levelExamReady("A1", units, progress("A1", ["a1-1", "a1-2"]))).toBe(true);
    expect(levelExamReady("A2", units, progress("A1", ["a2-1"]))).toBe(false);
  });
});

describe("scoring", () => {
  it("passes at 70%", () => {
    expect(passed(8, 12)).toBe(false);
    expect(passed(9, 12)).toBe(true);
    expect(passed(0, 0)).toBe(false);
  });

  it("places at the first level not mastered", () => {
    expect(placementLevel({})).toBe("A1");
    expect(placementLevel({ A1: 6, A2: 4, B1: 3, B2: 6 })).toBe("B1");
    expect(placementLevel({ A1: 6, A2: 6, B1: 6, B2: 6, C1: 6 })).toBe("C2");
    expect(placementLevel({ A1: 6, A2: 6, B1: 6, B2: 6, C1: 6, C2: 6 })).toBe("C2");
  });
});

describe("drawing questions", () => {
  const bank = ["grammar", "vocab"].flatMap((section) =>
    Array.from({ length: 10 }, (_, i) => ({ section, content: `${section}${i}`, options: ["a", "b", "c", "d"], correctIndex: 2 }))
  );

  it("balances sections without repeats", () => {
    const drawn = drawQuestions(bank, 12);
    expect(new Set(drawn.map((q) => q.content)).size).toBe(12);
    expect(drawn.filter((q) => q.section === "grammar")).toHaveLength(6);
  });

  it("keeps the right answer after shuffling options", () => {
    for (let i = 0; i < 20; i++) {
      const q = shuffleOptions(bank[0]);
      expect(q.options[q.correctIndex]).toBe("c");
    }
  });
});

describe("unit checks and tests", () => {
  const bank = (["grammar", "vocab", "listening", "reading"] as const).flatMap((section) =>
    Array.from({ length: { grammar: 8, vocab: 5, listening: 7, reading: 7 }[section] }, (_, i) => ({
      section,
      content: `${section}${i}`,
      options: ["a", "b", "c", "d"],
      correctIndex: 1,
    }))
  );
  const lines = ["Anna: The small village market opens every morning.", "Tom: Farmers bring fresh tomatoes and potatoes there."];
  const material = {
    vocab: Array.from({ length: 6 }, (_, i) => ({ term: `w${i}`, meaningVi: `n${i}` })),
    transcript: lines,
    paragraphs: lines,
  };

  it("never asks a check question again in the first unit test", () => {
    const test = new Set(drawUnitTest(bank, false).map((q) => q.content));
    expect(test.size).toBe(20);
    for (const s of ["grammar", "listening", "reading"] as const) {
      const check = drawCheck(bank, material, s);
      expect(check).toHaveLength(3);
      for (const q of check) expect(test.has(q.content)).toBe(false);
    }
  });

  it("builds checks whose key is correct", () => {
    for (let i = 0; i < 20; i++) {
      const vocab = drawCheck(bank, material, "vocab");
      expect(vocab).toHaveLength(5);
      for (const q of vocab) expect(q.options[q.correctIndex].slice(1)).toBe(q.content.match(/[wn](\d)"/)![1]);
      const gap = drawCheck(bank, material, "listening").find((q) => q.content.includes("_____"))!;
      const sentence = gap.content.split("\n")[1].replace("_____", gap.options[gap.correctIndex]);
      expect(lines.some((l) => l.endsWith(sentence))).toBe(true);
      expect(new Set(gap.options).size).toBe(4);
    }
  });

  it("splits a level exam into whole texts", () => {
    const levelUnits = Array.from({ length: 6 }, (_, u) => ({
      id: `u${u}`,
      questions: bank.map((q) => ({ ...q, content: `${u}${q.content}` })),
    }));
    const exam = drawLevelTest(levelUnits);
    expect(exam).toHaveLength(30);
    const parts = groupQuestions(exam);
    expect(parts.map((p) => p.section)).toEqual(["grammar", "vocab", "listening", "listening", "reading", "reading"]);
    expect(parts.slice(2).every((p) => p.unitId && p.indexes.length === 5)).toBe(true);
  });
});
