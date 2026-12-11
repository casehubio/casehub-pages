import { test, expect } from "@playwright/test";
import { openSampleNoData, getSelectorOptions, selectFilterOption } from "./helpers";

test.describe("Selector dropdown preserves options after filter", () => {
  test("Patient Tracker — all ward options remain after selecting ICU", async ({ page }) => {
    await openSampleNoData(page, "Patient Tracker");

    const before = await getSelectorOptions(page);
    console.log("Before filter:", JSON.stringify(before));
    expect(before.count).toBeGreaterThanOrEqual(4);

    await selectFilterOption(page, "ICU");
    await page.waitForTimeout(2000);

    const after = await getSelectorOptions(page);
    console.log("After ICU filter:", JSON.stringify(after));

    expect(
      after.count,
      `Dropdown should still have ${before.count} options after filtering (got ${after.count})`
    ).toBe(before.count);

    expect(
      after.options,
      "All original options should be preserved"
    ).toEqual(before.options);

    expect(after.selectedText).toBe("ICU");
  });

  test("Patient Tracker — can switch from ICU to General", async ({ page }) => {
    await openSampleNoData(page, "Patient Tracker");

    await selectFilterOption(page, "ICU");
    await page.waitForTimeout(2000);

    const afterICU = await getSelectorOptions(page);
    expect(afterICU.selectedText).toBe("ICU");

    await selectFilterOption(page, "General");
    await page.waitForTimeout(2000);

    const afterGeneral = await getSelectorOptions(page);
    expect(afterGeneral.selectedText).toBe("General");
    expect(afterGeneral.count).toBe(afterICU.count);
  });

  test("Patient Tracker — can reset to All after filtering", async ({ page }) => {
    await openSampleNoData(page, "Patient Tracker");

    await selectFilterOption(page, "ICU");
    await page.waitForTimeout(2000);

    await selectFilterOption(page, "All");
    await page.waitForTimeout(2000);

    const after = await getSelectorOptions(page);
    expect(after.selectedText).toBe("All");
  });
});
