import { pathRoute } from "@/lib/path-api";
import { createPath, PathError } from "@/lib/path-store";
import { connectDB } from "@/lib/db";
import { LearnerPath } from "@/models";

/** "Tôi mới bắt đầu": skip the placement test and start at A1. */
export async function POST(req: Request) {
  return pathRoute(req, null, async (user) => {
    await connectDB();
    if (await LearnerPath.exists({ userId: user.id })) throw new PathError(409, "Bạn đã có lộ trình rồi.");
    await createPath(user.id, "A1");
    return { startLevel: "A1" };
  });
}
