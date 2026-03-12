import { describe, expect, it } from "bun:test"

import { resolveDatabaseUrls } from "@/config/database"

describe("resolveDatabaseUrls", () => {
  it("uses the pooled url for runtime and the direct url for migrations", () => {
    expect(
      resolveDatabaseUrls({
        DATABASE_URL: "postgres://pooled",
        DATABASE_URL_UNPOOLED: "postgres://direct",
      })
    ).toEqual({
      runtimeUrl: "postgres://pooled",
      migrationUrl: "postgres://direct",
    })
  })

  it("falls back to DATABASE_URL when no direct migration url is provided", () => {
    expect(
      resolveDatabaseUrls({
        DATABASE_URL: "postgres://pooled",
      })
    ).toEqual({
      runtimeUrl: "postgres://pooled",
      migrationUrl: "postgres://pooled",
    })
  })
})
