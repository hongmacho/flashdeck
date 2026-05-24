"use server";

import { revalidatePath } from "next/cache";
import { deckRepository, cardRepository } from "./db/repository";
import { calculateSM2 } from "./sm2";

export async function createDeck(formData: FormData) {
  const name = String(formData.get("name")).trim();
  const description = formData.get("description") as string | null;
  if (!name) return;
  deckRepository.create(name, description ?? undefined);
  revalidatePath("/");
}

export async function deleteDeck(id: number) {
  deckRepository.delete(id);
  revalidatePath("/");
}

export async function createCard(formData: FormData) {
  const deckId = Number(formData.get("deckId"));
  const front = String(formData.get("front")).trim();
  const back = String(formData.get("back")).trim();
  if (!deckId || !front || !back) return;
  cardRepository.create(deckId, front, back);
  revalidatePath(`/deck/${deckId}`);
}

export async function deleteCard(id: number, deckId: number) {
  cardRepository.delete(id);
  revalidatePath(`/deck/${deckId}`);
}

export async function reviewCard(cardId: number, deckId: number, quality: number) {
  const card = cardRepository.findById(cardId);
  if (!card) return;

  const result = calculateSM2(quality, card.repetitions, card.easeFactor, card.interval);
  cardRepository.updateSM2(cardId, result);
  revalidatePath(`/deck/${deckId}/study`);
}
