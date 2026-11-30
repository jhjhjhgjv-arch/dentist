import { expect, test } from "@playwright/test";
import ar from "../messages/ar.json";
import en from "../messages/en.json";
import { clinic } from "../src/lib/config/clinic";

test("the placeholder routes use the locale in the URL", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/ar$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "ar");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(
    page.getByRole("heading", { name: clinic.name.ar }),
  ).toBeVisible();

  await page.goto("/en");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
  await expect(
    page.getByRole("heading", { name: clinic.name.en }),
  ).toBeVisible();

  await page.goto("/ar/dashboard");
  await expect(
    page.getByRole("heading", { name: ar.dashboard.title }),
  ).toBeVisible();

  await page.goto("/en/dashboard");
  await expect(
    page.getByRole("heading", { name: en.dashboard.title }),
  ).toBeVisible();
});
