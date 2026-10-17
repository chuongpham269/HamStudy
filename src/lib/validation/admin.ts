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

export type CourseInput = z.infer<typeof courseSchema>;
export type LessonInput = z.infer<typeof lessonSchema>;
