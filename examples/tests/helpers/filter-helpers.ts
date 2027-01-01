import type { Page } from "@playwright/test";

export interface SelectorInfo {
  count: number;
  options: string[];
  selectedText: string;
}

export function getSelectorOptions(page: Page): Promise<SelectorInfo> {
  return page.evaluate(() => {
    const selector = document.querySelector("pages-selector");
    const select =
      selector?.shadowRoot?.querySelector("select") as HTMLSelectElement | null;
    if (!select) {
      // "labels" selectors render chips (role=option) instead of a <select>.
      const chips = Array.from(selector?.shadowRoot?.querySelectorAll('[role="option"]') ?? []);
      return {
        count: chips.length,
        options: chips.map((c) => c.textContent?.trim() ?? ""),
        selectedText: chips.find((c) => c.getAttribute("aria-selected") === "true")?.textContent?.trim() ?? "",
      };
    }
    return {
      count: select.options.length,
      options: Array.from(select.options).map((o) => o.textContent ?? ""),
      selectedText: select.options[select.selectedIndex]?.textContent ?? "",
    };
  });
}

export function selectFilterOption(
  page: Page,
  text: string
): Promise<boolean> {
  return page.evaluate((targetText) => {
    const selector = document.querySelector("pages-selector");
    const select =
      selector?.shadowRoot?.querySelector("select") as HTMLSelectElement | null;
    if (!select) {
      const chip = Array.from(selector?.shadowRoot?.querySelectorAll<HTMLElement>('[role="option"]') ?? [])
        .find((c) => c.textContent?.trim() === targetText);
      chip?.click();
      return !!chip;
    }
    for (let i = 0; i < select.options.length; i++) {
      if (select.options[i]!.textContent === targetText) {
        select.selectedIndex = i;
        select.dispatchEvent(
          new Event("change", { bubbles: true, composed: true })
        );
        return true;
      }
    }
    return false;
  }, text);
}

export async function waitForFilterUpdate(page: Page): Promise<void> {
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
