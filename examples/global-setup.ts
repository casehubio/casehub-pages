import { FullConfig } from "@playwright/test";

const PAGES_FINGERPRINT = "CaseHub Pages Examples Gallery";

export default async function globalSetup(_config: FullConfig): Promise<void> {
  let res: Response;
  try {
    res = await fetch("http://localhost:8081/samples.json", {
      signal: AbortSignal.timeout(5000),
    });
  } catch {
    // Server not up yet — playwright will start it via webServer config.
    return;
  }

  if (!res.ok) {
    throw new Error(
      `Port 8081 is responding but returned HTTP ${res.status}. ` +
        "A different server may be occupying this port. Kill it and retry.",
    );
  }

  let body: unknown;
  try {
    body = await res.json();
  } catch {
    throw new Error(
      "Port 8081 is in use but did not return valid JSON for /samples.json. " +
        "A different server is occupying this port. Kill it and retry.",
    );
  }

  if (
    typeof body !== "object" ||
    body === null ||
    (body as Record<string, unknown>).description !== PAGES_FINGERPRINT
  ) {
    throw new Error(
      "Port 8081 is in use but is NOT the pages examples server " +
        `(expected description="${PAGES_FINGERPRINT}"). ` +
        "Kill the occupying process and retry.\n" +
        `  lsof -i :8081`,
    );
  }
}
