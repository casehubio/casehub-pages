import { test, expect } from "@playwright/test";
import { openSample, getComponentStatuses, expectNoErrors } from "./helpers";

test.describe("Graph Editing parity", () => {
  test("Basic Pipeline — renders nodes and edges", async ({ page }) => {
    await openSample(page, "Basic Pipeline");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);

    const hasGraph = await page.evaluate(() => {
      const target = document.getElementById("sample-target")!;
      return target.querySelector("svg, canvas") !== null;
    });
    expect(hasGraph).toBe(true);
  });

  test("Interactive Editing — renders interactive graph", async ({ page }) => {
    await openSample(page, "Interactive Editing");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);
  });

  test("Multi Select — renders graph with selection support", async ({ page }) => {
    await openSample(page, "Multi Select");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);
  });

  test("Nested Pipeline — renders nested graph structure", async ({ page }) => {
    await openSample(page, "Nested Pipeline");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);
  });
});
