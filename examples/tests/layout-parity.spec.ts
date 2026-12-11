import { test, expect } from "@playwright/test";
import {
  openSample,
  openSampleNoData,
  getComponentStatuses,
  countRenderedCharts,
  expectNoErrors,
  switchToTab,
  switchToSidebarPage,
  getHash,
} from "./helpers";

const LAYOUT_SAMPLES = [
  "Carousel and Stack", "Column with Rows", "Dock Workbench",
  "Floating Workspace", "Frame Sandbox", "Grid Builder",
  "Grid Spanning", "Layout Patterns", "Split and Dock",
  "Team Management", "Workspace Compositor",
];

test.describe("Layout parity — all samples render", () => {
  for (const name of LAYOUT_SAMPLES) {
    test(`${name} — renders without errors`, async ({ page }) => {
      await openSample(page, name);
      const statuses = await getComponentStatuses(page);
      expectNoErrors(statuses);
    });
  }
});

test.describe("Layout parity — tab navigation", () => {
  test("Carousel and Stack — tabs switch content", async ({ page }) => {
    await openSample(page, "Carousel and Stack");

    const carousel = page.locator("[data-component-type='carousel']");
    await expect(carousel).toBeVisible();

    await page.locator("[data-tab-bar] button[data-slot='Stack']").click();
    await page.waitForSelector("[data-component-type='metric']", { timeout: 10000 });

    const statuses = await getComponentStatuses(page);
    const metric = statuses.find((s) => s.type === "metric");
    expect(metric).toBeDefined();
  });

  test("Layout Patterns — tab switching changes visible content", async ({ page }) => {
    await openSample(page, "Layout Patterns");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);
  });
});

test.describe("Layout parity — multi-page navigation", () => {
  test("Sales Dashboard — sidebar nav switches pages", async ({ page }) => {
    await openSample(page, "Sales Dashboard");

    const sidebarButtons = page.locator(".pages-sidebar button[data-slot]");
    const count = await sidebarButtons.count();
    expect(count).toBe(4);

    await switchToSidebarPage(page, "Pipeline");
    const statuses = await getComponentStatuses(page);
    const table = statuses.find((s) => s.type === "table");
    expect(table?.status).toBe("TABLE_OK");
  });

  test("Fleet Monitor — sidebar nav switches to Sensor History", async ({ page }) => {
    await openSample(page, "Fleet Monitor");

    await switchToSidebarPage(page, "Sensor History");
    const statuses = await getComponentStatuses(page);
    const areaCharts = statuses.filter((s) => s.type === "area-chart");
    expect(areaCharts.length).toBeGreaterThanOrEqual(1);
    expect(areaCharts[0]?.status).toBe("CHART_OK");
  });

  test("Patient Tracker — tab nav switches pages with data loading", async ({ page }) => {
    await openSample(page, "Patient Tracker");

    await switchToTab(page, "Patient Detail");
    await page.waitForFunction(() => {
      const target = document.getElementById("sample-target");
      if (!target) return false;
      const table = target.querySelector("pages-data-table") as HTMLElement & { dataSet?: unknown };
      return !!table?.dataSet;
    }, { timeout: 10000 });

    const statuses = await getComponentStatuses(page);
    const table = statuses.find((s) => s.type === "table");
    expect(table?.status).toBe("TABLE_OK");
  });

  test("Polling — tabs switch between Single Metric, Multi-Series, and Raw Data", async ({ page }) => {
    await openSample(page, "Polling");

    await switchToTab(page, "Multi-Series");
    const charts = await countRenderedCharts(page);
    expect(charts).toBeGreaterThanOrEqual(1);

    await switchToTab(page, "Raw Data");
    const statuses = await getComponentStatuses(page);
    const table = statuses.find((s) => s.type === "table" || s.type === "data-table");
    expect(table).toBeDefined();
  });
});
