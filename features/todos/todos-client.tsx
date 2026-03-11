"use client"

import { useState, useTransition } from "react"
import { useQuery, useQueryClient } from "@tanstack/react-query"

import { createTodoAction, deleteTodoAction, toggleTodoAction } from "@/actions/todos"
import { QUERY_KEYS } from "@/config/query-keys"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { SignOutButton } from "@/features/auth/sign-out-button"

type TodoListItem = {
  id: string
  userId: string
  title: string
  completed: boolean
  createdAt: string
  updatedAt: string
}

async function fetchTodos(): Promise<TodoListItem[]> {
  const response = await fetch("/api/todos", { method: "GET", cache: "no-store" })

  if (!response.ok) {
    throw new Error("Failed to fetch todos")
  }

  const payload = (await response.json()) as { todos: TodoListItem[] }

  return payload.todos
}

export function TodosClient({ userId, userName }: { userId: string; userName: string }) {
  const queryClient = useQueryClient()
  const [title, setTitle] = useState("")
  const [actionError, setActionError] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()

  const { data: todos = [], isLoading, isError } = useQuery({
    queryKey: QUERY_KEYS.todos(userId),
    queryFn: fetchTodos,
  })

  function invalidateTodos() {
    return queryClient.invalidateQueries({ queryKey: QUERY_KEYS.todos(userId) })
  }

  function onCreateTodo() {
    if (!title.trim()) {
      return
    }

    startTransition(async () => {
      const result = await createTodoAction({ title })

      if (!result.ok) {
        setActionError(result.message)
        return
      }

      setActionError(null)
      setTitle("")
      await invalidateTodos()
    })
  }

  function onToggleTodo(id: string, completed: boolean) {
    startTransition(async () => {
      const result = await toggleTodoAction({ id, completed })

      if (!result.ok) {
        setActionError(result.message)
        return
      }

      setActionError(null)
      await invalidateTodos()
    })
  }

  function onDeleteTodo(id: string) {
    startTransition(async () => {
      const result = await deleteTodoAction({ id })

      if (!result.ok) {
        setActionError(result.message)
        return
      }

      setActionError(null)
      await invalidateTodos()
    })
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-4 p-4 sm:p-6">
      <Card>
        <CardHeader className="flex flex-row items-start justify-between gap-4">
          <div>
            <CardTitle>Dashboard</CardTitle>
            <CardDescription>Signed in as {userName}</CardDescription>
          </div>
          <SignOutButton />
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col gap-2 sm:flex-row">
            <Input
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Add a todo"
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault()
                  onCreateTodo()
                }
              }}
            />
            <Button onClick={onCreateTodo} disabled={isPending || !title.trim()}>
              Add
            </Button>
          </div>

          {actionError ? <p className="text-sm text-destructive">{actionError}</p> : null}

          {isLoading ? <p className="text-sm text-muted-foreground">Loading todos...</p> : null}
          {isError ? <p className="text-sm text-destructive">Failed to load todos.</p> : null}

          {!isLoading && todos.length === 0 ? (
            <p className="text-sm text-muted-foreground">No todos yet.</p>
          ) : null}

          <ul className="space-y-2">
            {todos.map((item) => (
              <li key={item.id} className="flex items-center gap-3 rounded-md border px-3 py-2">
                <Checkbox
                  checked={item.completed}
                  onCheckedChange={(checked) => onToggleTodo(item.id, Boolean(checked))}
                  aria-label={`Toggle ${item.title}`}
                />
                <span className={item.completed ? "line-through text-muted-foreground" : ""}>{item.title}</span>
                <Button
                  variant="ghost"
                  className="ml-auto"
                  onClick={() => onDeleteTodo(item.id)}
                  disabled={isPending}
                >
                  Delete
                </Button>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}
