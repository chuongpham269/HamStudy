import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ReviewSession } from "@/components/flashcards/ReviewSession";
import { getCurrentUser } from "@/lib/auth";
import { getDeck } from "@/lib/flashcards";

// Resolve the deck before streaming starts so an unknown id returns a real 404.
export const instant = false;

export async function generateMetadata({ params }: PageProps<"/flashcards/[deckId]/review">) {
  const user = await getCurrentUser();
  const deck = user ? await getDeck(user.id, (await params).deckId) : null;
  return { title: deck ? `Ôn tập: ${deck.name}` : "Ôn tập" };
}

export default async function ReviewPage({ params }: PageProps<"/flashcards/[deckId]/review">) {
  const { deckId } = await params;
  const user = await getCurrentUser();
  if (!user) redirect(`/login?next=/flashcards/${encodeURIComponent(deckId)}/review`);
  const deck = await getDeck(user.id, deckId);
  if (!deck) notFound();

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8 sm:py-10">
      <Link href={`/flashcards/${deck.id}`} className="text-sm text-blue-600 hover:underline">
        ← {deck.name}
      </Link>
      <h1 className="mt-2 mb-6 text-2xl font-semibold text-gray-900">Ôn tập</h1>
      <ReviewSession deckId={deck.id} />
    </main>
  );
}
