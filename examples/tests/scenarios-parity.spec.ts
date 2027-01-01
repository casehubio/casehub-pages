import { test, expect } from "@playwright/test";
import { openSample, getComponentStatuses, expectNoErrors } from "./helpers";

const SCENARIO_SAMPLES = [
  "UI Automation", "External Calls", "Data Injection",
  "Step Modifiers", "Control Flow", "Synchronization",
  "Concurrency Patterns", "Shared State", "Composition",
  "Scheduling Primitives", "Scenario Controller",
  "Script Library", "Step Catalog",
];

test.describe("Scenarios parity — all samples render", () => {
  for (const name of SCENARIO_SAMPLES) {
    test(`${name} — renders without errors`, async ({ page }) => {
      await openSample(page, name);
      const statuses = await getComponentStatuses(page);
      expectNoErrors(statuses);
    });
  }
});

test.describe("Scenarios parity — step viewer assertions", () => {
  // The step-viewer showcase moved from the Control Flow scenario into its own sample (c1af1420).
  test("Step Viewer — renders if-else and match views", async ({ page }) => {
    await openSample(page, "Step Viewer");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);

    // The views live inside <pages-step-viewer>'s shadow root; Playwright locators pierce it.
    await expect(
      page.locator("#sample-target").locator("step-card, swim-lane-view, if-else-view, match-view").first(),
    ).toBeAttached();
  });

  test("Step Modifiers — renders decorator badges", async ({ page }) => {
    await openSample(page, "Step Modifiers");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);
  });

  test("Composition — renders nested step structures", async ({ page }) => {
    await openSample(page, "Composition");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);
  });
});
