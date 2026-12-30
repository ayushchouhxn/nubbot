import { eq } from "drizzle-orm";
import { db } from "@/db";
import { pool } from "@/db/pool";
import { bots, user } from "@/db/schema";

const adminEmail =
  process.env.INITIAL_ADMIN_EMAILS?.split(",")[0]?.trim() ||
  "admin@example.com";

const existing = await db.query.user.findFirst({
  where: eq(user.email, adminEmail),
});

if (existing) {
  console.log("Admin user already exists:", adminEmail);
} else {
  const [created] = await db
    .insert(user)
    .values({
      id: crypto.randomUUID(),
      name: "Admin",
      email: adminEmail,
      emailVerified: true,
      role: "admin",
    })
    .returning();
  await db.insert(bots).values({
    name: "Default Bot",
    ownerId: created.id,
  });
  console.log("Seeded admin user + default bot:", adminEmail);
}

await pool.end();
