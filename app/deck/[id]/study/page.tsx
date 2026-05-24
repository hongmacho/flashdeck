import Link from "next/link";
import { notFound } from "next/navigation";
import { deckRepository, cardRepository } from "@/lib/db/repository";
import { StudySession } from "@/components/study-session";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function StudyPage({ params }: Props) {
  const { id } = await params;
  const deckId = Number(id);

  const deck = deckRepository.findById(deckId);
  if (!deck) notFound();

  const dueCards = cardRepository.findDueCards(deckId);

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center gap-3">
          <Link href={`/deck/${deckId}`} className="text-muted-foreground hover:text-foreground text-sm">← {deck.name}</Link>
          <span className="text-muted-foreground">/</span>
          <h1 className="text-lg font-semibold">학습</h1>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-12">
        <StudySession cards={dueCards} deckId={deckId} />
      </main>
    </div>
  );
}
