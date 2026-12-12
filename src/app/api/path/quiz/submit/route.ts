import { pathRoute } from "@/lib/path-api";
import { submitQuiz } from "@/lib/path-store";
import { submitQuizSchema } from "@/lib/validation/path";

/** Grade a quiz on the server and apply it to the learner's path. */
export async function POST(req: Request) {
  return pathRoute(req, submitQuizSchema, (user, input) => submitQuiz(user.id, input.quizId, input.answers));
}
