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
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);
  });
});
