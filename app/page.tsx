import Link from "next/link"

import { ROUTES } from "@/config/routes"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function HomePage() {
  return (
    <main className="mx-auto grid min-h-svh w-full max-w-3xl place-items-center p-6">
      <Card className="w-full">
        <CardHeader>
          <CardTitle>Scaffold ready</CardTitle>
          <CardDescription>
            Next.js + TypeScript + Tailwind + shadcn/ui + Drizzle + Better Auth + TanStack Query.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <Button asChild>
              <Link href={ROUTES.signIn}>Sign in</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href={ROUTES.signUp}>Create account</Link>
            </Button>
            <Button variant="secondary" asChild>
              <Link href={ROUTES.cloudinarySmoke}>Cloudinary smoke</Link>
            </Button>
          </div>

          <p className="text-sm text-muted-foreground">
            This route intentionally renders official shadcn components and links to all scaffolded flows.
          </p>
        </CardContent>
      </Card>
    </main>
  )
}
