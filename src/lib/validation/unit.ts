import { isValidObjectId } from "mongoose";
import { z } from "zod";
import { PATH_LEVELS, UNIT_SECTIONS } from "@/lib/path";

const text = (max: number) => z.string().trim().max(max, { error: `Tối đa ${max} ký tự.` });
// "" or null both mean "none".
const optionalId = z
  .string()
  .trim()
  .nullable()
  .refine((v) => !v || isValidObjectId(v), "Mã không hợp lệ.")
  .transform((v) => v || null);

export const bankQuestionInput = z.object({
  section: z.string().min(1),
  content: text(1000).min(1),
  options: z.array(text(300).min(1, "Lựa chọn không được để trống.")).length(4),
  correctIndex: z.number().int().min(0).max(3),
  explanation: text(1000).optional(),
  say: text(1000).optional(),
});

export const unitInputSchema = z.object({
  level: z.enum(PATH_LEVELS, { error: "Cấp độ không hợp lệ." }),
  order: z.number({ error: "Thứ tự phải là số." }).int().min(1).max(100),
  title: text(200).min(1, "Nhập tên Unit."),
  description: text(500),
  published: z.boolean(),
  grammar: text(20000),
  vocab: z.array(z.object({ term: text(100).min(1), meaningVi: text(300).min(1), example: text(500).optional() })).max(60),
  listening: z.object({
    title: text(200),
    audioUrl: text(1000),
    transcript: z.array(text(2000)).max(300),
    credit: text(1000),
  }),
  reading: z.object({ title: text(200), paragraphs: z.array(text(5000)).max(100), credit: text(1000) }),
  questions: z
    .array(bankQuestionInput.refine((q) => (UNIT_SECTIONS as readonly string[]).includes(q.section), "Phần câu hỏi không hợp lệ."))
    .max(200),
  writingPromptId: optionalId,
  speakingTopicId: optionalId,
});
export type UnitInput = z.infer<typeof unitInputSchema>;

export const placementInputSchema = z.object({
  questions: z
    .array(bankQuestionInput.refine((q) => (PATH_LEVELS as readonly string[]).includes(q.section), "Cấp độ câu hỏi không hợp lệ."))
    .max(300),
});
