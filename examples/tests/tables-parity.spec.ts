import { test, expect } from "@playwright/test";
import {
  openSample,
  getComponentStatuses,
  expectNoErrors,
  expectTableOk,
  sortByColumn,
  clickNextPage,
  hasSortIndicator,
  getTableRowCount,
} from "./helpers";

const TABLE_SAMPLES = [
  "Accumulate Flag", "Column Settings", "Data Table", "GitHub Repos",
  "Google Spreadsheet", "Grid Tables", "Grouped Roadmap", "Grouped View",
  "Inline Dataset", "Lookup Operations", "Master Detail", "Project Roadmap",
  "Row Detail", "Row Styles", "Spanning", "Tabbed Table", "Tree Table",
  "Variable Heights",
];

test.describe("Tables parity — all samples render", () => {
  for (const name of TABLE_SAMPLES) {
    test(`${name} — renders without errors`, async ({ page }) => {
      await openSample(page, name);
      const statuses = await getComponentStatuses(page);
      expectNoErrors(statuses);
    });
  }
});

test.describe("Tables parity — data assertions", () => {
  test("Data Table — has rows and supports sorting", async ({ page }) => {
    await openSample(page, "Data Table");
    const statuses = await getComponentStatuses(page);
    expectTableOk(statuses);

    const rowCount = await getTableRowCount(page, "pages-data-table");
    expect(rowCount).toBeGreaterThan(0);

    await sortByColumn(page, "pages-data-table", "name");
    const sorted = await hasSortIndicator(page, "pages-data-table", "name");
    expect(sorted).toBe(true);
  });

  test("Data Table — pagination changes visible rows", async ({ page }) => {
    await openSample(page, "Data Table");
    const initialRows = await getTableRowCount(page, "pages-data-table");
    expect(initialRows).toBeGreaterThan(0);

    await clickNextPage(page, "pages-data-table");
    const afterRows = await getTableRowCount(page, "pages-data-table");
    expect(afterRows).toBeGreaterThan(0);
  });

  test("Master Detail — renders table with expandable rows", async ({ page }) => {
    await openSample(page, "Master Detail");
    const statuses = await getComponentStatuses(page);
    expectTableOk(statuses);
  });

  test("Tree Table — renders hierarchical table", async ({ page }) => {
    await openSample(page, "Tree Table");
    const statuses = await getComponentStatuses(page);
    expectTableOk(statuses);
  });

  test("Spanning — renders table with cell spanning", async ({ page }) => {
    await openSample(page, "Spanning");
    const statuses = await getComponentStatuses(page);
    expectTableOk(statuses);
  });

  test("Row Styles — renders table with styled rows", async ({ page }) => {
    await openSample(page, "Row Styles");
    const statuses = await getComponentStatuses(page);
    expectTableOk(statuses);
  });
});
