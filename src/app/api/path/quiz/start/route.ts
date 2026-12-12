import { pathRoute } from "@/lib/path-api";
import { startQuiz } from "@/lib/path-store";
import { startQuizSchema } from "@/lib/validation/path";

/** Start (or resume) a placement, unit or level quiz. Answer keys are never sent. */
export async function POST(req: Request) {
  return pathRoute(req, startQuizSchema, (user, input) =>
    startQuiz(user.id, input.kind, input.kind === "PLACEMENT" ? "placement" : input.target)
  );
}
