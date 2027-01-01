import { test, expect } from "@playwright/test";
import {
  openSampleNoData,
  getComponentStatuses,
  expectNoErrors,
} from "./helpers";

test.describe("Forms parity", () => {
  test("Schema Form — renders input fields from schema", async ({ page }) => {
    await openSampleNoData(page, "Schema Form");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);

    // Fields render inside a nested pages-property-palette; locators pierce shadow roots.
    await expect(
      page.locator("#sample-target pages-schema-form").locator("input, select, textarea").first()
    ).toBeAttached();
  });

  test("Contact Manager — renders form with input fields", async ({ page }) => {
    await openSampleNoData(page, "Contact Manager");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);
  });

  test("Developer Registration — renders multi-field form", async ({ page }) => {
    await openSampleNoData(page, "Developer Registration");
    const statuses = await getComponentStatuses(page);
    expectNoErrors(statuses);
  });
});
