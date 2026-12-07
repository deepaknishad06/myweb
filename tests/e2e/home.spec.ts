import { expect, test } from "@playwright/test";

test("home page exposes Deepak's portfolio and navigation", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /I build web apps that are/i })).toBeVisible();
  if ((page.viewportSize()?.width ?? 1024) <= 680) {
    await page.getByRole("button", { name: "Open navigation menu" }).click();
    await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toBeVisible();
  } else {
    await expect(page.getByRole("navigation", { name: "Main navigation" })).toBeVisible();
  }
  await expect(
    page.getByRole("heading", { name: /web solutions built around your needs/i }),
  ).toBeAttached();
  await expect(page.getByRole("link", { name: /WhatsApp Bulk Messaging SaaS/i })).toBeAttached();
});

test("project and development-note routes render server content", async ({ page }) => {
  await page.goto("/work/whatsapp-bulk-messaging-saas");
  await expect(page.getByRole("heading", { name: /WhatsApp Bulk Messaging SaaS/i })).toBeVisible();
  await page.goto("/blog/designing-useful-crm-workflows");
  await expect(
    page.getByRole("heading", { name: /Designing useful CRM workflows/i }),
  ).toBeVisible();
});

test("unknown routes return the portfolio not-found experience", async ({ page }) => {
  const response = await page.goto("/not-a-real-place");
  expect(response?.status()).toBe(404);
  await expect(
    page.getByRole("heading", { name: /this page wandered off the path/i }),
  ).toBeVisible();
});
