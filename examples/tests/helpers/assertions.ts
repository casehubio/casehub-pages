import { expect } from "@playwright/test";
import type { ComponentStatus } from "./component-status";

export function expectNoErrors(statuses: ComponentStatus[]): void {
  const errors = statuses.filter((s) => s.status === "ERROR");
  expect(errors, "No components should have ERROR status").toHaveLength(0);
}

export function expectComponentType(
  statuses: ComponentStatus[],
  type: string,
  minCount = 1
): ComponentStatus[] {
  const matches = statuses.filter((s) => s.type === type);
  expect(
    matches.length,
    `Expected at least ${minCount} component(s) of type "${type}"`
  ).toBeGreaterThanOrEqual(minCount);
  return matches;
}

export function expectChartOk(statuses: ComponentStatus[], type: string): void {
  const charts = expectComponentType(statuses, type);
  for (const chart of charts) {
    expect(
      chart.status,
      `${type} should have CHART_OK status`
    ).toBe("CHART_OK");
  }
}

export function expectTableOk(statuses: ComponentStatus[]): void {
  const tables = expectComponentType(statuses, "data-table");
  for (const table of tables) {
    expect(
      table.status,
      "table should have TABLE_OK status"
    ).toBe("TABLE_OK");
  }
}

export function expectRendered(
  statuses: ComponentStatus[],
  type: string
): void {
  const matches = expectComponentType(statuses, type);
  for (const m of matches) {
    expect(
      m.status,
      `${type} should be RENDERED, OK, CHART_OK, or TABLE_OK`
    ).toMatch(/^(RENDERED|OK|CHART_OK|TABLE_OK)$/);
  }
}
