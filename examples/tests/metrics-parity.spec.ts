import { test, expect } from "@playwright/test";
import {
  openSample,
  getComponentStatuses,
  countRenderedCharts,
  expectNoErrors,
  switchToTab,
} from "./helpers";

test.describe("Metrics parity", () => {
  test("Badges and Countdown — renders badge and countdown components", async ({ page }) => {
    await openSample(page, "Badges and Countdown");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);
  });

  test("Metric Patterns — renders metric components with values", async ({ page }) => {
    await openSample(page, "Metric Patterns");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);
    const metrics = statuses.filter((s) => s.type === "metric");
    expect(metrics.length).toBeGreaterThanOrEqual(1);
    expect(metrics.every((m) => m.status === "RENDERED")).toBe(true);
  });

  test("Metrics and Gauges — renders meters with canvas", async ({ page }) => {
    await openSample(page, "Metrics and Gauges");
    await switchToTab(page, "Meter");
    await page.waitForFunction(() => !!document.querySelector("#sample-target pages-meter")?.shadowRoot?.querySelector("canvas"));
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);
    const charts = await countRenderedCharts(page);
    expect(charts).toBeGreaterThanOrEqual(1);
  });
});
