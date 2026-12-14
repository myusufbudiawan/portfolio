import { test, expect } from "@playwright/test";

for (const path of ["/robots.txt", "/sitemap.xml"]) {
  test(`it should serve ${path} when requested`, async ({ request }) => {
    const response = await request.get(path);
    expect(response.status()).toBe(200);
  });
}

for (const path of ["/", "/work", "/about"]) {
  test(`it should set a document title when visiting ${path}`, async ({ page }) => {
    await page.goto(path);
    await expect(page).toHaveTitle(/.+/);
  });
}
