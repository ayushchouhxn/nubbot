import { createHash } from "node:crypto";
import { eq } from "drizzle-orm";
import { createMiddleware } from "hono/factory";
import { db } from "@/db";
import { apiKeys } from "@/db/schema";

export function hashApiKey(key: string): string {
  return createHash("sha256").update(key).digest("hex");
}

export const apiKeyAuth = createMiddleware<{
  Variables: { apiKeyUserId: string | null };
}>(async (c, next) => {
  const header = c.req.header("authorization") ?? "";
  const match = header.match(/^Bearer\s+(.+)$/i);
  if (!match) {
    c.set("apiKeyUserId", null);
    await next();
    return;
  }
  const keyHash = hashApiKey(match[1]);
  const found = await db.query.apiKeys.findFirst({
    where: eq(apiKeys.keyHash, keyHash),
  });
  c.set("apiKeyUserId", found?.userId ?? null);
  await next();
});
