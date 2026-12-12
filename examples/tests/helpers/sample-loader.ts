import type { Page } from "@playwright/test";

export async function openSample(page: Page, name: string): Promise<void> {
  await page.goto("/");
  await page.locator("#sample-count").waitFor();
  await page
    .locator(".sample-item", {
      hasText: new RegExp(
        `^${name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`
      ),
    })
    .click();
  await page.locator("#sample-container").waitFor({ state: "visible" });
  await page.waitForFunction(
    () => {
      const target = document.getElementById("sample-target");
      if (!target) return false;
      const skip = new Set([
        "page", "panel", "tabs", "sidebar", "accordion",
        "carousel", "stack", "pills", "html", "title",
        "markdown", "selector",
      ]);
      for (const c of target.querySelectorAll("[data-component-type]")) {
        const type = (c as HTMLElement).dataset.componentType!;
        if (skip.has(type)) continue;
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

export async function openSampleNoData(
  page: Page,
  name: string
): Promise<void> {
  await page.goto("/");
  await page.locator("#sample-count").waitFor();
  await page
    .locator(".sample-item", {
      hasText: new RegExp(
        `^${name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`
      ),
    })
    .click();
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
