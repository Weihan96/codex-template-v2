"use server"

import { revalidatePath } from "next/cache"
import { z } from "zod"

import { ROUTES } from "@/config/routes"
import {
  createTodoForUser,
  deleteTodoForUser,
  toggleTodoForUser,
} from "@/server/todos/service"
import { requireServerSession } from "@/server/session"

const createTodoSchema = z.object({
  title: z.string().trim().min(1).max(160),
})

const todoIdSchema = z.object({
  id: z.string().uuid(),
})

export async function createTodoAction(input: { title: string }) {
  const parsed = createTodoSchema.safeParse(input)

  if (!parsed.success) {
    return { ok: false as const, message: "Title must be between 1 and 160 characters." }
  }

  const session = await requireServerSession()

  await createTodoForUser(session.user.id, parsed.data.title)
  revalidatePath(ROUTES.dashboard)

  return { ok: true as const }
}

export async function toggleTodoAction(input: { id: string; completed: boolean }) {
  const parsed = todoIdSchema.safeParse({ id: input.id })

  if (!parsed.success) {
    return { ok: false as const, message: "Invalid todo id." }
  }

  const session = await requireServerSession()
  const updated = await toggleTodoForUser(session.user.id, parsed.data.id, input.completed)

  if (!updated) {
    return { ok: false as const, message: "Todo not found." }
  }

  revalidatePath(ROUTES.dashboard)

  return { ok: true as const }
}

export async function deleteTodoAction(input: { id: string }) {
  const parsed = todoIdSchema.safeParse(input)

  if (!parsed.success) {
    return { ok: false as const, message: "Invalid todo id." }
  }

  const session = await requireServerSession()
  const deleted = await deleteTodoForUser(session.user.id, parsed.data.id)

  if (!deleted) {
    return { ok: false as const, message: "Todo not found." }
  }

  revalidatePath(ROUTES.dashboard)

  return { ok: true as const }
}
