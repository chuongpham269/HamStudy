import { isValidObjectId } from "mongoose";
import { z } from "zod";

const objectId = (message: string) => z.string().refine((v) => isValidObjectId(v), { error: message });

export const deckNameSchema = z.object({
  // NFC so visually identical Vietnamese names (NFC vs NFD input) can't
  // bypass the unique (userId, name) index.
  name: z
    .string()
    .transform((v) => v.normalize("NFC").replace(/\s+/g, " ").trim())
    .pipe(
      z
        .string()
        .min(1, { error: "Vui lòng nhập tên deck." })
        .max(60, { error: "Tên deck tối đa 60 ký tự." })
    ),
});

export const createCardSchema = z.object({
  headword: z.string().trim().min(1).max(64),
  deckId: objectId("Deck không hợp lệ."),
  contextSentence: z.string().trim().max(500).optional(),
  sourceLessonId: objectId("Bài học không hợp lệ.").optional(),
});

export const moveCardSchema = z.object({
  deckId: objectId("Deck không hợp lệ."),
});
