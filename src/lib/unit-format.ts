// Plain-text formats for editing unit content in the admin (pure, no DB).
//
// Vocabulary, one word per line:   term | nghĩa | example (optional)
// Questions, blocks separated by a blank line:
//   [grammar] Question text            (section in brackets)
//   A) option
//   *B) correct option                 (exactly one starts with *)
//   C) option
//   D) option
//   > explanation (optional)
//   ~ text read aloud (optional, placement listening items)
import type { BankQuestion } from "@/lib/path";

export type VocabItem = { term: string; meaningVi: string; example?: string };

export function formatVocab(items: VocabItem[]): string {
  return items.map((v) => [v.term, v.meaningVi, v.example].filter(Boolean).join(" | ")).join("\n");
}

export function parseVocab(text: string): { items: VocabItem[]; errors: string[] } {
  const items: VocabItem[] = [];
  const errors: string[] = [];
  text.split(/\r?\n/).forEach((line, i) => {
    if (!line.trim()) return;
    const [term, meaningVi, ...rest] = line.split("|").map((s) => s.trim());
    if (!term || !meaningVi) errors.push(`Dòng ${i + 1}: cần "từ | nghĩa".`);
    else items.push({ term, meaningVi, ...(rest.join(" | ") ? { example: rest.join(" | ") } : {}) });
  });
  return { items, errors };
}

const LETTERS = ["A", "B", "C", "D"];

export function formatQuestions(questions: BankQuestion[]): string {
  return questions
    .map((q) =>
      [
        `[${q.section}] ${q.content}`,
        ...q.options.map((o, i) => `${i === q.correctIndex ? "*" : ""}${LETTERS[i]}) ${o}`),
        ...(q.explanation ? [`> ${q.explanation}`] : []),
        ...(q.say ? [`~ ${q.say}`] : []),
      ].join("\n")
    )
    .join("\n\n");
}

export function parseQuestions(text: string, sections: readonly string[]): { questions: BankQuestion[]; errors: string[] } {
  const questions: BankQuestion[] = [];
  const errors: string[] = [];
  const blocks = text.split(/\r?\n\s*\r?\n/).map((b) => b.trim()).filter(Boolean);
  blocks.forEach((block, n) => {
    const where = `Câu ${n + 1}`;
    const lines = block.split(/\r?\n/).map((l) => l.trim());
    const head = lines[0].match(/^\[([^\]]+)\]\s*([\s\S]+)$/);
    if (!head) return void errors.push(`${where}: dòng đầu phải dạng "[phần] nội dung câu hỏi".`);
    const section = head[1].trim();
    if (!sections.includes(section)) return void errors.push(`${where}: phần "${section}" không hợp lệ (${sections.join(", ")}).`);
    const options: string[] = [];
    let correctIndex = -1;
    let explanation: string | undefined;
    let say: string | undefined;
    const contentExtra: string[] = [];
    for (const line of lines.slice(1)) {
      const opt = line.match(/^(\*)?([A-D])\)\s*(.+)$/);
      if (opt) {
        if (opt[1]) correctIndex = options.length;
        options.push(opt[3].trim());
      } else if (line.startsWith(">")) explanation = line.slice(1).trim();
      else if (line.startsWith("~")) say = line.slice(1).trim();
      else if (!options.length) contentExtra.push(line);
      else return void errors.push(`${where}: dòng không hiểu được "${line}".`);
    }
    if (options.length !== 4) return void errors.push(`${where}: cần đúng 4 lựa chọn A–D.`);
    if (correctIndex < 0) return void errors.push(`${where}: đánh dấu đáp án đúng bằng dấu * ở đầu dòng.`);
    questions.push({
      section,
      content: [head[2].trim(), ...contentExtra].join("\n"),
      options,
      correctIndex,
      ...(explanation ? { explanation } : {}),
      ...(say ? { say } : {}),
    });
  });
  return { questions, errors };
}
