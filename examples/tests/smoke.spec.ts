import { test, expect } from "@playwright/test";
import { readFileSync } from "fs";
import { join } from "path";
import { openSample, getComponentStatuses } from "./helpers";

interface Sample {
  name: string;
  path: string;
  category: string;
  file: string;
}

interface SamplesData {
  totalSamples: number;
  categories: Array<{
    category: string;
    requiresServer?: boolean;
    samples: Sample[];
  }>;
}

const samplesPath = join(__dirname, "../dist/samples.json");
const samples: SamplesData = JSON.parse(readFileSync(samplesPath, "utf-8"));
// Server-tab samples need the demo backend on :8090; server-parity.spec.ts covers them against the WS mock.
const allSamples = samples.categories.filter((c) => !c.requiresServer).flatMap((c) => c.samples);

const KNOWN_ERROR_SAMPLES = new Set<string>();

// Samples that fail to load due to external data or unsupported formats.
const EXPECTED_LOAD_FAILURES = new Set(["Prometheus Basic"]);

test.describe("Smoke — all samples load without errors", () => {
  test(`gallery has ${allSamples.length} samples in samples.json`, () => {
    expect(allSamples.length).toBeGreaterThanOrEqual(30);
  });

  for (const sample of allSamples) {
    if (EXPECTED_LOAD_FAILURES.has(sample.name)) {
      test(`[known-fail] ${sample.category}/${sample.name} — loads but may show errors (#35)`, async ({
        page,
      }) => {
        const consoleErrors: string[] = [];
        page.on("pageerror", (err) => consoleErrors.push(err.message));

        await openSample(page, sample.name);
        const container = page.locator("#sample-container");
        await expect(container).toBeVisible();
        expect(consoleErrors, `Console errors in "${sample.name}"`).toHaveLength(0);
      });
      continue;
    }

    test(`${sample.category}/${sample.name} — loads and renders without errors`, async ({ page }) => {
      const consoleErrors: string[] = [];
      page.on("pageerror", (err) => consoleErrors.push(err.message));

      await openSample(page, sample.name);

      const errorDiv = page.locator(
        '#sample-target div:has-text("Error loading sample")',
      );
      await expect(errorDiv).toHaveCount(0);

      const statuses = await getComponentStatuses(page);

      if (KNOWN_ERROR_SAMPLES.has(sample.name)) {
        // Known partial: just verify the sample loaded and has some components
        expect(statuses.length).toBeGreaterThan(0);
      } else {
        const errors = statuses.filter((s) => s.status === "ERROR");
        expect(errors).toHaveLength(0);
      }

      expect(consoleErrors, `Console errors in "${sample.name}"`).toHaveLength(0);
    });
  }
});
