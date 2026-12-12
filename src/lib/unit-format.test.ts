import { describe, expect, it } from "vitest";
import { formatQuestions, formatVocab, parseQuestions, parseVocab } from "./unit-format";

describe("vocab format", () => {
  it("round-trips", () => {
    const items = [{ term: "weather", meaningVi: "thời tiết", example: "The weather is nice." }, { term: "cold", meaningVi: "lạnh" }];
    expect(parseVocab(formatVocab(items))).toEqual({ items, errors: [] });
  });
  it("reports lines without a meaning", () => {
    expect(parseVocab("hello\n").errors).toHaveLength(1);
  });
});

describe("question format", () => {
  const sections = ["grammar", "vocab"];
  const q = [
    { section: "grammar", content: "She ___ here.", options: ["live", "lives", "living", "lived"], correctIndex: 1, explanation: "Ngôi thứ ba số ít." },
    { section: "vocab", content: "Line 1\nLine 2", options: ["a", "b", "c", "d"], correctIndex: 0, say: "Hello" },
  ];
  it("round-trips", () => {
    expect(parseQuestions(formatQuestions(q), sections)).toEqual({ questions: q, errors: [] });
  });
  it("rejects missing answers and bad sections", () => {
    expect(parseQuestions("[grammar] x\nA) a\nB) b\nC) c\nD) d", sections).errors[0]).toMatch(/\*/);
    expect(parseQuestions("[music] x\n*A) a\nB) b\nC) c\nD) d", sections).errors[0]).toMatch(/không hợp lệ/);
  });
});
