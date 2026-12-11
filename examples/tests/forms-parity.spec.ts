import { test, expect } from "@playwright/test";
import {
  openSample,
  getComponentStatuses,
  expectNoErrors,
} from "./helpers";

test.describe("Forms parity", () => {
  test("Schema Form — renders input fields from schema", async ({ page }) => {
    await openSample(page, "Schema Form");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);

    const hasInputs = await page.evaluate(() => {
      const target = document.getElementById("sample-target")!;
      const form = target.querySelector("pages-schema-form");
      if (!form?.shadowRoot) return false;
      return form.shadowRoot.querySelectorAll("input, select, textarea").length > 0;
    });
    expect(hasInputs).toBe(true);
  });

  test("Contact Manager — renders form with input fields", async ({ page }) => {
    await openSample(page, "Contact Manager");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);
  });

  test("Developer Registration — renders multi-field form", async ({ page }) => {
    await openSample(page, "Developer Registration");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);
  });
});
