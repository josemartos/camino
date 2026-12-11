import { expect, test } from "@playwright/test";

// Screenshot baselines are rendered on Linux only (CI). Never generate them on macOS.
test.skip(!process.env.CI, "Screenshot tests run only in CI (Linux)");

test.use({ viewport: { width: 375, height: 812 } });

test("@visual home page at 375px", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveScreenshot("home-375.png", { animations: "disabled" });
});
