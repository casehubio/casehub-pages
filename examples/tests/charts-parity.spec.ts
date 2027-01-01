import { test, expect } from "@playwright/test";
import {
  openSample,
  getComponentStatuses,
  countRenderedCharts,
  getChartDataInfo,
  expectNoErrors,
  expectChartOk,
} from "./helpers";

test.describe("Charts parity", () => {
  test("Charts — renders bar, line, area, pie charts", async ({ page }) => {
    await openSample(page, "Charts");
    const charts = await countRenderedCharts(page);
    expect(charts).toBeGreaterThanOrEqual(4);
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);
  });

  test("Decal Pattern — renders bar chart with decal", async ({ page }) => {
    await openSample(page, "Decal Pattern");
    const statuses = await getComponentStatuses(page);
    expectChartOk(statuses, "bar-chart");
    expectNoErrors(statuses);
  });

  test("Density Heatmap — renders heatmap component", async ({ page }) => {
    await openSample(page, "Density Heatmap");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);
    const heatmaps = statuses.filter(
      (s) => s.status === "CHART_OK" || s.status === "RENDERED"
    );
    expect(heatmaps.length).toBeGreaterThanOrEqual(1);
  });

  test("ECharts Custom — renders custom echarts configuration", async ({ page }) => {
    await openSample(page, "ECharts Custom");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);
    const charts = await countRenderedCharts(page);
    expect(charts).toBeGreaterThanOrEqual(1);
  });

  test("Event Timeline — renders timeline component", async ({ page }) => {
    await openSample(page, "Event Timeline");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);
  });

  test("Heatmap — renders heatmap with canvas", async ({ page }) => {
    await openSample(page, "Heatmap");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);
    const charts = await countRenderedCharts(page);
    expect(charts).toBeGreaterThanOrEqual(1);
  });

  test("Histogram — renders bar chart", async ({ page }) => {
    await openSample(page, "Histogram");
    const statuses = await getComponentStatuses(page);
    expectChartOk(statuses, "bar-chart");
    expectNoErrors(statuses);
  });

  test("SPI Broadening — renders the service graph", async ({ page }) => {
    await openSample(page, "SPI Broadening");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);
    // The sample is a graph-canvas of services now, not a chart.
    await expect(page.locator("#sample-target pages-graph-canvas")).toBeVisible();
  });

  test("Timeline and Graph — renders both timeline and graph", async ({ page }) => {
    await openSample(page, "Timeline and Graph");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);
  });

  test("TimeSeries — renders timeseries chart with canvas", async ({ page }) => {
    await openSample(page, "TimeSeries");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);
    const charts = await countRenderedCharts(page);
    expect(charts).toBeGreaterThanOrEqual(1);
  });

  test("Treemap — renders treemap component", async ({ page }) => {
    await openSample(page, "Treemap");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);
    const charts = await countRenderedCharts(page);
    expect(charts).toBeGreaterThanOrEqual(1);
  });

  test("Charts — bar charts have numeric data columns", async ({ page }) => {
    await openSample(page, "Charts");
    const bars = await getChartDataInfo(page, "pages-bar-chart");
    expect(bars.length).toBeGreaterThanOrEqual(1);
    for (const bar of bars) {
      expect(bar.rowCount).toBeGreaterThan(0);
      expect(bar.hasNumericValues).toBe(true);
      expect(bar.canvasWidth).toBeGreaterThan(0);
    }
  });
});
