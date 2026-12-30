import { Hono } from "hono";
import { cors } from "hono/cors";
import { auth } from "@/auth/auth";
import { loadSession } from "@/auth/session";
import { config, trustedOrigins } from "@/config";
import { authRoutes } from "@/routes/auth";
import { botsRoutes } from "@/routes/bots";

const app = new Hono();

app.use("*", cors({ origin: trustedOrigins, credentials: true }));

app.get("/health", (c) => c.json({ status: "ok" }));

app.on(["POST", "GET"], "/api/auth/*", (c) => auth.handler(c.req.raw));

app.use("/api/v1/*", loadSession);
app.route("/api/v1/auth", authRoutes);
app.route("/api/v1/bots", botsRoutes);

Bun.serve({ fetch: app.fetch, port: config.PORT });
console.log(`backend listening on :${config.PORT}`);
