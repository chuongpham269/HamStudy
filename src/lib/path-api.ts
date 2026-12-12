// Shared wrapper for the learning path API routes: same-origin + sign-in check,
// zod validation and PathError mapping.
import { NextResponse } from "next/server";
import type { ZodType } from "zod";
import { getCurrentUser, type CurrentUser } from "@/lib/auth";
import { forbiddenOrigin, isSameOrigin, jsonError } from "@/lib/http";
import { PathError } from "@/lib/path-store";
import { rateLimit } from "@/lib/ratelimit";
import { MSG } from "@/lib/validation/auth";

export async function pathRoute<T>(
  req: Request,
  schema: ZodType<T> | null,
  handler: (user: CurrentUser, input: T) => Promise<unknown>
) {
  if (!isSameOrigin(req)) return forbiddenOrigin();
  const user = await getCurrentUser();
  if (!user) return jsonError(401, "Bạn chưa đăng nhập.");
  const limit = await rateLimit(`path:${user.id}`, 60, 60 * 1000);
  if (!limit.ok) return jsonError(429, MSG.tooManyRequests);

  let input = undefined as T;
  if (schema) {
    const parsed = schema.safeParse(await req.json().catch(() => null));
    if (!parsed.success) return jsonError(400, parsed.error.issues[0]?.message ?? "Dữ liệu không hợp lệ.");
    input = parsed.data;
  }
  try {
    return NextResponse.json((await handler(user, input)) ?? { ok: true });
  } catch (err) {
    if (err instanceof PathError) return jsonError(err.status, err.message);
    console.error("path api failed", err);
    return jsonError(500, MSG.serverError);
  }
}
