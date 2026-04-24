import { z } from "zod";
import { createRouter, publicQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { siteContent } from "@db/schema";
import { eq, and } from "drizzle-orm";

export const contentRouter = createRouter({
  list: publicQuery
    .input(z.object({ section: z.string().optional() }).optional())
    .query(async ({ input }) => {
      const db = getDb();
      if (input?.section) {
        return db
          .select()
          .from(siteContent)
          .where(eq(siteContent.section, input.section));
      }
      return db.select().from(siteContent);
    }),

  getByKey: publicQuery
    .input(
      z.object({
        section: z.string(),
        key: z.string(),
      })
    )
    .query(async ({ input }) => {
      const db = getDb();
      const result = await db
        .select()
        .from(siteContent)
        .where(
          and(
            eq(siteContent.section, input.section),
            eq(siteContent.key, input.key)
          )
        )
        .limit(1);
      return result[0] || null;
    }),

  update: publicQuery
    .input(
      z.object({
        section: z.string(),
        key: z.string(),
        value: z.string().optional(),
        mediaUrl: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      const existing = await db
        .select()
        .from(siteContent)
        .where(
          and(
            eq(siteContent.section, input.section),
            eq(siteContent.key, input.key)
          )
        )
        .limit(1);

      if (existing.length > 0) {
        await db
          .update(siteContent)
          .set({
            value: input.value,
            mediaUrl: input.mediaUrl,
            updatedAt: new Date(),
          })
          .where(eq(siteContent.id, existing[0].id));
      } else {
        await db.insert(siteContent).values({
          section: input.section,
          key: input.key,
          value: input.value,
          mediaUrl: input.mediaUrl,
        });
      }

      return { success: true };
    }),
});
