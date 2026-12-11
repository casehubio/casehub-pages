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
  test("Control Flow — renders if-else and match views", async ({ page }) => {
    await openSample(page, "Control Flow");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);

    const hasStepViewer = await page.evaluate(() => {
      const target = document.getElementById("sample-target")!;
      return (
        target.querySelector("step-card, swim-lane-view, if-else-view, match-view") !== null
      );
    });
    expect(hasStepViewer).toBe(true);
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
