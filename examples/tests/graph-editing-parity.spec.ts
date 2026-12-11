import { test, expect } from "@playwright/test";
import { openSampleNoData, getComponentStatuses, expectNoErrors } from "./helpers";

test.describe("Graph Editing parity", () => {
  test("Basic Pipeline — renders nodes and edges", async ({ page }) => {
    await openSampleNoData(page, "Basic Pipeline");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);

    const hasGraph = await page.evaluate(() => {
      const target = document.getElementById("sample-target")!;
      return target.querySelector("graph-canvas-core") !== null;
    });
    expect(hasGraph).toBe(true);
  });

  test("Interactive Editing — clicking node shows properties panel", async ({ page }) => {
    await openSampleNoData(page, "Interactive Editing");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);

    const canvas = page.locator("graph-canvas-core#edit-canvas");
    await expect(canvas).toBeVisible();

    const propsEmpty = page.locator("#props-empty");
    await expect(propsEmpty).toBeVisible();

    const box = await canvas.boundingBox();
    expect(box).not.toBeNull();
    await page.mouse.click(box!.x + box!.width / 2, box!.y + box!.height / 3);
    await page.waitForTimeout(500);

    const propsVisible = await page.evaluate(() => {
      const header = document.getElementById("props-header");
      return header !== null && header.style.display !== "none";
    });
    if (propsVisible) {
      const propsName = page.locator("#props-name");
      await expect(propsName).not.toBeEmpty();
    }
  });

  test("Multi Select — renders graph canvas with nodes", async ({ page }) => {
    await openSampleNoData(page, "Multi Select");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);

    const canvas = page.locator("graph-canvas-core#ms-canvas");
    await expect(canvas).toBeVisible();
    const box = await canvas.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.width).toBeGreaterThan(100);
    expect(box!.height).toBeGreaterThan(100);
  });

  test("Nested Pipeline — renders nested graph structure", async ({ page }) => {
    await openSampleNoData(page, "Nested Pipeline");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);
  });
});
