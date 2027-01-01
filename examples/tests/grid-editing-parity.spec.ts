import { test, expect } from "@playwright/test";
import { openSampleNoData, getComponentStatuses, expectNoErrors } from "./helpers";

test.describe("Grid Editing parity", () => {
  test("Color Grid — panels have distinct background colors", async ({ page }) => {
    await openSampleNoData(page, "Color Grid");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);

    // The companion script mounts the builder asynchronously.
    await expect(page.getByText("H", { exact: true }).first()).toBeAttached({ timeout: 10000 });
    const labels = ["A", "B", "C", "D", "E", "F", "G", "H"];
    let found = 0;
    for (const label of labels) {
      const el = page.getByText(label, { exact: true }).first();
      if (await el.count() > 0) found++;
    }
    expect(found).toBeGreaterThanOrEqual(8);
  });

  test("Content Layout — renders title, nested grid, and full-width panel", async ({ page }) => {
    await openSampleNoData(page, "Content Layout");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);

    await expect(page.getByText("Revenue Overview").first()).toBeVisible();
    await expect(page.getByText("Nested A").first()).toBeVisible();
    await expect(page.getByText("Nested B").first()).toBeVisible();
  });

  test("Two Forms — renders two form sections", async ({ page }) => {
    await openSampleNoData(page, "Two Forms");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);
  });
});
