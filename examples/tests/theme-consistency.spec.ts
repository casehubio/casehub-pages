import { test, expect } from "@playwright/test";
import { openSampleNoData, setGalleryMode } from "./helpers";

// The gallery applies `pages-theme-<family>-<mode>` (e.g. pages-theme-casehub-light) to #sample-target.
async function sampleMode(page: import("@playwright/test").Page) {
  return page.evaluate(() => {
    const classes = [...document.getElementById("sample-target")!.classList];
    return {
      hasLight: classes.some((c) => /^pages-theme-.+-light$/.test(c)),
      hasDark: classes.some((c) => /^pages-theme-.+-dark$/.test(c)),
    };
  });
}

const DARK_MODE_DASHBOARDS = [
  "DarkMode",
  "Fleet Monitor",
  "Quarkus Monitoring",
  "Kepler Metrics",
  "ModelMesh Metrics",
  "FIFA 2022 Goals",
];

test.describe("Theme consistency — gallery mode overrides YAML mode", () => {
  for (const name of DARK_MODE_DASHBOARDS) {
    test(`${name} — renders light when gallery is in light mode`, async ({ page }) => {
      await openSampleNoData(page, name);
      await setGalleryMode(page, "light");

      const sampleTheme = await sampleMode(page);

      expect(
        sampleTheme.hasLight,
        `${name} should have pages-theme-light on sample-target (gallery is in light mode)`
      ).toBe(true);
      expect(
        sampleTheme.hasDark,
        `${name} should NOT have pages-theme-dark on sample-target (gallery is in light mode)`
      ).toBe(false);
    });
  }

  test("Fleet Monitor — switches to dark when gallery toggles dark", async ({ page }) => {
    await openSampleNoData(page, "Fleet Monitor");

    await setGalleryMode(page, "light");
    await setGalleryMode(page, "dark");

    const sampleTheme = await sampleMode(page);

    expect(sampleTheme.hasDark).toBe(true);
    expect(sampleTheme.hasLight).toBe(false);
  });

  test("Fleet Monitor — toggles back to light correctly", async ({ page }) => {
    await openSampleNoData(page, "Fleet Monitor");

    await setGalleryMode(page, "dark");
    await setGalleryMode(page, "light");

    const sampleTheme = await sampleMode(page);

    expect(sampleTheme.hasLight).toBe(true);
    expect(sampleTheme.hasDark).toBe(false);
  });
});
