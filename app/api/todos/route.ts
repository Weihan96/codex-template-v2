import { NextResponse } from "next/server"

import { listTodosForUser } from "@/server/todos/service"
import { getServerSession } from "@/server/session"

export async function GET() {
  const session = await getServerSession()

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const todos = await listTodosForUser(session.user.id)

  return NextResponse.json({ todos })
}
