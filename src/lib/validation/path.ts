import { isValidObjectId } from "mongoose";
import { z } from "zod";
import { PATH_LEVELS, UNIT_SECTIONS } from "@/lib/path";

export const startQuizSchema = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("PLACEMENT") }),
  z.object({
    kind: z.literal("SECTION"),
    target: z.string().refine((v) => {
      const [id, section, ...rest] = v.split(":");
      return !rest.length && isValidObjectId(id) && (UNIT_SECTIONS as readonly string[]).includes(section);
    }, "Phần học không hợp lệ."),
  }),
  z.object({ kind: z.literal("UNIT"), target: z.string().refine(isValidObjectId, "Bài học không hợp lệ.") }),
  z.object({ kind: z.literal("LEVEL"), target: z.enum(PATH_LEVELS, { error: "Cấp độ không hợp lệ." }) }),
]);

export const submitQuizSchema = z.object({
  quizId: z.string().refine(isValidObjectId, "Bài làm không hợp lệ."),
  answers: z.array(z.number().int().min(0).max(3).nullable()).max(100),
});

export const sectionSchema = z.object({ section: z.enum(UNIT_SECTIONS, { error: "Phần học không hợp lệ." }) });
