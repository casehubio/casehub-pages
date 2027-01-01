import { expect, type Page } from "@playwright/test";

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

/** Switches the gallery between light and dark via the compact <pages-theme-picker>. */
export async function setGalleryMode(page: Page, mode: "light" | "dark"): Promise<void> {
  const picker = page.locator("pages-theme-picker");
  await picker.getByRole("button", { name: "Theme settings" }).click();
  await picker.getByRole("button", { name: mode === "light" ? /Light/ : /Dark/ }).click();
  await expect(page.locator("html")).toHaveClass(new RegExp(`pages-theme-[a-z-]+-${mode}\\b`));
  await page.keyboard.press("Escape");
}
