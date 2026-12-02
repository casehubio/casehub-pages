import { defineConfig } from "vite";
import { federation } from "@module-federation/vite";

export default defineConfig({
  plugins: [
    federation({
      name: "example-plugin",
      filename: "remoteEntry.js",
      exposes: {
        "./register": "./src/register.ts",
      },
      shared: {
        "lit": { singleton: true, requiredVersion: "^3.0.0" },
        "@lit/reactive-element": { singleton: true, requiredVersion: "*" },
        "lit-html": { singleton: true, requiredVersion: "*" },
        "lit-element": { singleton: true, requiredVersion: "*" },
        "@casehubio/pages-component": { singleton: true, requiredVersion: "*" },
        "@casehubio/pages-viz": { singleton: true, requiredVersion: "*" },
        "@casehubio/pages-data": { singleton: true, requiredVersion: "*" },
        "@casehubio/pages-ui-tokens": { singleton: true, requiredVersion: "*" },
        "echarts": { singleton: true, requiredVersion: "^5.0.0" },
      },
    }),
  ],
  build: { target: "esnext" },
});
