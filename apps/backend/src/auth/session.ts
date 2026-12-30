import { createMiddleware } from "hono/factory";
import { auth } from "@/auth/auth";

export type AuthSession = Awaited<ReturnType<typeof auth.api.getSession>>;

type SessionEnv = { Variables: { session: AuthSession } };

export const loadSession = createMiddleware<SessionEnv>(async (c, next) => {
  const session = await auth.api.getSession({ headers: c.req.raw.headers });
  c.set("session", session);
  await next();
});

export const requireSession = createMiddleware<SessionEnv>(async (c, next) => {
  const session = await auth.api.getSession({ headers: c.req.raw.headers });
  if (!session) return c.json({ error: "unauthorized" }, 401);
  c.set("session", session);
  await next();
});
