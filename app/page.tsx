import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { deckRepository } from "@/lib/db/repository";
import { DeckFormDialog } from "@/components/deck-form-dialog";
import { deleteDeck } from "@/lib/actions";
import Link from "next/link";

export default async function Home() {
  const decks = deckRepository.findAll();

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">🃏 FlashDeck</h1>
          <p className="text-sm text-muted-foreground">SM-2 알고리즘 기반 플래시카드</p>
        </div>
        <DeckFormDialog />
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {decks.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-5xl mb-4">📚</p>
            <p className="text-lg font-medium">덱이 없습니다</p>
            <p className="text-sm text-muted-foreground mt-1">새 덱을 만들어 공부를 시작하세요</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {decks.map((deck) => (
              <Card key={deck.id} className="hover:shadow-md transition-shadow">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base flex items-start justify-between gap-2">
                    <Link href={`/deck/${deck.id}`} className="hover:text-primary line-clamp-2">
                      {deck.name}
                    </Link>
                    <form action={deleteDeck.bind(null, deck.id)}>
                      <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-destructive h-7 px-2 shrink-0">
                        ✕
                      </Button>
                    </form>
                  </CardTitle>
                  {deck.description && (
                    <p className="text-xs text-muted-foreground line-clamp-2">{deck.description}</p>
                  )}
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-2">
                      <Badge variant="secondary">{deck.cardCount}장</Badge>
                      {deck.dueCount > 0 && (
                        <Badge variant="destructive">{deck.dueCount}개 복습</Badge>
                      )}
                    </div>
                    {deck.dueCount > 0 && (
                      <Link href={`/deck/${deck.id}/study`}>
                        <Button size="sm">학습하기</Button>
                      </Link>
                    )}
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
