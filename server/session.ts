import { headers } from "next/headers"
import { redirect } from "next/navigation"

import { ROUTES } from "@/config/routes"
import { auth } from "@/server/auth"

export async function getServerSession() {
  return auth.api.getSession({ headers: await headers() })
}

export async function requireServerSession() {
  const session = await getServerSession()

  if (!session) {
    redirect(ROUTES.signIn)
  }

  return session
}
