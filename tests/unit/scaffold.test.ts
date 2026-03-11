import { describe, expect, it } from "bun:test"

import { QUERY_KEYS } from "@/config/query-keys"
import { ROUTES } from "@/config/routes"

describe("scaffold constants", () => {
  it("defines canonical route entrypoints", () => {
    expect(ROUTES.home).toBe("/")
    expect(ROUTES.signIn).toBe("/sign-in")
    expect(ROUTES.dashboard).toBe("/dashboard")
  })

  it("creates stable todo query keys", () => {
    expect(QUERY_KEYS.todos("user-1")).toEqual(["todos", "user-1"])
  })
})
