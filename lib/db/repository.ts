import { eq, sql, lte } from "drizzle-orm";
import { db } from "./index";
import { decks, cards } from "./schema";

export const deckRepository = {
  findAll() {
    return db
      .select({
        id: decks.id,
        name: decks.name,
        description: decks.description,
        createdAt: decks.createdAt,
        cardCount: sql<number>`COUNT(${cards.id})`.as("card_count"),
        dueCount: sql<number>`SUM(CASE WHEN ${cards.dueDate} <= date('now') THEN 1 ELSE 0 END)`.as("due_count"),
      })
      .from(decks)
      .leftJoin(cards, eq(cards.deckId, decks.id))
      .groupBy(decks.id)
      .all();
  },

  findById(id: number) {
    return db.select().from(decks).where(eq(decks.id, id)).get();
  },

  create(name: string, description?: string) {
    return db.insert(decks).values({ name, description }).returning().get();
  },

  delete(id: number) {
    return db.delete(decks).where(eq(decks.id, id)).returning().get();
  },
};

export const cardRepository = {
  findByDeck(deckId: number) {
    return db.select().from(cards).where(eq(cards.deckId, deckId)).all();
  },

  findDueCards(deckId: number) {
    const today = new Date().toISOString().split("T")[0];
    return db
      .select()
      .from(cards)
      .where(eq(cards.deckId, deckId))
      .all()
      .filter((c) => c.dueDate <= today);
  },

  findById(id: number) {
    return db.select().from(cards).where(eq(cards.id, id)).get();
  },

  create(deckId: number, front: string, back: string) {
    return db.insert(cards).values({ deckId, front, back }).returning().get();
  },

  updateSM2(id: number, data: {
    interval: number;
    repetitions: number;
    easeFactor: number;
    dueDate: string;
  }) {
    return db
      .update(cards)
      .set({ ...data, updatedAt: new Date().toISOString() })
      .where(eq(cards.id, id))
      .returning()
      .get();
  },

  delete(id: number) {
    return db.delete(cards).where(eq(cards.id, id)).returning().get();
  },
};
