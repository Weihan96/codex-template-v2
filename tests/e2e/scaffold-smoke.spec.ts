import { expect, test } from "@playwright/test"

test("home page renders scaffold entrypoints", async ({ page }) => {
  await page.goto("/")

  await expect(page.getByText("Scaffold ready")).toBeVisible()
  await expect(page.getByRole("link", { name: "Sign in" })).toBeVisible()
  await expect(page.getByRole("link", { name: "Create account" })).toBeVisible()
})

test("cloudinary smoke page loads", async ({ page }) => {
  await page.goto("/cloudinary-smoke")

  await expect(page.getByText("Cloudinary smoke check")).toBeVisible()
  await expect(page.getByText("Status:")).toBeVisible()
})
