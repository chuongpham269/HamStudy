import { describe, expect, it } from "vitest";
import { drawQuestions, levelExamOpen, passed, placementLevel, shuffleOptions, unitStates, type PathLevel, type UnitRef } from "./path";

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

  it("waives levels below the placement level", () => {
    expect([...unitStates(units, progress("A2")).values()]).toEqual(["review", "review", "open"]);
  });
});

describe("levelExamOpen", () => {
  it("needs every unit of the level", () => {
    expect(levelExamOpen("A1", units, progress("A1", ["a1-1"]))).toBe(false);
    expect(levelExamOpen("A1", units, progress("A1", ["a1-1", "a1-2"]))).toBe(true);
    expect(levelExamOpen("A1", units, progress("A2"))).toBe(false);
    expect(levelExamOpen("A2", units, progress("A1", ["a2-1"]))).toBe(false);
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
