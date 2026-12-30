import { drizzle } from "drizzle-orm/node-postgres";
import { pool } from "@/db/pool";
import * as schema from "@/db/schema";

export const db = drizzle(pool, { schema });
export type Database = typeof db;
