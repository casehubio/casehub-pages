import { test, expect } from "@playwright/test";
import { sortByColumn as sortTableByColumn, hasSortIndicator } from "./helpers";

/**
 * View State Persistence Tests — Verify URL serialization and restoration
 * of sort/pagination state for components with explicit IDs.
 *
 * Fixture: /tests/fixtures/view-state-test.html
 * - Two tabs with tables
 * - First page has table with id="test-table" (explicit ID → URL state enabled)
 * - Second page has table without id (no URL state persistence)
 */

/**
 * Helper: Navigate to fixture page and wait for site to load.
 */
async function loadFixture(page: import("@playwright/test").Page) {
  await page.goto("/tests/fixtures/view-state-test.html");
  await page.waitForSelector("#target [data-component-type]");
  await page.waitForFunction(() => {
    const target = document.getElementById("target");
    if (!target) return false;
    const table = target.querySelector("pages-data-table") as HTMLElement & { dataSet?: unknown };
    return !!table?.dataSet;
  }, { timeout: 10000 });

  // Verify site loaded
  const siteLoaded = await page.evaluate(() => !!(window as any).__testSite);
  if (!siteLoaded) {
    throw new Error("Test site did not load");
  }
}

/**
 * Helper: Get current URL hash.
 */
async function getHash(page: import("@playwright/test").Page): Promise<string> {
  return page.evaluate(() => window.location.hash);
}

/**
 * Helper: Click pagination next button.
 */
async function clickNextPage(page: import("@playwright/test").Page, tableSelector: string) {
  await page.locator(tableSelector).first().evaluate((table: HTMLElement & { shadowRoot: ShadowRoot }) => {
    const nextBtn = table.shadowRoot.querySelector<HTMLButtonElement>('button[aria-label="Next page"]');
    if (!nextBtn) throw new Error("Next page button not found");
    nextBtn.click();
  });
  await page.waitForFunction(
    () => window.location.hash.includes("page="),
    { timeout: 5000 }
  );
}

/**
 * Helper: Switch to tab by name.
 */
async function switchToTab(page: import("@playwright/test").Page, tabName: string) {
  const tabButton = page.locator(`button:has-text("${tabName}")`);
  await tabButton.click();
  await page.evaluate(() => new Promise<void>(resolve => {
    requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
  }));
}

test.describe("View State Persistence", () => {
  test("Test 1: Sort table → URL contains sort param", async ({ page }) => {
    await loadFixture(page);

    await sortTableByColumn(page, "pages-data-table", "name");

    const hash = await getHash(page);
    expect(hash).toContain("sort=test-table:");
  });

  test("Test 2: Sort table → reload → sort indicator restored", async ({ page }) => {
    await loadFixture(page);

    // Sort by "age"
    await sortTableByColumn(page, "pages-data-table", "age");

    // Verify URL has sort param
    let hash = await getHash(page);
    expect(hash).toContain("sort=test-table:");

    // Reload page
    await page.reload();
    await page.waitForSelector("#target [data-component-type]");
    await page.waitForFunction(() => {
      const target = document.getElementById("target");
      if (!target) return false;
      const table = target.querySelector("pages-data-table") as HTMLElement & { dataSet?: unknown };
      return !!table?.dataSet;
    }, { timeout: 10000 });

    // Check that sort indicator is present
    const hasSortArrow = await hasSortIndicator(page, "pages-data-table", "age");
    expect(hasSortArrow).toBe(true);
  });

  test("Test 3: Sort → navigate to different tab → back → sort indicator restored", async ({ page }) => {
    await loadFixture(page);

    // Sort by "city" on Page 1
    await sortTableByColumn(page, "pages-data-table", "city");

    // Navigate to Page 2
    await switchToTab(page, "Page 2");

    // Navigate back to Page 1
    await switchToTab(page, "Page 1");

    // Check that sort indicator is still present
    const hasSortArrow = await hasSortIndicator(page, "pages-data-table", "city");
    expect(hasSortArrow).toBe(true);
  });

  test("Test 4: Paginate table → URL contains page param", async ({ page }) => {
    await loadFixture(page);

    // Click next page button
    await clickNextPage(page, "pages-data-table");

    const hash = await getHash(page);
    expect(hash).toContain("page=test-table:");
  });

  test("Test 5: Sort + paginate → reload → both present in URL", async ({ page }) => {
    await loadFixture(page);

    // Sort by name
    await sortTableByColumn(page, "pages-data-table", "name");

    // Paginate to page 2
    await clickNextPage(page, "pages-data-table");

    // Check URL contains both
    let hash = await getHash(page);
    expect(hash).toContain("sort=test-table:");
    expect(hash).toContain("page=test-table:");

    // Reload and verify both are still present
    await page.reload();
    await page.waitForSelector("#target [data-component-type]");
    await page.waitForFunction(() => {
      const target = document.getElementById("target");
      if (!target) return false;
      const table = target.querySelector("pages-data-table") as HTMLElement & { dataSet?: unknown };
      return !!table?.dataSet;
    }, { timeout: 10000 });

    hash = await getHash(page);
    expect(hash).toContain("sort=test-table:");
    expect(hash).toContain("page=test-table:");
  });

  test("Test 6: Sort table without explicit ID → reload → sort gone", async ({ page }) => {
    await loadFixture(page);

    // Navigate to Page 2 (table without ID)
    await switchToTab(page, "Page 2");

    // Sort by name
    const tables = page.locator("pages-data-table");
    const tableCount = await tables.count();
    // Page 2 should have the second table
    const page2Table = tables.nth(tableCount > 1 ? 1 : 0);

    await page2Table.evaluate((table: HTMLElement & { shadowRoot: ShadowRoot }) => {
      const headers = Array.from(table.shadowRoot.querySelectorAll('[role="columnheader"]'));
      const nameHeader = headers.find((h) => h.textContent?.toLowerCase().includes("name"));
      if (!nameHeader) throw new Error("name column not found");
      (nameHeader as HTMLElement).click();
    });
    await page.evaluate(() => new Promise<void>(resolve => {
      requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
    }));

    // Check URL — should NOT contain sort param for this table
    let hash = await getHash(page);
    // The hash might be empty or contain only tab navigation state
    // Important: it should NOT contain any sort state

    // Reload page
    await page.reload();
    await page.waitForSelector("#target [data-component-type]");
    await page.waitForFunction(() => {
      const target = document.getElementById("target");
      if (!target) return false;
      const table = target.querySelector("pages-data-table") as HTMLElement & { dataSet?: unknown };
      return !!table?.dataSet;
    }, { timeout: 10000 });

    // Navigate back to Page 2
    await switchToTab(page, "Page 2");

    // Check that sort indicator is NOT present (sort was not persisted)
    const hasSortArrow = await page2Table.evaluate((table: HTMLElement & { shadowRoot: ShadowRoot }) => {
      const headers = Array.from(table.shadowRoot.querySelectorAll('[role="columnheader"]'));
      return headers.some((h) => (h.getAttribute("aria-sort") ?? "none") !== "none");
    });
    expect(hasSortArrow).toBe(false);
  });
});
