import type { Page } from "@playwright/test";

export async function switchToTab(
  page: Page,
  tabName: string
): Promise<void> {
  const tabButton = page.locator(
    `[data-component-type='tabs'] button, [data-tab-bar] button`
  );
  await tabButton.filter({ hasText: tabName }).first().click();
  await page.evaluate(
    () =>
      new Promise<void>((resolve) => {
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
      })
  );
}

export async function switchToSidebarPage(
  page: Page,
  pageName: string
): Promise<void> {
  const sidebarButtons = page.locator(".pages-sidebar button[data-slot]");
  await sidebarButtons.filter({ hasText: pageName }).click();
  await page.waitForFunction(
    () => {
      const target = document.getElementById("sample-target");
      if (!target) return false;
      for (const c of target.querySelectorAll("[data-component-type]")) {
        const type = (c as HTMLElement).dataset.componentType!;
        if (["page", "panel", "tabs", "sidebar"].includes(type)) continue;
        const vizEl = c.querySelector(`pages-${type}`) as HTMLElement & {
          dataSet?: unknown;
        };
        if (vizEl?.dataSet) return true;
      }
      return false;
    },
    { timeout: 10000 }
  );
}

export async function getHash(page: Page): Promise<string> {
  return page.evaluate(() => window.location.hash);
}
