import { z } from "zod";
import { createRouter, publicQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { videos } from "@db/schema";
import { eq, asc, and } from "drizzle-orm";

// Helper: extract vimeo ID from URL
function extractVimeoId(url: string): string | null {
  const match = url.match(/vimeo\.com\/(\d+)/);
  return match ? match[1] : null;
}

// Helper: fetch thumbnail from Vimeo oEmbed
async function fetchVimeoThumbnail(vimeoId: string): Promise<string | null> {
  try {
    const response = await fetch(
      `https://vimeo.com/api/oembed.json?url=https://vimeo.com/${vimeoId}&width=640`
    );
    if (!response.ok) return null;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const data: any = await response.json();
    return data.thumbnail_url || null;
  } catch {
    return null;
  }
}

export const videoRouter = createRouter({
  // List all active videos ordered by display_order
  list: publicQuery.query(async () => {
    const db = getDb();
    return db
      .select()
      .from(videos)
      .where(eq(videos.isActive, true))
      .orderBy(asc(videos.displayOrder));
  }),

  // List featured videos for home page (max 6)
  featured: publicQuery.query(async () => {
    const db = getDb();
    return db
      .select()
      .from(videos)
      .where(and(eq(videos.featuredOnHome, true), eq(videos.isActive, true)))
      .orderBy(asc(videos.displayOrder))
      .limit(6);
  }),

  // Get single video by ID
  getById: publicQuery
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();
      const result = await db
        .select()
        .from(videos)
        .where(eq(videos.id, input.id))
        .limit(1);
      return result[0] || null;
    }),

  // Fetch vimeo thumbnail (public)
  fetchVimeoThumbnail: publicQuery
    .input(z.object({ vimeoId: z.string() }))
    .query(async ({ input }) => {
      const thumbnail = await fetchVimeoThumbnail(input.vimeoId);
      return { thumbnailUrl: thumbnail };
    }),

  // ─── Admin mutations ───

  create: publicQuery
    .input(
      z.object({
        vimeoUrl: z.string().url(),
        title: z.string().min(1),
        description: z.string().optional(),
        category: z.string().optional(),
        thumbnailUrl: z.string().optional(),
        featuredOnHome: z.boolean().optional(),
        displayOrder: z.number().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      const vimeoId = extractVimeoId(input.vimeoUrl);
      if (!vimeoId) {
        throw new Error("Invalid Vimeo URL");
      }

      // Auto-fetch thumbnail from Vimeo
      const vimeoThumbnail = await fetchVimeoThumbnail(vimeoId);

      const result = await db.insert(videos).values({
        vimeoUrl: input.vimeoUrl,
        vimeoId,
        title: input.title,
        description: input.description || "",
        category: input.category || "",
        thumbnailUrl: input.thumbnailUrl || null,
        vimeoThumbnailUrl: vimeoThumbnail,
        displayOrder: input.displayOrder ?? 0,
        featuredOnHome: input.featuredOnHome ?? false,
        isActive: true,
      });

      return { id: Number(result[0].insertId), vimeoId, vimeoThumbnail };
    }),

  update: publicQuery
    .input(
      z.object({
        id: z.number(),
        vimeoUrl: z.string().optional(),
        title: z.string().optional(),
        description: z.string().optional(),
        category: z.string().optional(),
        thumbnailUrl: z.string().optional(),
        featuredOnHome: z.boolean().optional(),
        isActive: z.boolean().optional(),
        displayOrder: z.number().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      const { id, ...data } = input;

      // If vimeoUrl changed, re-extract ID and thumbnail
      if (data.vimeoUrl) {
        const vimeoId = extractVimeoId(data.vimeoUrl);
        if (vimeoId) {
          // @ts-ignore
          data.vimeoId = vimeoId;
          const thumb = await fetchVimeoThumbnail(vimeoId);
          if (thumb) {
            // @ts-ignore
            data.vimeoThumbnailUrl = thumb;
          }
        }
      }

      await db.update(videos).set(data).where(eq(videos.id, id));
      return { success: true };
    }),

  delete: publicQuery
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      const db = getDb();
      await db.delete(videos).where(eq(videos.id, input.id));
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
          .update(videos)
          .set({ displayOrder: item.displayOrder })
          .where(eq(videos.id, item.id));
      }
      return { success: true };
    }),

  toggleFeatured: publicQuery
    .input(
      z.object({
        id: z.number(),
        featuredOnHome: z.boolean(),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      await db
        .update(videos)
        .set({ featuredOnHome: input.featuredOnHome })
        .where(eq(videos.id, input.id));
      return { success: true };
    }),
});
