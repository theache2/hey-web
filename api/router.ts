import { authRouter } from "./auth-router";
import { adminAuthRouter } from "./admin-auth-router";
import { videoRouter } from "./vimeo-router";
import { serviceRouter } from "./service-router";
import { contentRouter } from "./content-router";
import { createRouter, publicQuery } from "./middleware";

export const appRouter = createRouter({
  ping: publicQuery.query(() => ({ ok: true, ts: Date.now() })),
  auth: authRouter,
  adminAuth: adminAuthRouter,
  video: videoRouter,
  service: serviceRouter,
  content: contentRouter,
});

export type AppRouter = typeof appRouter;
