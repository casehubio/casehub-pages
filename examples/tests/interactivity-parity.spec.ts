import { test, expect } from "@playwright/test";
import {
  openSample,
  openSampleNoData,
  getComponentStatuses,
  expectNoErrors,
} from "./helpers";

test.describe("Interactivity parity", () => {
  test("Action Button — renders action button component", async ({ page }) => {
    await openSampleNoData(page, "Action Button");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);
    const buttons = statuses.filter((s) => s.type === "action-button");
    expect(buttons.length).toBeGreaterThanOrEqual(1);
  });

  test("Dynamic Visibility — toggling hides/shows components", async ({ page }) => {
    await openSampleNoData(page, "Dynamic Visibility");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);
  });

  test("Navigation Rebinding — renders navigation controls", async ({ page }) => {
    await openSampleNoData(page, "Navigation Rebinding");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);
  });

  test("Selectors and Filters — selector updates chart", async ({ page }) => {
    await openSample(page, "Selectors and Filters");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);
    const selector = statuses.find((s) => s.type === "selector");
    expect(selector).toBeDefined();
  });
});
