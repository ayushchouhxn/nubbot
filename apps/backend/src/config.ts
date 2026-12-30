import { z } from "zod";

const envSchema = z.object({
  PORT: z.coerce.number().default(3001),
  DATABASE_URL: z.string().min(1),
  REDIS_URL: z.string().default("redis://localhost:6379"),
  AGENT_ENGINE_URL: z.string().default("http://localhost:4215"),
  SUPERVISOR_URL: z.string().default("http://localhost:4300"),
  COMPUTER_MASTER_TOKEN: z.string().default(""),
  OPENAI_API_KEY: z.string().default(""),
  BETTER_AUTH_SECRET: z.string().min(32),
  BETTER_AUTH_URL: z.string().default("http://localhost:3001"),
  GOOGLE_CLIENT_ID: z.string().default(""),
  GOOGLE_CLIENT_SECRET: z.string().default(""),
  TRUSTED_ORIGINS: z.string().default("http://localhost:5173"),
  INITIAL_ADMIN_EMAILS: z.string().default(""),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error("Invalid environment variables:", parsed.error.issues);
  process.exit(1);
}

export const config = parsed.data;
export type Config = z.infer<typeof envSchema>;

export const trustedOrigins = config.TRUSTED_ORIGINS.split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);
