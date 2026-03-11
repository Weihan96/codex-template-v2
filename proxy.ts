import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

import { ROUTES } from "@/config/routes"

export function proxy(request: NextRequest) {
  const hasSessionCookie =
    Boolean(request.cookies.get("better-auth.session_token")?.value) ||
    Boolean(request.cookies.get("__Secure-better-auth.session_token")?.value)

  if (!hasSessionCookie && request.nextUrl.pathname.startsWith(ROUTES.dashboard)) {
    return NextResponse.redirect(new URL(ROUTES.signIn, request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/dashboard/:path*"],
}
