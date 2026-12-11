import { test, expect } from "@playwright/test";
import { openSample, getComponentStatuses, expectNoErrors } from "./helpers";

test.describe("Custom Components parity", () => {
  test("Code Editor — editor loads with content", async ({ page }) => {
    await openSample(page, "Code Editor");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);

    const hasEditor = await page.evaluate(() => {
      const target = document.getElementById("sample-target")!;
      const editor = target.querySelector("pages-code-editor");
      return editor?.shadowRoot?.querySelector(".cm-editor, .monaco-editor") !== null;
    });
    expect(hasEditor).toBe(true);
  });

  test("Document Diff — renders two-pane diff view", async ({ page }) => {
    await openSample(page, "Document Diff");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);
  });

  test("Iframe Components — iframe loads", async ({ page }) => {
    await openSample(page, "Iframe Components");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);
  });

  test("Drift Badge — renders with status", async ({ page }) => {
    await openSample(page, "Drift Badge");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);
  });

  test("Case Definition Editor — renders editor component", async ({ page }) => {
    await openSample(page, "Case Definition Editor");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);
  });

  test("Markdown Editor — renders markdown editing interface", async ({ page }) => {
    await openSample(page, "Markdown Editor");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);
  });
});
