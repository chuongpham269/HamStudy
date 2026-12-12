import { pathRoute } from "@/lib/path-api";
import { completeSection } from "@/lib/path-store";
import { sectionSchema } from "@/lib/validation/path";

/** Mark one part of an unlocked unit as studied. */
export async function POST(req: Request, ctx: RouteContext<"/api/path/units/[id]/sections">) {
  const { id } = await ctx.params;
  return pathRoute(req, sectionSchema, (user, input) => completeSection(user.id, id, input.section));
}
