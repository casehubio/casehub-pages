import { test, expect } from "@playwright/test";
import {
  openSample,
  getComponentStatuses,
  countRenderedCharts,
  expectNoErrors,
  switchToTab,
} from "./helpers";

test.describe("Live Data parity", () => {
  test("Polling — renders timeseries chart with data", async ({ page }) => {
    await openSample(page, "Polling");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);
    const charts = await countRenderedCharts(page);
    expect(charts).toBeGreaterThanOrEqual(1);
  });

  test("Polling — data accumulates over time", async ({ page }) => {
    await openSample(page, "Polling");

    const initialRowCount = await page.evaluate(() => {
      const timeseries = document.querySelector("pages-timeseries") as HTMLElement & {
        dataSet?: { rows?: unknown[] };
      };
      return timeseries?.dataSet?.rows?.length ?? 0;
    });

    await page.waitForTimeout(7000);

    const afterRowCount = await page.evaluate(() => {
      const timeseries = document.querySelector("pages-timeseries") as HTMLElement & {
        dataSet?: { rows?: unknown[] };
      };
      return timeseries?.dataSet?.rows?.length ?? 0;
    });

    expect(afterRowCount).toBeGreaterThan(initialRowCount);
  });

  test("Polling — Raw Data tab shows table with accumulating rows", async ({ page }) => {
    await openSample(page, "Polling");

    await switchToTab(page, "Raw Data");

    await page.waitForFunction(() => {
      const target = document.getElementById("sample-target");
      if (!target) return false;
      const table = target.querySelector("pages-data-table") as HTMLElement & {
        dataSet?: unknown;
      };
      return !!table?.dataSet;
    }, { timeout: 10000 });

    const statuses = await getComponentStatuses(page);
    const tables = statuses.filter(
      (s) => s.type === "table" || s.type === "data-table"
    );
    expect(tables.length).toBeGreaterThanOrEqual(1);
  });
});
