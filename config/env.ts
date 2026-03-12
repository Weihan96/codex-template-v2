import { z } from "zod"

const envSchema = z.object({
  DATABASE_URL: z.string().min(1).optional(),
  DATABASE_URL_UNPOOLED: z.string().min(1).optional(),
  BETTER_AUTH_SECRET: z.string().min(1).optional(),
  NEXT_PUBLIC_APP_URL: z.string().url().optional(),
  CLOUDINARY_CLOUD_NAME: z.string().min(1).optional(),
  NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME: z.string().min(1).optional(),
})

const parsedEnv = envSchema.safeParse(process.env)

if (!parsedEnv.success) {
  // Keep app bootable without every optional env key present.
  console.warn("Environment validation warnings:", parsedEnv.error.flatten().fieldErrors)
}

export const env = parsedEnv.success ? parsedEnv.data : process.env

export function requireEnv(key: keyof z.infer<typeof envSchema>): string {
  const value = env[key]

  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`)
  }

  return value
}
