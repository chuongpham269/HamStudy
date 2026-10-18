import { z } from "zod";
import { LEVELS } from "@/lib/validation/profile";

export const LESSON_TYPES = ["VIDEO", "STORY", "READING", "GRAMMAR"] as const;

export const courseSchema = z.object({
  title: z.string().trim().min(1, { error: "Vui lòng nhập tên khóa học." }).max(150, { error: "Tên tối đa 150 ký tự." }),
  description: z.string().trim().max(2000, { error: "Mô tả tối đa 2000 ký tự." }),
  level: z.enum(LEVELS, { error: "Vui lòng chọn trình độ." }),
});

export const lessonSchema = z.object({
  title: z.string().trim().min(1, { error: "Vui lòng nhập tên bài học." }).max(150, { error: "Tên tối đa 150 ký tự." }),
  lessonType: z.enum(LESSON_TYPES, { error: "Vui lòng chọn loại bài học." }),
  order: z
    .number({ error: "Thứ tự phải là số." })
    .int({ error: "Thứ tự phải là số nguyên." })
    .min(0, { error: "Thứ tự từ 0 đến 9999." })
    .max(9999, { error: "Thứ tự từ 0 đến 9999." }),
  content: z.string().max(50_000, { error: "Nội dung tối đa 50.000 ký tự." }),
});

export const examMetaSchema = z.object({
  title: z.string().trim().min(1, { error: "Vui lòng nhập tên đề thi." }).max(200, { error: "Tên tối đa 200 ký tự." }),
  type: z.enum(["IELTS", "TOEIC", "QUIZ"], { error: "Vui lòng chọn dạng đề." }),
  skill: z.enum(["LISTENING", "READING", "GRAMMAR"], { error: "Vui lòng chọn kỹ năng." }),
  durationMin: z
    .number({ error: "Thời gian phải là số." })
    .int({ error: "Thời gian phải là số nguyên." })
    .min(1, { error: "Thời gian từ 1 đến 300 phút." })
    .max(300, { error: "Thời gian từ 1 đến 300 phút." }),
});
export type ExamMeta = z.infer<typeof examMetaSchema>;

export type CourseInput = z.infer<typeof courseSchema>;
export type LessonInput = z.infer<typeof lessonSchema>;

export const userActionSchema = z.discriminatedUnion(
  "action",
  [
    z.object({ action: z.literal("lock") }),
    z.object({ action: z.literal("unlock") }),
    z.object({ action: z.literal("setRole"), role: z.enum(["STUDENT", "ADMIN"], { error: "Vai trò không hợp lệ." }) }),
  ],
  { error: "Thao tác không hợp lệ." }
);
export type UserAction = z.infer<typeof userActionSchema>;

export const userListQuerySchema = z.object({
  q: z.string().trim().max(100).catch(""),
  page: z.coerce.number().int().min(1).max(10_000).catch(1),
});

export const wordReviewSchema = z
  .object({
    meaningVi: z
      .string()
      .trim()
      .min(1, { error: "Vui lòng nhập nghĩa tiếng Việt." })
      .max(500, { error: "Nghĩa tối đa 500 ký tự." })
      .optional(),
    verified: z.literal(true).optional(),
  })
  .refine((v) => v.meaningVi !== undefined || v.verified, { error: "Không có thay đổi nào." });
export type WordReview = z.infer<typeof wordReviewSchema>;
