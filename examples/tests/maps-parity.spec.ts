import { test, expect } from "@playwright/test";
import {
  openSample,
  getComponentStatuses,
  expectNoErrors,
} from "./helpers";

test.describe("Maps parity", () => {
  test("Maps — renders map component", async ({ page }) => {
    await openSample(page, "Maps");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);
  });

  test("SVG Heatmap — renders SVG elements with data", async ({ page }) => {
    await openSample(page, "SVG Heatmap");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);

    const hasSvg = await page.evaluate(() => {
      const target = document.getElementById("sample-target")!;
      return target.querySelector("svg") !== null;
    });
    expect(hasSvg).toBe(true);
  });
});
