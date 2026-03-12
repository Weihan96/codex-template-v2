export type DatabaseEnv = Record<string, string | undefined>

export function resolveDatabaseUrls(env: DatabaseEnv) {
  return {
    runtimeUrl: env.DATABASE_URL,
    migrationUrl: env.DATABASE_URL_UNPOOLED ?? env.DATABASE_URL,
  }
}
