import { test, expect } from "@playwright/test";
import { openSample, openSampleNoData, getComponentStatuses, expectNoErrors } from "./helpers";

test.describe("Theming parity", () => {
  test("DarkMode — renders chart in dark theme", async ({ page }) => {
    await openSample(page, "DarkMode");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);
  });

  test("Theme Designer — renders theme editing interface", async ({ page }) => {
    await openSampleNoData(page, "Theme Designer");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);
  });

  test("Theme Picker — renders picker with theme options", async ({ page }) => {
    await openSample(page, "Theme Picker");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);
  });

  test("Token Showcase — renders all tokens with values", async ({ page }) => {
    await openSampleNoData(page, "Token Showcase");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);
  });

  test("Theme Picker — selecting a theme changes CSS custom properties", async ({ page }) => {
    await openSample(page, "Theme Picker");

    const initialBg = await page.evaluate(() => {
      const target = document.getElementById("sample-target")!;
      return getComputedStyle(target).getPropertyValue("--pages-surface-primary").trim();
    });

    const selector = page.locator("pages-selector");
    if (await selector.count() > 0) {
      const select = selector.first().locator("select").first();
      const options = await select.evaluate((sel: HTMLSelectElement) =>
        Array.from(sel.options).map((o) => o.textContent ?? "")
      );
      if (options.length > 1) {
        await select.selectOption({ index: 1 });
        await page.waitForTimeout(1000);

        const afterBg = await page.evaluate(() => {
          const target = document.getElementById("sample-target")!;
          return getComputedStyle(target).getPropertyValue("--pages-surface-primary").trim();
        });
        expect(afterBg).not.toBe(initialBg);
      }
    }
  });
});
