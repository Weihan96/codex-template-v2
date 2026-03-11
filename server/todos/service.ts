import { and, desc, eq } from "drizzle-orm"

import { getDb } from "@/server/db/client"
import { todo } from "@/server/db/schema"

export type TodoListItem = {
  id: string
  userId: string
  title: string
  completed: boolean
  createdAt: string
  updatedAt: string
}

function serializeTodo(item: typeof todo.$inferSelect): TodoListItem {
  return {
    id: item.id,
    userId: item.userId,
    title: item.title,
    completed: item.completed,
    createdAt: item.createdAt.toISOString(),
    updatedAt: item.updatedAt.toISOString(),
  }
}

export async function listTodosForUser(userId: string): Promise<TodoListItem[]> {
  const db = getDb()

  const rows = await db.select().from(todo).where(eq(todo.userId, userId)).orderBy(desc(todo.createdAt))

  return rows.map(serializeTodo)
}

export async function createTodoForUser(userId: string, title: string) {
  const db = getDb()

  const [created] = await db
    .insert(todo)
    .values({
      id: crypto.randomUUID(),
      userId,
      title,
      completed: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    })
    .returning()

  if (!created) {
    throw new Error("Todo creation failed")
  }

  return serializeTodo(created)
}

export async function toggleTodoForUser(userId: string, todoId: string, completed: boolean) {
  const db = getDb()

  const [updated] = await db
    .update(todo)
    .set({
      completed,
      updatedAt: new Date(),
    })
    .where(and(eq(todo.id, todoId), eq(todo.userId, userId)))
    .returning()

  return updated ? serializeTodo(updated) : null
}

export async function deleteTodoForUser(userId: string, todoId: string) {
  const db = getDb()

  const [removed] = await db
    .delete(todo)
    .where(and(eq(todo.id, todoId), eq(todo.userId, userId)))
    .returning({ id: todo.id })

  return Boolean(removed)
}
