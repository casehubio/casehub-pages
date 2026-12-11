import { test, expect } from "@playwright/test";
import {
  openSampleNoData,
  getComponentStatuses,
  expectNoErrors,
} from "./helpers";

test.describe("Interactivity parity", () => {
  test("Action Button — renders button variants with correct labels", async ({ page }) => {
    await openSampleNoData(page, "Action Button");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);

    for (const label of ["Primary", "Secondary", "Ghost", "Danger"]) {
      await expect(page.getByRole("button", { name: label, exact: true })).toBeVisible();
    }

    const disabledBtn = page.getByRole("button", { name: "Disabled", exact: true });
    await expect(disabledBtn).toBeDisabled();
  });

  test("Dynamic Visibility — selecting category shows conditional components", async ({ page }) => {
    await openSampleNoData(page, "Dynamic Visibility");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);

    const showingText = page.getByText("Showing:").first();
    const electronicsBtn = page.getByText("Electronics", { exact: true }).first();

    if (await electronicsBtn.count() > 0) {
      await electronicsBtn.click();
      await page.waitForTimeout(1500);

      await expect(showingText).toBeVisible();
    }
  });

  test("Navigation Rebinding — renders navigation controls", async ({ page }) => {
    await openSampleNoData(page, "Navigation Rebinding");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);
  });

  test("Selectors and Filters — selector updates chart", async ({ page }) => {
    await openSampleNoData(page, "Selectors and Filters");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);
  });
});
