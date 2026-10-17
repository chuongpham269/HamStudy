import { NextResponse } from "next/server";
import { hashPassword, startSession } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { forbiddenOrigin, getClientIp, isSameOrigin, jsonError, zodFieldErrors } from "@/lib/http";
import { rateLimit } from "@/lib/ratelimit";
import { MSG, registerSchema } from "@/lib/validation/auth";
import { User } from "@/models";

export async function POST(req: Request) {
  if (!isSameOrigin(req)) return forbiddenOrigin();

  const limit = await rateLimit(`register:${getClientIp(req)}`, 10, 15 * 60 * 1000);
  if (!limit.ok) {
    return jsonError(429, MSG.tooManyRequests, undefined, {
      "Retry-After": String(limit.retryAfterSec),
    });
  }

  const parsed = registerSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    const fieldErrors = zodFieldErrors(parsed.error);
    return jsonError(400, Object.values(fieldErrors)[0], fieldErrors);
  }
  const { fullName, email, password } = parsed.data;

  await connectDB();
  if (await User.exists({ email })) {
    return jsonError(409, MSG.emailTaken, { email: MSG.emailTaken });
  }

  try {
    const user = await User.create({
      fullName,
      email,
      passwordHash: await hashPassword(password),
      role: "STUDENT",
      status: "ACTIVE",
    });
    await startSession(String(user._id), "STUDENT");
    return NextResponse.json(
      { user: { id: String(user._id), email: user.email, fullName: user.fullName, role: user.role } },
      { status: 201 }
    );
  } catch (err) {
    // Concurrent sign-ups with the same email hit the unique index.
    if ((err as { code?: number }).code === 11000) {
      return jsonError(409, MSG.emailTaken, { email: MSG.emailTaken });
    }
    console.error("register failed", err);
    return jsonError(500, MSG.serverError);
  }
}
