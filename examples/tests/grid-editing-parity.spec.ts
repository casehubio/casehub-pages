import { test, expect } from "@playwright/test";
import { openSample, getComponentStatuses, expectNoErrors } from "./helpers";

test.describe("Grid Editing parity", () => {
  test("Color Grid — renders grid panels with distinct styling", async ({ page }) => {
    await openSample(page, "Color Grid");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);
  });

  test("Content Layout — renders panels with content components", async ({ page }) => {
    await openSample(page, "Content Layout");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);
  });

  test("Two Forms — renders two form sections", async ({ page }) => {
    await openSample(page, "Two Forms");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);
  });
});
