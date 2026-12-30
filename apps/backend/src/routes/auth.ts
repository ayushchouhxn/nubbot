import { Hono } from "hono";
import { type AuthSession, requireSession } from "@/auth/session";

export const authRoutes = new Hono<{ Variables: { session: AuthSession } }>();

authRoutes.get("/me", requireSession, (c) => {
  const session = c.get("session");
  if (!session) return c.json({ error: "unauthorized" }, 401);
  return c.json({ user: session.user });
});
