import { test, expect } from "@playwright/test";

test.describe("Validate home page", () => {

  test.beforeEach(async ({ page }) => {
    await page.goto("https://automationexercise.com/");
  });

  test("Check homepage title", async ({ page }) => {
    await expect(page).toHaveTitle("Automation Exercise");
  });

});
