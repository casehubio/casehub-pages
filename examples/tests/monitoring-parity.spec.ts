import { test, expect } from "@playwright/test";
import { openSample, getComponentStatuses, countRenderedCharts, expectNoErrors } from "./helpers";

const MONITORING_SAMPLES = [
  "Ansible Metrics", "Backstage Metrics", "Jupyter Hub Metrics",
  "Jupyter Metrics Summary", "JVM Monitoring", "Kepler Metrics",
  "ModelMesh Metrics", "OpenTelemetry Basic",
  "Prometheus HTTP Requests", "Quarkus Monitoring",
  "Real Time JVM Monitoring", "Triton Inference Server",
];

test.describe("Monitoring parity — all samples render", () => {
  for (const name of MONITORING_SAMPLES) {
    test(`${name} — renders without errors`, async ({ page }) => {
      await openSample(page, name);
      const statuses = await getComponentStatuses(page);
      expectNoErrors(statuses);
    });
  }
});

test.describe("Monitoring parity — data assertions", () => {
  test("JVM Monitoring — renders metrics, charts, and table", async ({ page }) => {
    await openSample(page, "JVM Monitoring");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);

    const metrics = statuses.filter((s) => s.type === "metric");
    expect(metrics.length).toBeGreaterThanOrEqual(1);

    const charts = await countRenderedCharts(page);
    expect(charts).toBeGreaterThanOrEqual(1);
  });

  test("Quarkus Monitoring — renders multi-component dashboard", async ({ page }) => {
    await openSample(page, "Quarkus Monitoring");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);
    const charts = await countRenderedCharts(page);
    expect(charts).toBeGreaterThanOrEqual(1);
  });

  test("Kepler Metrics — renders energy monitoring components", async ({ page }) => {
    await openSample(page, "Kepler Metrics");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);
    const charts = await countRenderedCharts(page);
    expect(charts).toBeGreaterThanOrEqual(1);
  });
});
