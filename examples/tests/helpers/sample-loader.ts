import type { Page } from "@playwright/test";

/** Clicks a sample in the sidebar, switching to the Server tab when it lives there. */
export async function clickSample(page: Page, name: string): Promise<void> {
  const item = page.locator(".sample-item", {
    hasText: new RegExp(`^${name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`),
  });
  if ((await item.count()) === 0) {
    await page.locator('.gallery-tab[data-tab="server"]').click();
  }
  await item.click();
}

export async function openSample(page: Page, name: string): Promise<void> {
  await page.goto("/");
  await page.locator("#sample-count").waitFor();
  await clickSample(page, name);
  await page.locator("#sample-container").waitFor({ state: "visible" });
  await page.locator("#sample-target[data-loaded]").waitFor({ state: "attached", timeout: 10000 });
  // Wait for data only where a component asked for it (has a lookup); static samples are ready once loaded.
  await page.waitForFunction(
    () => {
      const target = document.getElementById("sample-target");
      if (!target) return false;
      const dataComponents = [...target.querySelectorAll<HTMLElement>("[data-component-type]")].filter((c) =>
        (c.dataset.componentProps ?? "").includes('"lookup"'),
      );
      if (dataComponents.length === 0) return true;
      return dataComponents.some((c) => {
        const vizEl = c.querySelector(`pages-${c.dataset.componentType}`) as HTMLElement & { dataSet?: unknown } | null;
        return !!vizEl?.dataSet;
      });
    },
    undefined,
    { timeout: 10000 },
  );
}

export async function openSampleNoData(
  page: Page,
  name: string
): Promise<void> {
  await page.goto("/");
  await page.locator("#sample-count").waitFor();
  await clickSample(page, name);
  await page.locator("#sample-container").waitFor({ state: "visible" });
  await page.waitForFunction(
    () => {
      const target = document.getElementById("sample-target");
      if (!target) return false;
      return target.querySelectorAll("[data-component-type]").length > 0;
    },
    { timeout: 10000 }
  );
  await page.waitForFunction(
    () =>
      new Promise<boolean>((resolve) => {
        const target = document.getElementById("sample-target");
        if (!target) {
          resolve(false);
          return;
        }
        let last = target.innerHTML;
        let stable = 0;
        const check = () => {
          const now = target.innerHTML;
          if (now === last) {
            stable++;
            if (stable >= 3) {
              resolve(true);
              return;
            }
          } else {
            stable = 0;
            last = now;
          }
          requestAnimationFrame(check);
        };
        requestAnimationFrame(check);
      }),
    { timeout: 10000 }
  );
}
