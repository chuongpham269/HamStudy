import { isValidObjectId } from "mongoose";
import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/admin";
import { deleteUnit, UnitAdminError, updateUnit } from "@/lib/admin-units";
import { forbiddenOrigin, isSameOrigin, jsonError } from "@/lib/http";
import { unitInputSchema } from "@/lib/validation/unit";

export async function PUT(req: Request, ctx: RouteContext<"/api/admin/units/[id]">) {
  if (!isSameOrigin(req)) return forbiddenOrigin();
  const auth = await requireAdminApi();
  if ("response" in auth) return auth.response;
  const { id } = await ctx.params;
  if (!isValidObjectId(id)) return jsonError(404, "Không tìm thấy Unit.");
  const parsed = unitInputSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return jsonError(400, parsed.error.issues[0]?.message ?? "Dữ liệu không hợp lệ.");
  try {
    if (!(await updateUnit(id, parsed.data))) return jsonError(404, "Không tìm thấy Unit.");
    return NextResponse.json({ ok: true });
  } catch (err) {
    if (err instanceof UnitAdminError) return jsonError(409, err.message);
    throw err;
  }
}

export async function DELETE(req: Request, ctx: RouteContext<"/api/admin/units/[id]">) {
  if (!isSameOrigin(req)) return forbiddenOrigin();
  const auth = await requireAdminApi();
  if ("response" in auth) return auth.response;
  const { id } = await ctx.params;
  if (!isValidObjectId(id) || !(await deleteUnit(id))) return jsonError(404, "Không tìm thấy Unit.");
  return NextResponse.json({ ok: true });
}
