import { Hono } from "hono";
import { type AuthSession, requireSession } from "@/auth/session";

export const botsRoutes = new Hono<{ Variables: { session: AuthSession } }>();

botsRoutes.get("/", requireSession, (c) => c.json({ bots: [] }));
