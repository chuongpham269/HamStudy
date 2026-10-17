import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/admin";
import { createExam, listExamsAdmin } from "@/lib/admin-exams";
import { forbiddenOrigin, isSameOrigin, jsonError, zodFieldErrors } from "@/lib/http";
import { examMetaSchema } from "@/lib/validation/admin";

export async function GET() {
  const auth = await requireAdminApi();
  if ("response" in auth) return auth.response;
  return NextResponse.json({ exams: await listExamsAdmin() });
}

export async function POST(req: Request) {
  if (!isSameOrigin(req)) return forbiddenOrigin();
  const auth = await requireAdminApi();
  if ("response" in auth) return auth.response;

  const parsed = examMetaSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    const fieldErrors = zodFieldErrors(parsed.error);
    return jsonError(400, Object.values(fieldErrors)[0], fieldErrors);
  }
  return NextResponse.json({ id: await createExam(parsed.data) }, { status: 201 });
}
