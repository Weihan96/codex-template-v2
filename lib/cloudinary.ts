import { env } from "@/config/env"

export const cloudinaryConfig = {
  cloudName: env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ?? env.CLOUDINARY_CLOUD_NAME ?? "",
}

export function isCloudinaryConfigured() {
  return Boolean(cloudinaryConfig.cloudName)
}
