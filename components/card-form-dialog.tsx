"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { createCard } from "@/lib/actions";

interface Props {
  deckId: number;
}

export function CardFormDialog({ deckId }: Props) {
  const [open, setOpen] = useState(false);

  async function handleSubmit(formData: FormData) {
    await createCard(formData);
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">+ 카드 추가</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>새 카드 추가</DialogTitle>
        </DialogHeader>
        <form action={handleSubmit} className="space-y-4">
          <input type="hidden" name="deckId" value={deckId} />
          <div className="space-y-1">
            <Label htmlFor="front">앞면 (질문)</Label>
            <Textarea id="front" name="front" placeholder="무엇을 외워야 할까요?" rows={3} required />
          </div>
          <div className="space-y-1">
            <Label htmlFor="back">뒷면 (답변)</Label>
            <Textarea id="back" name="back" placeholder="정답은 무엇인가요?" rows={3} required />
          </div>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>취소</Button>
            <Button type="submit">추가</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
