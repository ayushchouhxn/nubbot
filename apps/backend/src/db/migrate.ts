import { migrate } from "drizzle-orm/node-postgres/migrator";
import { db } from "@/db";
import { pool } from "@/db/pool";

await pool.query("CREATE EXTENSION IF NOT EXISTS vector");
await migrate(db, { migrationsFolder: "./drizzle" });
console.log("Migrations applied");
await pool.end();
