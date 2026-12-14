import { test, expect } from "@playwright/test";

test("it should persist the dark theme when selected and the page reloads", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /change theme/i }).first().click();
  await page.getByRole("menuitemradio", { name: /dark/i }).click();

  const html = page.locator("html");
  await expect(html).toHaveAttribute("data-theme", "dark");

  await page.reload();
  await expect(html).toHaveAttribute("data-theme", "dark");
});
