import { z } from "zod";
import { createRouter, publicQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { localAdmins } from "@db/schema";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";
import { SignJWT, jwtVerify } from "jose";

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || "hey-admin-secret-key-2024"
);

export const adminAuthRouter = createRouter({
  login: publicQuery
    .input(
      z.object({
        username: z.string(),
        password: z.string(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      const db = getDb();
      const result = await db
        .select()
        .from(localAdmins)
        .where(eq(localAdmins.username, input.username))
        .limit(1);

      const admin = result[0];
      if (!admin) {
        throw new Error("Invalid credentials");
      }

      const valid = await bcrypt.compare(input.password, admin.passwordHash);
      if (!valid) {
        throw new Error("Invalid credentials");
      }

      const token = await new SignJWT({
        sub: String(admin.id),
        username: admin.username,
      })
        .setProtectedHeader({ alg: "HS256" })
        .setExpirationTime("24h")
        .sign(JWT_SECRET);

      // Set cookie
      ctx.resHeaders.append(
        "set-cookie",
        `admin_token=${token}; HttpOnly; Path=/; Max-Age=86400; SameSite=Lax`
      );

      return { token, user: { id: admin.id, username: admin.username } };
    }),

  me: publicQuery.query(async ({ ctx }) => {
    const cookie = ctx.req.headers.get("cookie");
    if (!cookie) return null;

    const tokenMatch = cookie.match(/admin_token=([^;]+)/);
    if (!tokenMatch) return null;

    try {
      const { payload } = await jwtVerify(tokenMatch[1], JWT_SECRET, {
        clockTolerance: 60,
      });
      return {
        id: Number(payload.sub),
        username: payload.username as string,
      };
    } catch {
      return null;
    }
  }),

  logout: publicQuery.mutation(({ ctx }) => {
    ctx.resHeaders.append(
      "set-cookie",
      `admin_token=; HttpOnly; Path=/; Max-Age=0; SameSite=Lax`
    );
    return { success: true };
  }),
});
