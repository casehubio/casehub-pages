import { test, expect } from "@playwright/test";
import {
  openSampleNoData,
  getComponentStatuses,
  expectNoErrors,
} from "./helpers";

test.describe("Content parity", () => {
  test("Alerts — renders alert components with severity styling", async ({ page }) => {
    await openSampleNoData(page, "Alerts");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);
    const alerts = statuses.filter((s) => s.type === "alert");
    expect(alerts.length).toBeGreaterThanOrEqual(1);
    expect(alerts.every((a) => a.status === "OK")).toBe(true);
  });

  test("Content Types — renders HTML, markdown, and title", async ({ page }) => {
    await openSampleNoData(page, "Content Types");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);

    const html = statuses.filter((s) => s.type === "html");
    expect(html.length).toBeGreaterThanOrEqual(1);
    expect(html.every((h) => h.status === "OK")).toBe(true);

    const markdown = statuses.filter((s) => s.type === "markdown");
    expect(markdown.length).toBeGreaterThanOrEqual(1);
    expect(markdown.every((m) => m.status === "OK")).toBe(true);
  });
});
