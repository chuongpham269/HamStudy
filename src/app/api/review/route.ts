import { isValidObjectId } from "mongoose";
import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { getDeck } from "@/lib/flashcards";
import { forbiddenOrigin, isSameOrigin, jsonError } from "@/lib/http";
import { rateLimit } from "@/lib/ratelimit";
import { reviewCard } from "@/lib/srs";
import { addDailyStat } from "@/lib/stats";
import { MSG } from "@/lib/validation/auth";
import { Card } from "@/models";

const SESSION_SIZE = 20;

/** Up to 20 due cards of one deck, oldest due first (uses the userId+deckId+fsrs.due index). */
export async function GET(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return jsonError(401, "Bạn chưa đăng nhập.");

  const deckId = req.nextUrl.searchParams.get("deckId") ?? "";
  if (!isValidObjectId(deckId)) return jsonError(400, "Deck không hợp lệ.");
  const deck = await getDeck(user.id, deckId);
  if (!deck) return jsonError(404, "Không tìm thấy deck.");

  await connectDB();
  const cards = await Card.find({ userId: user.id, deckId: deck.id, "fsrs.due": { $lte: new Date() } })
    .sort({ "fsrs.due": 1 })
    .limit(SESSION_SIZE)
    .select("headword snapshot contextSentence")
    .lean();

  return NextResponse.json({
    deck: { id: deck.id, name: deck.name },
    cards: cards.map((c) => ({
      id: String(c._id),
      headword: c.headword,
      ipa: c.snapshot?.ipa ?? undefined,
      pos: c.snapshot?.pos ?? undefined,
      meaningVi: c.snapshot?.meaningVi ?? undefined,
      audioUrl: c.snapshot?.audioUrl ?? undefined,
      example: c.contextSentence ?? undefined,
    })),
  });
}

const reviewSchema = z.object({
  cardId: z.string().refine((v) => isValidObjectId(v)),
  grade: z.enum(["AGAIN", "GOOD"]),
});

/** Record one review result. */
export async function POST(req: Request) {
  if (!isSameOrigin(req)) return forbiddenOrigin();
  const user = await getCurrentUser();
  if (!user) return jsonError(401, "Bạn chưa đăng nhập.");

  const limit = await rateLimit(`review:${user.id}`, 120, 60 * 1000);
  if (!limit.ok) return jsonError(429, MSG.tooManyRequests);

  const parsed = reviewSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return jsonError(400, "Dữ liệu không hợp lệ.");
  const { cardId, grade } = parsed.data;

  await connectDB();
  const card = await Card.findOne({ _id: cardId, userId: user.id }).select("fsrs").lean();
  if (!card?.fsrs) return jsonError(404, "Không tìm thấy thẻ.");

  const { fsrs, status } = reviewCard(card.fsrs, grade);
  // Guard on reps so a double submit can't apply the same review twice.
  const res = await Card.updateOne(
    { _id: cardId, userId: user.id, "fsrs.reps": card.fsrs.reps ?? 0 },
    { $set: { fsrs, status } }
  );
  if (!res.modifiedCount) return jsonError(409, "Thẻ vừa được cập nhật ở nơi khác.");

  await addDailyStat(user.id, "reviewCount", 1);
  return NextResponse.json({ status, due: fsrs.due.toISOString() });
}
