import { drizzleAdapter } from "better-auth/adapters/drizzle"
import { betterAuth } from "better-auth"
import { nextCookies } from "better-auth/next-js"

import { env } from "@/config/env"
import { getDb } from "@/server/db/client"

export const auth = betterAuth({
  secret: env.BETTER_AUTH_SECRET ?? "Aq7sM1vL9zP4xN2kR6wY8dF3jH5uB0cQeT7nV1mK",
  baseURL: env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  plugins: [nextCookies()],
  emailAndPassword: {
    enabled: true,
  },
  database: drizzleAdapter(getDb(), {
    provider: "pg",
  }),
})
