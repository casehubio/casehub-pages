import { defineConfig } from "@playwright/test";

export default defineConfig({
  globalSetup: "./global-setup.ts",
  testDir: "./tests",
  timeout: 30000,
  retries: 1,
  workers: process.env.CI ? 2 : undefined,
  use: {
    baseURL: "http://localhost:8081",
    screenshot: "only-on-failure",
    trace: "on-first-retry",
  },
  webServer: [
    {
      command: "npx http-server dist -c-1 -p 8081 --silent",
      port: 8081,
      reuseExistingServer: true,
    },
    {
      command: "npx tsx server/mock-ws-server.ts",
      port: 8082,
      reuseExistingServer: true,
    },
  ],
});
