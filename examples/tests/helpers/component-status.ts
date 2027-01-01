import type { Page } from "@playwright/test";

export interface ComponentStatus {
  type: string;
  id: string;
  status: string;
  detail: string;
}

export interface ChartDataInfo {
  tag: string;
  columns: Array<{ id: string; type: string }>;
  rowCount: number;
  hasNumericValues: boolean;
  canvasWidth: number;
  canvasHeight: number;
}

export async function getComponentStatuses(
  page: Page
): Promise<ComponentStatus[]> {
  return page.evaluate(() => {
    const target = document.getElementById("sample-target")!;
    const results: Array<{
      type: string;
      id: string;
      status: string;
      detail: string;
    }> = [];
    const containers = target.querySelectorAll("[data-component-type]");
    for (const container of containers) {
      const type = (container as HTMLElement).dataset.componentType!;
      const id = (container as HTMLElement).dataset.componentId!;
      if (
        [
          "page", "panel", "tabs", "sidebar", "accordion",
          "carousel", "stack", "pills",
        ].includes(type)
      )
        continue;
      if (
        type === "html" || type === "title" || type === "markdown" ||
        type === "alert" || type === "action-button" || type === "badge"
      ) {
        // alert/badge/action-button render their text inside a shadow root.
        const text = (container.textContent ?? "") + (container.firstElementChild?.shadowRoot?.textContent ?? "");
        results.push({
          type,
          id,
          status: text.trim().length > 0 ? "OK" : "EMPTY",
          detail: text.trim().substring(0, 50),
        });
        continue;
      }
      const tagName = `pages-${type}`;
      const vizEl = container.querySelector(tagName) as HTMLElement & {
        error?: string;
        dataSet?: unknown;
      };
      if (!vizEl) {
        results.push({
          type, id,
          status: "NO_ELEMENT",
          detail: `<${tagName}> not found`,
        });
        continue;
      }
      if (vizEl.error) {
        results.push({
          type, id, status: "ERROR",
          detail: vizEl.error.substring(0, 80),
        });
      } else if (!vizEl.dataSet) {
        results.push({
          type, id, status: "NO_DATA",
          detail: vizEl.shadowRoot?.textContent?.substring(0, 50) ?? "",
        });
      } else if (vizEl.shadowRoot?.querySelector("canvas")) {
        results.push({
          type, id, status: "CHART_OK", detail: "echarts canvas",
        });
      } else if (vizEl.shadowRoot?.querySelector("table, [role=grid]")) {
        // pages-data-table renders a div[role=grid] rather than a <table>.
        const rows = vizEl.shadowRoot.querySelectorAll("tr, [role=row]").length;
        results.push({
          type, id, status: "TABLE_OK", detail: `${rows} rows`,
        });
      } else {
        results.push({
          type, id, status: "RENDERED",
          detail: vizEl.shadowRoot?.textContent?.substring(0, 50) ?? "",
        });
      }
    }
    return results;
  });
}

export async function getChartDataInfo(
  page: Page,
  selector: string
): Promise<ChartDataInfo[]> {
  return page.evaluate((sel) => {
    const target = document.getElementById("sample-target")!;
    const elements = target.querySelectorAll(sel);
    const results: Array<{
      tag: string;
      columns: Array<{ id: string; type: string }>;
      rowCount: number;
      hasNumericValues: boolean;
      canvasWidth: number;
      canvasHeight: number;
    }> = [];
    elements.forEach((el) => {
      const htmlEl = el as HTMLElement & {
        dataSet?: {
          columns?: Array<{ id: string; type: string }>;
          rows?: Array<{ cells: Array<{ type: string; value: unknown }> }>;
        };
      };
      const canvas = htmlEl.shadowRoot?.querySelector("canvas");
      const info = {
        tag: el.tagName.toLowerCase(),
        columns:
          htmlEl.dataSet?.columns?.map((c) => ({
            id: c.id,
            type: c.type,
          })) ?? [],
        rowCount: htmlEl.dataSet?.rows?.length ?? 0,
        hasNumericValues: false,
        canvasWidth: canvas?.width ?? 0,
        canvasHeight: canvas?.height ?? 0,
      };
      if (htmlEl.dataSet?.rows && htmlEl.dataSet.rows.length > 0) {
        info.hasNumericValues = htmlEl.dataSet.rows.some((r) =>
          r.cells.some((c) => c.type === "NUMBER")
        );
      }
      results.push(info);
    });
    return results;
  }, selector);
}

export async function countRenderedCharts(page: Page): Promise<number> {
  return page.evaluate(() => {
    const target = document.getElementById("sample-target")!;
    let count = 0;
    const charts = target.querySelectorAll(
      "pages-bar-chart, pages-line-chart, pages-area-chart, pages-pie-chart, " +
        "pages-scatter-chart, pages-bubble-chart, pages-timeseries, pages-meter, " +
        "pages-heatmap-chart, pages-treemap-chart"
    );
    for (const chart of charts) {
      if (chart.shadowRoot?.querySelector("canvas")) count++;
    }
    return count;
  });
}
