import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/admin";
import { savePlacementBank } from "@/lib/admin-units";
import { forbiddenOrigin, isSameOrigin, jsonError } from "@/lib/http";
import { placementInputSchema } from "@/lib/validation/unit";

/** Replace the placement test question bank. */
export async function PUT(req: Request) {
  if (!isSameOrigin(req)) return forbiddenOrigin();
  const auth = await requireAdminApi();
  if ("response" in auth) return auth.response;
  const parsed = placementInputSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return jsonError(400, parsed.error.issues[0]?.message ?? "Dữ liệu không hợp lệ.");
  await savePlacementBank(parsed.data.questions);
  return NextResponse.json({ ok: true });
}
