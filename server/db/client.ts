import { drizzle } from "drizzle-orm/postgres-js"
import postgres from "postgres"

import { resolveDatabaseUrls } from "@/config/database"
import { env } from "@/config/env"
import * as schema from "@/server/db/schema"

type Database = ReturnType<typeof drizzle<typeof schema>>

declare global {
  var __db__: Database | undefined
  var __postgresClient__: ReturnType<typeof postgres> | undefined
}

export function getDb(): Database {
  if (!globalThis.__db__) {
    const { runtimeUrl } = resolveDatabaseUrls(env)

    const client = postgres(runtimeUrl ?? "postgres://postgres:postgres@127.0.0.1:5432/postgres", {
      prepare: false,
      max: 1,
    })

    globalThis.__postgresClient__ = client
    globalThis.__db__ = drizzle(client, { schema })
  }

  return globalThis.__db__
}
