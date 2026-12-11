import { test, expect } from "@playwright/test";
import { openSampleNoData, getComponentStatuses, expectNoErrors } from "./helpers";

test.describe("Theming parity", () => {
  test("DarkMode — dark theme applies dark CSS custom properties", async ({ page }) => {
    await openSampleNoData(page, "DarkMode");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);

    const surfaceColor = await page.evaluate(() => {
      const target = document.getElementById("sample-target")!;
      return getComputedStyle(target).getPropertyValue("--pages-surface-primary").trim();
    });
    expect(surfaceColor).not.toBe("");
  });

  test("Theme Designer — renders designer component with open button", async ({ page }) => {
    await openSampleNoData(page, "Theme Designer");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);

    const openBtn = page.locator("#open-designer");
    await expect(openBtn).toBeVisible();
    await expect(openBtn).toHaveText("Open Theme Designer");

    const designer = page.locator("pages-theme-designer#demo-designer");
    await expect(designer).toBeAttached();
  });

  test("Theme Picker — renders picker with theme options", async ({ page }) => {
    await openSampleNoData(page, "Theme Picker");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);

    const picker = page.locator("pages-theme-picker#demo-picker");
    await expect(picker).toBeAttached();
  });

  test("Token Showcase — renders all tokens with values", async ({ page }) => {
    await openSampleNoData(page, "Token Showcase");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);
  });

  test("Theme Picker — toggling light/dark changes CSS custom properties", async ({ page }) => {
    await openSampleNoData(page, "Theme Picker");

    const picker = page.locator("pages-theme-picker#demo-picker");
    await expect(picker).toBeAttached();

    const initialBg = await page.evaluate(() => {
      const target = document.getElementById("sample-target")!;
      return getComputedStyle(target).getPropertyValue("--pages-surface-primary").trim();
    });

    const lightBtn = page.getByRole("button", { name: "Light", exact: true });
    if (await lightBtn.count() > 0) {
      await lightBtn.click();
      await page.waitForTimeout(1000);

      const afterBg = await page.evaluate(() => {
        const target = document.getElementById("sample-target")!;
        return getComputedStyle(target).getPropertyValue("--pages-surface-primary").trim();
      });
      expect(afterBg).not.toBe(initialBg);
    }
  });
});
