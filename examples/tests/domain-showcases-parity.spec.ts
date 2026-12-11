import { test, expect } from "@playwright/test";
import {
  openSample,
  getComponentStatuses,
  countRenderedCharts,
  expectNoErrors,
} from "./helpers";

const REMAINING_DOMAIN_SAMPLES = [
  "apps-management", "contacts", "FIFA 2022 Goals",
  "Github Repositories", "helpdesk", "Most Spoken Languages",
  "platform", "Podman Stats", "tasks",
];

test.describe("Domain Showcases parity — remaining samples", () => {
  for (const name of REMAINING_DOMAIN_SAMPLES) {
    test(`${name} — renders without errors`, async ({ page }) => {
      await openSample(page, name);
      const statuses = await getComponentStatuses(page);
      expectNoErrors(statuses);
    });
  }
});

test.describe("Domain Showcases parity — data assertions", () => {
  test("FIFA 2022 Goals — renders metrics with substituted titles", async ({ page }) => {
    await openSample(page, "FIFA 2022 Goals");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);

    const metrics = statuses.filter((s) => s.type === "metric");
    expect(metrics.length).toBeGreaterThanOrEqual(1);

    const metricText = await page.evaluate(() => {
      const els = document.querySelectorAll("pages-metric");
      return Array.from(els)
        .map((el) => el.shadowRoot?.textContent || "")
        .join(" ");
    });
    expect(metricText).not.toContain("${title}");
  });

  test("Github Repositories — renders chart and table with data", async ({ page }) => {
    await openSample(page, "Github Repositories");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);

    const chart = statuses.find((s) => s.type === "bar-chart");
    expect(chart?.status).toBe("CHART_OK");

    const table = statuses.find((s) => s.type === "table");
    expect(table?.status).toBe("TABLE_OK");
  });

  test("Most Spoken Languages — renders HTML, chart, and table", async ({ page }) => {
    await openSample(page, "Most Spoken Languages");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);

    const html = statuses.find((s) => s.type === "html");
    expect(html?.status).toBe("OK");

    const chart = statuses.find((s) => s.type === "bar-chart");
    expect(chart?.status).toBe("CHART_OK");

    const table = statuses.find((s) => s.type === "table");
    expect(table?.status).toBe("TABLE_OK");
  });
});
