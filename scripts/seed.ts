import { getDb } from "@/server/db/client"
import { todo, user } from "@/server/db/schema"

const seedUserId = "seed-user-0001"

async function run() {
  try {
    const db = getDb()

    await db
      .insert(user)
      .values({
        id: seedUserId,
        name: "Seed User",
        email: "seed@example.com",
        emailVerified: true,
        image: null,
        createdAt: new Date(),
        updatedAt: new Date(),
      })
      .onConflictDoNothing()

    await db
      .insert(todo)
      .values({
        id: crypto.randomUUID(),
        userId: seedUserId,
        title: "Complete scaffold verification",
        completed: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      })
      .onConflictDoNothing()

    console.log("Seed complete")
  } finally {
    await globalThis.__postgresClient__?.end()
  }
}

run().catch((error) => {
  console.error("Seed failed", error)
  process.exit(1)
})
