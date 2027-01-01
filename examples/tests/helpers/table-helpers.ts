import { expect, type Page } from "@playwright/test";

// pages-data-table renders a role=grid of divs, not a <table>.
const HEADER = '[role="columnheader"]';
const BODY_ROW = '.row[role="row"]:not(.header)';

export async function sortByColumn(
  page: Page,
  tableSelector: string,
  columnName: string
): Promise<void> {
  // Header labels are display names ("Name ▲"); match the column id case-insensitively.
  const header = page
    .locator(tableSelector)
    .first()
    .locator(HEADER, { hasText: new RegExp(`^\\s*${columnName}`, "i") });
  await header.click();
  await expect(header).not.toHaveAttribute("aria-sort", "none");
}

export async function clickNextPage(
  page: Page,
  tableSelector: string
): Promise<void> {
  const firstRowBefore = await page
    .locator(tableSelector)
    .first()
    .evaluate((table: HTMLElement & { shadowRoot: ShadowRoot }, rowSel: string) => {
      const row = table.shadowRoot.querySelector(rowSel);
      return row?.textContent ?? "";
    }, BODY_ROW);
  await page
    .locator(tableSelector)
    .first()
    .evaluate((table: HTMLElement & { shadowRoot: ShadowRoot }) => {
      const nextBtn = table.shadowRoot.querySelector<HTMLButtonElement>(
        'button[aria-label="Next page"]'
      );
      if (!nextBtn) throw new Error("Next page button not found");
      nextBtn.click();
    });
  await page.waitForFunction(
    ({ sel, before, rowSel }) => {
      const table = document.querySelector(sel) as HTMLElement & {
        shadowRoot: ShadowRoot;
      };
      if (!table?.shadowRoot) return false;
      const row = table.shadowRoot.querySelector(rowSel);
      return (row?.textContent ?? "") !== before;
    },
    { sel: tableSelector, before: firstRowBefore, rowSel: BODY_ROW },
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
      (table: HTMLElement & { shadowRoot: ShadowRoot }, { col, header }) => {
        const headers = Array.from(table.shadowRoot.querySelectorAll(header));
        const target = headers.find((h) => h.textContent?.toLowerCase().includes(col.toLowerCase()));
        return (target?.getAttribute("aria-sort") ?? "none") !== "none";
      },
      { col: columnName, header: HEADER }
    );
}

export async function getTableRowCount(
  page: Page,
  tableSelector: string
): Promise<number> {
  return page
    .locator(tableSelector)
    .first()
    .evaluate((table: HTMLElement & { shadowRoot: ShadowRoot }, rowSel: string) => {
      return table.shadowRoot.querySelectorAll(rowSel).length;
    }, BODY_ROW);
}
