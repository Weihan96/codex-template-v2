import { HydrationBoundary, QueryClient, dehydrate } from "@tanstack/react-query"

import { QUERY_KEYS } from "@/config/query-keys"
import { TodosClient } from "@/features/todos/todos-client"
import { requireServerSession } from "@/server/session"
import { listTodosForUser } from "@/server/todos/service"

export const dynamic = "force-dynamic"

export default async function DashboardPage() {
  const session = await requireServerSession()
  const queryClient = new QueryClient()

  await queryClient.prefetchQuery({
    queryKey: QUERY_KEYS.todos(session.user.id),
    queryFn: () => listTodosForUser(session.user.id),
  })

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <TodosClient userId={session.user.id} userName={session.user.name ?? session.user.email} />
    </HydrationBoundary>
  )
}
