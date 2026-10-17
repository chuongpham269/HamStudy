import { NextResponse, type NextRequest } from "next/server";
import { rotateSession } from "@/lib/auth";
import { forbiddenOrigin, isSameOrigin, jsonError, safeNext } from "@/lib/http";

// Used by client code when an API call returns 401.
export async function POST(req: NextRequest) {
  if (!isSameOrigin(req)) return forbiddenOrigin();
  const ok = await rotateSession();
  if (!ok) return jsonError(401, "Phiên đăng nhập đã hết hạn.");
  return NextResponse.json({ ok: true });
}

// Used by middleware: rotate tokens, then send the user back to `next`.
export async function GET(req: NextRequest) {
  const next = safeNext(req.nextUrl.searchParams.get("next"));
  const ok = await rotateSession();
  const target = ok ? next : `/login?next=${encodeURIComponent(next)}`;
  return NextResponse.redirect(new URL(target, req.url));
}
