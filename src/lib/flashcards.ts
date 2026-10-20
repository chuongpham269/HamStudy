// Deck and card data access. Every function is scoped to the given userId so
// callers can't touch another user's data.
import { isValidObjectId, Types } from "mongoose";
import { createEmptyCard } from "ts-fsrs";
import { connectDB } from "@/lib/db";
import { lemmatize, normalizeWord } from "@/lib/lemma";
import { vnDate } from "@/lib/stats";
import { Card, Deck, Word } from "@/models";

export const MSG_DUPLICATE_CARD = "Từ này đã có trong deck";
export const MSG_DUPLICATE_DECK = "Tên deck đã tồn tại";

export class FlashcardError extends Error {
  constructor(
    public status: number,
    message: string
  ) {
    super(message);
  }
}

const isDuplicate = (err: unknown) => (err as { code?: number }).code === 11000;

/** End of the current day in Asia/Ho_Chi_Minh (UTC+7, no DST). */
export function endOfTodayVN(): Date {
  return new Date(`${vnDate()}T23:59:59.999+07:00`);
}

// ---------- decks ----------

export type DeckSummary = { id: string; name: string; cardCount: number; dueToday: number };

export async function listDecks(userId: string): Promise<DeckSummary[]> {
  await connectDB();
  const uid = new Types.ObjectId(userId);
  const [decks, due] = await Promise.all([
    Deck.find({ userId: uid }).select("name cardCount").sort({ createdAt: 1 }).lean(),
    Card.aggregate<{ _id: Types.ObjectId; count: number }>([
      { $match: { userId: uid, "fsrs.due": { $lte: endOfTodayVN() } } },
      { $group: { _id: "$deckId", count: { $sum: 1 } } },
    ]),
  ]);
  const dueByDeck = new Map(due.map((d) => [String(d._id), d.count]));
  return decks.map((d) => ({
    id: String(d._id),
    name: d.name,
    cardCount: d.cardCount ?? 0,
    dueToday: dueByDeck.get(String(d._id)) ?? 0,
  }));
}

async function findOwnDeck(userId: string, deckId: string) {
  if (!isValidObjectId(deckId)) return null;
  return Deck.findOne({ _id: deckId, userId }).select("name cardCount").lean();
}

export async function getDeck(userId: string, deckId: string) {
  await connectDB();
  const deck = await findOwnDeck(userId, deckId);
  return deck ? { id: String(deck._id), name: deck.name, cardCount: deck.cardCount ?? 0 } : null;
}

export async function createDeck(userId: string, name: string) {
  await connectDB();
  try {
    const deck = await Deck.create({ userId, name });
    return { id: String(deck._id), name: deck.name, cardCount: 0, dueToday: 0 };
  } catch (err) {
    if (isDuplicate(err)) throw new FlashcardError(409, MSG_DUPLICATE_DECK);
    throw err;
  }
}

export async function renameDeck(userId: string, deckId: string, name: string) {
  await connectDB();
  if (!isValidObjectId(deckId)) throw new FlashcardError(404, "Không tìm thấy deck.");
  try {
    const res = await Deck.updateOne({ _id: deckId, userId }, { $set: { name } });
    if (!res.matchedCount) throw new FlashcardError(404, "Không tìm thấy deck.");
  } catch (err) {
    if (isDuplicate(err)) throw new FlashcardError(409, MSG_DUPLICATE_DECK);
    throw err;
  }
}

/** Delete a deck and all of its cards. */
export async function deleteDeck(userId: string, deckId: string) {
  await connectDB();
  const deck = await findOwnDeck(userId, deckId);
  if (!deck) throw new FlashcardError(404, "Không tìm thấy deck.");
  await Card.deleteMany({ userId, deckId: deck._id });
  await Deck.deleteOne({ _id: deck._id, userId });
}

// ---------- cards ----------

export type CardItem = {
  id: string;
  headword: string;
  ipa?: string;
  pos?: string;
  meaningVi?: string;
  contextSentence?: string;
  status: string;
  due: string;
};

export async function listCards(userId: string, deckId: string): Promise<CardItem[]> {
  await connectDB();
  if (!isValidObjectId(deckId)) return [];
  const cards = await Card.find({ userId, deckId })
    .select("headword snapshot contextSentence status fsrs.due")
    .sort({ createdAt: -1 })
    .lean();
  return cards.map((c) => ({
    id: String(c._id),
    headword: c.headword,
    ipa: c.snapshot?.ipa ?? undefined,
    pos: c.snapshot?.pos ?? undefined,
    meaningVi: c.snapshot?.meaningVi ?? undefined,
    contextSentence: c.contextSentence ?? undefined,
    status: c.status ?? "NEW",
    due: (c.fsrs?.due ?? new Date()).toISOString(),
  }));
}

export async function createCard(
  userId: string,
  input: { headword: string; deckId: string; contextSentence?: string; sourceLessonId?: string }
) {
  await connectDB();
  const headword = normalizeWord(input.headword);
  if (!headword) throw new FlashcardError(400, "Từ không hợp lệ.");
  const deck = await findOwnDeck(userId, input.deckId);
  if (!deck) throw new FlashcardError(404, "Không tìm thấy deck.");

  // Snapshot dictionary data so later dictionary edits don't change the card.
  const word =
    (await Word.findOne({ headword }).select("ipa pos meaningVi example audioUrl").lean()) ??
    (await Word.findOne({ forms: headword }).select("ipa pos meaningVi example audioUrl").lean()) ??
    (await Word.findOne({ headword: lemmatize(headword) }).select("ipa pos meaningVi example audioUrl").lean());

  const empty = createEmptyCard(new Date());
  try {
    const card = await Card.create({
      userId,
      deckId: deck._id,
      headword,
      snapshot: {
        ipa: word?.ipa ?? undefined,
        pos: word?.pos ?? undefined,
        meaningVi: word?.meaningVi ?? undefined,
        example: word?.example ?? undefined,
        audioUrl: word?.audioUrl ?? undefined,
      },
      contextSentence: input.contextSentence || undefined,
      sourceLessonId: input.sourceLessonId || undefined,
      fsrs: {
        due: empty.due,
        stability: empty.stability,
        difficulty: empty.difficulty,
        reps: empty.reps,
        lapses: empty.lapses,
        state: empty.state,
        elapsedDays: empty.elapsed_days,
        scheduledDays: empty.scheduled_days,
        learningSteps: empty.learning_steps,
      },
      status: "NEW",
    });
    await Deck.updateOne({ _id: deck._id, userId }, { $inc: { cardCount: 1 } });
    return { id: String(card._id), headword };
  } catch (err) {
    if (isDuplicate(err)) throw new FlashcardError(409, MSG_DUPLICATE_CARD);
    throw err;
  }
}

/** Move a card to another of the user's decks, keeping both cardCounts in sync. */
export async function moveCard(userId: string, cardId: string, targetDeckId: string) {
  await connectDB();
  if (!isValidObjectId(cardId)) throw new FlashcardError(404, "Không tìm thấy thẻ.");
  const target = await findOwnDeck(userId, targetDeckId);
  if (!target) throw new FlashcardError(404, "Không tìm thấy deck đích.");

  const card = await Card.findOne({ _id: cardId, userId }).select("deckId").lean();
  if (!card) throw new FlashcardError(404, "Không tìm thấy thẻ.");
  if (String(card.deckId) === String(target._id)) return;

  try {
    const res = await Card.updateOne({ _id: cardId, userId, deckId: card.deckId }, { $set: { deckId: target._id } });
    if (!res.modifiedCount) return;
  } catch (err) {
    if (isDuplicate(err)) throw new FlashcardError(409, MSG_DUPLICATE_CARD);
    throw err;
  }
  await Promise.all([
    Deck.updateOne({ _id: card.deckId, userId }, { $inc: { cardCount: -1 } }),
    Deck.updateOne({ _id: target._id, userId }, { $inc: { cardCount: 1 } }),
  ]);
}

export async function deleteCard(userId: string, cardId: string) {
  await connectDB();
  if (!isValidObjectId(cardId)) throw new FlashcardError(404, "Không tìm thấy thẻ.");
  const card = await Card.findOneAndDelete({ _id: cardId, userId }).select("deckId").lean();
  if (!card) throw new FlashcardError(404, "Không tìm thấy thẻ.");
  await Deck.updateOne({ _id: card.deckId, userId, cardCount: { $gt: 0 } }, { $inc: { cardCount: -1 } });
}
