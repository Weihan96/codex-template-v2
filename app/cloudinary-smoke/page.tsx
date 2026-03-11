import { CldImage } from "next-cloudinary"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { cloudinaryConfig, isCloudinaryConfigured } from "@/lib/cloudinary"

export default function CloudinarySmokePage() {
  const enabled = isCloudinaryConfigured()

  return (
    <main className="mx-auto grid min-h-svh w-full max-w-3xl place-items-center p-6">
      <Card className="w-full">
        <CardHeader>
          <CardTitle>Cloudinary smoke check</CardTitle>
          <CardDescription>Confirms the selected media integration is configured.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm">
            Status: <strong>{enabled ? "configured" : "missing cloud name"}</strong>
          </p>

          {enabled ? (
            <CldImage
              src="samples/landscapes/nature-mountains"
              alt="Cloudinary sample"
              width="960"
              height="540"
              sizes="(max-width: 640px) 100vw, 640px"
            />
          ) : (
            <p className="text-sm text-muted-foreground">
              Set `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` (or `CLOUDINARY_CLOUD_NAME`) to enable image rendering.
            </p>
          )}

          <p className="text-xs text-muted-foreground">Cloud name value: {cloudinaryConfig.cloudName || "(empty)"}</p>
        </CardContent>
      </Card>
    </main>
  )
}
