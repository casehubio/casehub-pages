import type { Page } from "@playwright/test";

export async function sortByColumn(
  page: Page,
  tableSelector: string,
  columnName: string
): Promise<void> {
  await page.evaluate(
    ({ selector, col }) => {
      const table = document.querySelector(selector) as any;
      if (!table?.shadowRoot)
        throw new Error(`Table ${selector} not found or no shadow DOM`);
      const headers = Array.from(table.shadowRoot.querySelectorAll("th"));
      const target = headers.find(
        (h: any) => h.textContent?.trim() === col
      );
      if (!target)
        throw new Error(
          `Column "${col}" not found in ${headers.map((h: any) => h.textContent).join(", ")}`
        );
      (target as HTMLElement).dispatchEvent(
        new MouseEvent("click", {
          bubbles: true,
          cancelable: true,
          view: window,
        })
      );
    },
    { selector: tableSelector, col: columnName }
  );
  await page.waitForFunction(
    (sel) => {
      const table = document.querySelector(sel) as HTMLElement & {
        shadowRoot: ShadowRoot;
      };
      if (!table?.shadowRoot) return false;
      return Array.from(table.shadowRoot.querySelectorAll("th")).some(
        (h) =>
          (h.textContent ?? "").includes("▲") ||
          (h.textContent ?? "").includes("▼")
      );
    },
    tableSelector,
    { timeout: 5000 }
  );
}

export async function clickNextPage(
  page: Page,
  tableSelector: string
): Promise<void> {
  const firstRowBefore = await page
    .locator(tableSelector)
    .first()
    .evaluate((table: HTMLElement & { shadowRoot: ShadowRoot }) => {
      const row = table.shadowRoot.querySelector("tbody tr");
      return row?.textContent ?? "";
    });
  await page
    .locator(tableSelector)
    .first()
    .evaluate((table: HTMLElement & { shadowRoot: ShadowRoot }) => {
      const buttons = Array.from(
        table.shadowRoot.querySelectorAll(".paging button")
      ) as HTMLButtonElement[];
      const nextBtn = buttons.find((b) => b.title === "Next page");
      if (!nextBtn) throw new Error("Next page button not found");
      nextBtn.click();
    });
  await page.waitForFunction(
    ({ sel, before }) => {
      const table = document.querySelector(sel) as HTMLElement & {
        shadowRoot: ShadowRoot;
      };
      if (!table?.shadowRoot) return false;
      const row = table.shadowRoot.querySelector("tbody tr");
      return (row?.textContent ?? "") !== before;
    },
    { sel: tableSelector, before: firstRowBefore },
    { timeout: 5000 }
  );
}

export async function hasSortIndicator(
  page: Page,
  tableSelector: string,
  columnName: string
): Promise<boolean> {
  return page
    .locator(tableSelector)
    .first()
    .evaluate(
      (table: HTMLElement & { shadowRoot: ShadowRoot }, col: string) => {
        const headers = Array.from(table.shadowRoot.querySelectorAll("th"));
        const target = headers.find((h) => h.textContent?.includes(col));
        if (!target) return false;
        const text = target.textContent || "";
        return text.includes("▲") || text.includes("▼");
      },
      columnName
    );
}

export async function getTableRowCount(
  page: Page,
  tableSelector: string
): Promise<number> {
  return page
    .locator(tableSelector)
    .first()
    .evaluate((table: HTMLElement & { shadowRoot: ShadowRoot }) => {
      return table.shadowRoot.querySelectorAll("tbody tr").length;
    });
}
