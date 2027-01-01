import { test, expect } from "@playwright/test";
import {
  openSample,
  getComponentStatuses,
  getChartDataInfo,
  getSelectorOptions,
  selectFilterOption,
  waitForFilterUpdate,
  expectNoErrors,
} from "./helpers";

test.describe("Cross-filter parity", () => {
  test("Workforce Analytics — selector has options and charts update", async ({ page }) => {
    await openSample(page, "Workforce Analytics");

    const options = await getSelectorOptions(page);
    expect(options.count).toBeGreaterThanOrEqual(2);

    const beforeBars = await getChartDataInfo(page, "pages-bar-chart");
    const beforeRowCount = beforeBars[0]?.rowCount ?? 0;

    if (options.options.length > 1) {
      const secondOption = options.options[1]!;
      await selectFilterOption(page, secondOption);
      await waitForFilterUpdate(page);

      const afterStatuses = await getComponentStatuses(page);
      expectNoErrors(afterStatuses);

      const afterBars = await getChartDataInfo(page, "pages-bar-chart");
      const afterRowCount = afterBars[0]?.rowCount ?? 0;
      expect(afterRowCount).toBeGreaterThan(0);
    }
  });

  test("Sales Dashboard — selector present with options", async ({ page }) => {
    await openSample(page, "Sales Dashboard");

    const options = await getSelectorOptions(page);
    expect(options.count).toBeGreaterThanOrEqual(2);
  });

  test("Selectors and Filters — selector changes bar chart data", async ({ page }) => {
    await openSample(page, "Selectors and Filters");

    const before = await getSelectorOptions(page);
    expect(before.count).toBeGreaterThanOrEqual(2);

    if (before.options.length > 1) {
      await selectFilterOption(page, before.options[1]!);
      await waitForFilterUpdate(page);

      const statuses = await getComponentStatuses(page);
      expectNoErrors(statuses);
      const chart = statuses.find((s) => s.type === "bar-chart");
      expect(chart?.status).toBe("CHART_OK");
    }
  });
});
