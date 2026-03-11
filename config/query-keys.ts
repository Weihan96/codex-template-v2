export const QUERY_KEYS = {
  todos: (userId: string) => ["todos", userId] as const,
} as const
