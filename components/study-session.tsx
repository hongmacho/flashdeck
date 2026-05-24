"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { reviewCard } from "@/lib/actions";
import { useRouter } from "next/navigation";

interface StudyCard {
  id: number;
  front: string;
  back: string;
}

interface Props {
  cards: StudyCard[];
  deckId: number;
}

export function StudySession({ cards, deckId }: Props) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [done, setDone] = useState(false);
  const router = useRouter();

  if (cards.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-4xl mb-4">🎉</p>
        <p className="text-lg font-medium">오늘 복습할 카드가 없습니다!</p>
        <p className="text-sm text-muted-foreground mt-1">모든 카드를 완료했습니다.</p>
        <Button className="mt-6" onClick={() => router.push(`/deck/${deckId}`)}>덱으로 돌아가기</Button>
      </div>
    );
  }

  if (done) {
    return (
      <div className="text-center py-16">
        <p className="text-4xl mb-4">✅</p>
        <p className="text-lg font-medium">학습 완료!</p>
        <p className="text-sm text-muted-foreground mt-1">{cards.length}개 카드를 복습했습니다.</p>
        <Button className="mt-6" onClick={() => router.push(`/deck/${deckId}`)}>덱으로 돌아가기</Button>
      </div>
    );
  }

  const current = cards[index];

  async function handleQuality(quality: number) {
    await reviewCard(current.id, deckId, quality);
    if (index + 1 >= cards.length) {
      setDone(true);
    } else {
      setIndex(index + 1);
      setFlipped(false);
    }
  }

  return (
    <div className="max-w-lg mx-auto space-y-6">
      <div className="text-center text-sm text-muted-foreground">
        {index + 1} / {cards.length}
      </div>

      <div
        className="cursor-pointer select-none"
        onClick={() => setFlipped(!flipped)}
      >
        <Card className="min-h-48 flex items-center justify-center transition-all hover:shadow-md">
          <CardContent className="pt-6 text-center">
            {!flipped ? (
              <>
                <p className="text-xs text-muted-foreground mb-3">앞면 (클릭해서 답 보기)</p>
                <p className="text-xl font-medium">{current.front}</p>
              </>
            ) : (
              <>
                <p className="text-xs text-muted-foreground mb-3">뒷면</p>
                <p className="text-xl font-medium text-primary">{current.back}</p>
              </>
            )}
          </CardContent>
        </Card>
      </div>

      {flipped && (
        <div className="space-y-2">
          <p className="text-center text-sm text-muted-foreground">얼마나 잘 기억했나요?</p>
          <div className="grid grid-cols-4 gap-2">
            <Button variant="destructive" size="sm" onClick={() => handleQuality(1)}>😵 몰라요</Button>
            <Button variant="outline" size="sm" className="border-orange-400 text-orange-600 hover:bg-orange-50" onClick={() => handleQuality(2)}>😓 어려워</Button>
            <Button variant="outline" size="sm" className="border-blue-400 text-blue-600 hover:bg-blue-50" onClick={() => handleQuality(3)}>🤔 알아요</Button>
            <Button variant="outline" size="sm" className="border-green-400 text-green-600 hover:bg-green-50" onClick={() => handleQuality(4)}>😊 쉬워요</Button>
          </div>
        </div>
      )}
    </div>
  );
}
