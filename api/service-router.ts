import { z } from "zod";
import { createRouter, publicQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { serviceCards } from "@db/schema";
import { eq, asc } from "drizzle-orm";

export const serviceRouter = createRouter({
  list: publicQuery.query(async () => {
    const db = getDb();
    return db
      .select()
      .from(serviceCards)
      .where(eq(serviceCards.isActive, true))
      .orderBy(asc(serviceCards.displayOrder));
  }),

  update: publicQuery
    .input(
      z.object({
        id: z.number(),
        title: z.string().optional(),
        description: z.string().optional(),
        imageUrl: z.string().optional(),
        displayOrder: z.number().optional(),
        isActive: z.boolean().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      const { id, ...data } = input;
      await db.update(serviceCards).set(data).where(eq(serviceCards.id, id));
      return { success: true };
    }),

  reorder: publicQuery
    .input(
      z.object({
        items: z.array(
          z.object({
            id: z.number(),
            displayOrder: z.number(),
          })
        ),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      for (const item of input.items) {
        await db
          .update(serviceCards)
          .set({ displayOrder: item.displayOrder })
          .where(eq(serviceCards.id, item.id));
      }
      return { success: true };
    }),
});
