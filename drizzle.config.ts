import "dotenv/config"
import { defineConfig } from "drizzle-kit"

import { resolveDatabaseUrls } from "@/config/database"

const { migrationUrl } = resolveDatabaseUrls(process.env)

if (!migrationUrl) {
  throw new Error("Set DATABASE_URL or DATABASE_URL_UNPOOLED before running Drizzle commands.")
}

export default defineConfig({
  out: "./db/migrations",
  schema: "./server/db/schema.ts",
  dialect: "postgresql",
  dbCredentials: {
    url: migrationUrl,
  },
  strict: true,
  verbose: true,
})
