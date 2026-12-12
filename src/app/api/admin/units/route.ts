import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/admin";
import { createUnit, UnitAdminError } from "@/lib/admin-units";
import { forbiddenOrigin, isSameOrigin, jsonError } from "@/lib/http";
import { unitInputSchema } from "@/lib/validation/unit";

export async function POST(req: Request) {
  if (!isSameOrigin(req)) return forbiddenOrigin();
  const auth = await requireAdminApi();
  if ("response" in auth) return auth.response;
  const parsed = unitInputSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return jsonError(400, parsed.error.issues[0]?.message ?? "Dữ liệu không hợp lệ.");
  try {
    return NextResponse.json({ id: await createUnit(parsed.data) }, { status: 201 });
  } catch (err) {
    if (err instanceof UnitAdminError) return jsonError(409, err.message);
    throw err;
  }
}
