import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { CardFormDialog } from "@/components/card-form-dialog";
import { deckRepository, cardRepository } from "@/lib/db/repository";
import { deleteCard } from "@/lib/actions";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function DeckPage({ params }: Props) {
  const { id } = await params;
  const deckId = Number(id);

  const deck = deckRepository.findById(deckId);
  if (!deck) notFound();

  const cards = cardRepository.findByDeck(deckId);
  const today = new Date().toISOString().split("T")[0];
  const dueCards = cards.filter((c) => c.dueDate <= today);

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="text-muted-foreground hover:text-foreground text-sm">← 덱 목록</Link>
            <span className="text-muted-foreground">/</span>
            <h1 className="text-lg font-semibold">{deck.name}</h1>
          </div>
          <div className="flex items-center gap-2">
            <CardFormDialog deckId={deckId} />
            {dueCards.length > 0 && (
              <Button asChild>
                <Link href={`/deck/${deckId}/study`}>학습하기 ({dueCards.length})</Link>
              </Button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {deck.description && (
          <p className="text-muted-foreground mb-6">{deck.description}</p>
        )}

        <div className="flex items-center gap-4 mb-6 text-sm text-muted-foreground">
          <span>총 {cards.length}개 카드</span>
          {dueCards.length > 0 && (
            <Badge variant="destructive">{dueCards.length}개 복습 필요</Badge>
          )}
          {dueCards.length === 0 && cards.length > 0 && (
            <Badge variant="secondary">오늘 복습 완료 🎉</Badge>
          )}
        </div>

        {cards.length === 0 ? (
          <div className="text-center py-16 text-muted-foreground">
            <p className="text-4xl mb-4">📝</p>
            <p>카드가 없습니다. 첫 번째 카드를 추가해보세요!</p>
          </div>
        ) : (
          <div className="grid gap-3">
            {cards.map((card) => (
              <Card key={card.id} className={card.dueDate <= today ? "border-orange-200" : ""}>
                <CardHeader className="pb-2 flex flex-row items-start justify-between">
                  <div className="flex items-center gap-2">
                    {card.dueDate <= today && <Badge variant="outline" className="text-orange-600 border-orange-400 text-xs">복습</Badge>}
                    <span className="text-xs text-muted-foreground">다음 복습: {card.dueDate}</span>
                  </div>
                  <form action={deleteCard}>
                    <input type="hidden" name="cardId" value={card.id} />
                    <input type="hidden" name="deckId" value={deckId} />
                    <button type="submit" className="text-xs text-muted-foreground hover:text-destructive">삭제</button>
                  </form>
                </CardHeader>
                <CardContent className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">앞면</p>
                    <p className="text-sm font-medium">{card.front}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">뒷면</p>
                    <p className="text-sm text-primary">{card.back}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
