import { test, expect } from "@playwright/test";
import { clickSample, openSampleNoData, getComponentStatuses, expectNoErrors } from "./helpers";

test.describe("Server parity — WS-based samples (mocked)", () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      const OrigWS = window.WebSocket;
      (window as any).WebSocket = function (url: string, protocols?: string | string[]) {
        const redirected = url.replace("localhost:8090", "localhost:8082");
        return new OrigWS(redirected, protocols);
      } as any;
      (window as any).WebSocket.prototype = OrigWS.prototype;
      Object.defineProperty((window as any).WebSocket, "CONNECTING", { value: 0 });
      Object.defineProperty((window as any).WebSocket, "OPEN", { value: 1 });
      Object.defineProperty((window as any).WebSocket, "CLOSING", { value: 2 });
      Object.defineProperty((window as any).WebSocket, "CLOSED", { value: 3 });
    });
  });

  test("Live Event Stream — receives data via WS mock", async ({ page }) => {
    await openSampleNoData(page, "Live Event Stream");

    await page.waitForFunction(
      () => {
        const target = document.getElementById("sample-target");
        if (!target) return false;
        const table = target.querySelector("pages-data-table") as HTMLElement & {
          dataSet?: { rows?: unknown[] };
        };
        return (table?.dataSet?.rows?.length ?? 0) > 0;
      },
      { timeout: 15000 }
    );

    const statuses = await getComponentStatuses(page);
    const table = statuses.find(
      (s) => s.type === "table" || s.type === "data-table"
    );
    expect(table).toBeDefined();
    expect(table?.status).toBe("TABLE_OK");
  });

  test("Reconnect Replay — renders metric and table with WS data", async ({ page }) => {
    await openSampleNoData(page, "Reconnect Replay");

    await page.waitForFunction(
      () => {
        const target = document.getElementById("sample-target");
        if (!target) return false;
        const table = target.querySelector("pages-data-table") as HTMLElement & {
          dataSet?: { rows?: unknown[] };
        };
        return (table?.dataSet?.rows?.length ?? 0) > 0;
      },
      { timeout: 15000 }
    );

    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);
  });

  test("Multi-Topic Dashboard — receives multi-topic data", async ({ page }) => {
    await openSampleNoData(page, "Multi-Topic Dashboard");

    await page.waitForFunction(
      () => {
        const target = document.getElementById("sample-target");
        if (!target) return false;
        const table = target.querySelector("pages-data-table") as HTMLElement & {
          dataSet?: { rows?: unknown[] };
        };
        return (table?.dataSet?.rows?.length ?? 0) > 0;
      },
      { timeout: 15000 }
    );

    const statuses = await getComponentStatuses(page);
    const table = statuses.find(
      (s) => s.type === "table" || s.type === "data-table"
    );
    expect(table).toBeDefined();
  });
});

test.describe("Server parity — Apps Within Apps", () => {
  test("Apps Within Apps — renders nested application", async ({ page }) => {
    // This sample is a standalone page (apps-demo.html) shown in an iframe, not a YAML site.
    await page.goto("/");
    await page.locator("#sample-count").waitFor();
    await clickSample(page, "Apps Within Apps");
    await expect(page.locator("#sample-target[data-loaded] iframe")).toBeVisible();
  });
});

test.describe("Server parity — Prometheus Metrics (server-query)", () => {
  test.skip("Prometheus Metrics — requires running Quarkus server", () => {
    // This sample uses serverQuery: true which requires the full Quarkus backend.
    // Skip in CI — tested against real server in integration environments.
  });
});
