import { z } from "zod";

export const MSG = {
  emailTaken: "Email này đã được sử dụng. Vui lòng dùng Email khác.",
  passwordMismatch: "Mật khẩu xác nhận không trùng khớp.",
  passwordWeak: "Mật khẩu phải có ít nhất 8 ký tự, bao gồm chữ hoa và số.",
  invalidCredentials: "Email hoặc mật khẩu không đúng.",
  locked: "Tài khoản của bạn đã bị khóa. Vui lòng liên hệ quản trị viên.",
  tooManyRequests: "Bạn thao tác quá nhiều lần. Vui lòng thử lại sau ít phút.",
  serverError: "Đã có lỗi xảy ra. Vui lòng thử lại.",
} as const;

const email = z
  .string()
  .trim()
  .toLowerCase()
  .pipe(z.email({ error: "Email không hợp lệ." }));

export const registerSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(1, { error: "Vui lòng nhập họ tên." })
      .max(100, { error: "Họ tên tối đa 100 ký tự." }),
    email,
    // bcrypt only uses the first 72 bytes.
    password: z
      .string()
      .max(72, { error: "Mật khẩu tối đa 72 ký tự." })
      .regex(/^(?=.*[A-Z])(?=.*\d).{8,}$/, { error: MSG.passwordWeak }),
    confirmPassword: z.string(),
  })
  .refine((d) => d.password === d.confirmPassword, {
    error: MSG.passwordMismatch,
    path: ["confirmPassword"],
  });

export const loginSchema = z.object({
  email,
  password: z.string().min(1, { error: "Vui lòng nhập mật khẩu." }).max(200),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
