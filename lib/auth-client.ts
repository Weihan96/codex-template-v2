"use client"

import { createAuthClient } from "better-auth/react"

import { ROUTES } from "@/config/routes"

export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
})

export async function signOutToHome() {
  await authClient.signOut()
  window.location.assign(ROUTES.home)
}
