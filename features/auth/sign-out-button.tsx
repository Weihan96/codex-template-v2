"use client"

import { useTransition } from "react"

import { Button } from "@/components/ui/button"
import { signOutToHome } from "@/lib/auth-client"

export function SignOutButton() {
  const [isPending, startTransition] = useTransition()

  return (
    <Button
      variant="outline"
      disabled={isPending}
      onClick={() => {
        startTransition(async () => {
          await signOutToHome()
        })
      }}
    >
      {isPending ? "Signing out..." : "Sign out"}
    </Button>
  )
}
