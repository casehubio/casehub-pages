# Module Federation 2.0 Plugin Loading (Tier 2)

**Issue:** casehubio/casehub-pages#92
**Status:** Draft
**Branch:** issue-92-module-federation-plugins

---

## 1. Overview

This design adds Tier 2 plugin loading via Webpack Module Federation 2.0, filling the gap between direct imports (Tier 1) and iframe isolation (Tier 3).

| Tier | Mechanism | Isolation | Latency | Shared deps | Use case |
|------|-----------|-----------|---------|-------------|----------|
| 1 | Direct `import` | None (same bundle) | None | All (bundled) | Monorepo components |
| **2** | **Module Federation** | **Custom element boundary** | **Network fetch of `remoteEntry.js`** | **Negotiated at runtime** | **Third-party published plugins** |
| 3 | `iframe` + `postMessage` | Full process isolation | iframe load + message overhead | None (duplicated) | Legacy/untrusted plugins |

Federated plugins are Lit web components that implement `ConfigurablePanel`/`DataReceiver` and register via `registerPanel()`. After loading, they are indistinguishable from Tier 1 host-panels — the activation callback, rendering pipeline, and data delivery are unchanged.

**This design supersedes** sections 5-7 of the migration spec (`docs/specs/gwt-to-typescript-migration/03-displayer-and-plugins.md`), which designed the plugin system around React. The actual runtime is Lit-based; this design aligns with the current architecture.

**Note:** The issue #92 body references React as a shared dependency. This spec uses Lit per the actual runtime architecture. The issue body should be updated to reflect the Lit-based design.

---

## 2. Architecture

```
                    ┌──────────────────────┐
                    │   .page.yaml         │
                    │   plugins:           │
                    │     - id: gantt      │
                    │       url: .../rE.js │
                    │       module: ./reg  │
                    │       iframe: .../   │  ← optional fallback
                    └──────┬───────────────┘
                           │ parse
                    ┌──────▼───────────────┐
                    │  FederationLoader    │
                    │  (pages-runtime)     │
                    │                      │
                    │  init() → loadRemote │
                    │  timeout → fallback  │
                    └──────┬───────────────┘
                           │ register()
                    ┌──────▼───────────────┐
                    │  registerPanel()     │
                    │  (existing API)      │
                    └──────┬───────────────┘
                           │ lookupPanel()
                    ┌──────▼───────────────┐
                    │  Activation callback │
                    │  (unchanged)         │
                    │                      │
                    │  createElement(tag)  │
                    └──────────────────────┘
```

### Packages touched

| Package | Change |
|---------|--------|
| `packages/pages-runtime/` | New `federation-loader.ts`. Updated `site.ts` to add plugin loading phase between YAML parse and render. |
| `packages/pages-component/` | Plugin manifest types (`FederatedPluginManifest`, `PluginLoadResult`) in the component model. **Preparatory refactoring:** move `panel-registry.ts` from `pages-runtime` to `pages-component` (it is a simple `Map` with no runtime dependencies) and expose it via a new `hosting` sub-path export in `package.json`. This avoids circular dependencies — `pages-runtime` depends on `pages-component`, so the registry must live in the leaf package for plugins to import `registerPanel` without depending on `pages-runtime`. |
| `packages/pages-schema/` | Zod schema for the `plugins:` YAML section. |
| `webapp/` | `webpack.config.js` gains `ModuleFederationPlugin` with shared dependency declarations. |
| New: `tools/create-casehub-plugin/` | Plugin authoring scaffold with Vite + Module Federation config. |

### Integration with loadSite()

The `plugins:` key is a **top-level key** in the site YAML document, alongside `pages:`, `datasets:`, `global:`, etc. All plugins for the entire site are declared once and loaded once at site initialisation.

The loader runs in a new phase between YAML parsing and activation. The extraction happens on the raw YAML object before `parsePage()`:

```typescript
// In loadSite(), after yamlLoad but before parsePage:
const rawYaml = yamlLoad(source);
const pluginEntries = extractPlugins(rawYaml);  // extracts and removes plugins: key
const component = parsePage(rawYaml);            // parsePage sees no plugins: key
await loadFederatedPlugins(pluginEntries);        // registers panels
// ... continue with activation callback setup
```

This keeps `registerPanel()` synchronous. By the time rendering starts, all panels are registered. `extractPlugins()` removes the `plugins:` key from the raw YAML object so `parsePage()` does not encounter an unknown top-level key.

Dynamic page loading (`DynamicPageLoader`) does not introduce new plugins — only the top-level site YAML declares them. All plugins are resolved at site initialisation.

---

## 3. Plugin Manifest Schema

The `plugins:` key is a **top-level key** in the site YAML document, alongside `pages:`, `datasets:`, `global:`, `navTree:`, and `properties:`. All plugins for the entire site are declared once and loaded once at site initialisation. This is not a per-page declaration.

Each entry supports dual-tier declaration (federation + iframe fallback) or single-tier.

### YAML format

```yaml
plugins:
  # Federation-only plugin
  - id: gantt-chart
    url: https://cdn.example.com/gantt/remoteEntry.js
    module: ./register

  # Dual-tier plugin (federation + iframe fallback)
  - id: custom-heatmap
    url: https://plugins.casehub.io/heatmap/remoteEntry.js
    module: ./register
    iframe: https://plugins.casehub.io/heatmap/iframe/

  # iframe-only plugin (Tier 3 — existing behavior)
  - id: legacy-widget
    iframe: https://legacy.example.com/widget/
```

### Zod schema

The `pages-schema` package uses Zod 4 (`"zod": "^4.0.0"`). The plugin manifest schema is hand-written (not generated via `scripts/generate-schemas.ts`) because it defines a new top-level YAML section not derived from existing component types.

```typescript
// packages/pages-schema/src/plugin-manifest.ts

import { z } from "zod";

const federatedPluginSchema = z.object({
  id: z.string(),
  url: z.string().url(),
  module: z.string().startsWith("./"),
  iframe: z.string().url().optional(),
});

const iframeOnlyPluginSchema = z.object({
  id: z.string(),
  iframe: z.string().url(),
});

export const pluginEntrySchema = z.union([
  federatedPluginSchema,
  iframeOnlyPluginSchema,
]);

export const pluginsSchema = z.array(pluginEntrySchema).default([]);

export type FederatedPlugin = z.infer<typeof federatedPluginSchema>;
export type IframeOnlyPlugin = z.infer<typeof iframeOnlyPluginSchema>;
export type PluginEntry = z.infer<typeof pluginEntrySchema>;
```

### Field semantics

| Field | Required | Description |
|-------|----------|-------------|
| `id` | Yes | Logical name. Matches `typeName` in `registerPanel()` and `props.typeName` in page YAML. |
| `url` | Federation | URL to `remoteEntry.js`. Absolute URL to a static host or CDN. |
| `module` | Federation | Module path exposed by the remote (e.g. `./register`). Must start with `./`. |
| `iframe` | iframe-only or fallback | URL to the iframe entry page. Used as sole tier (iframe-only) or fallback when federation fails (dual-tier). |

---

## 4. Federation Loader

### Location

`packages/pages-runtime/src/federation-loader.ts`

### Types

```typescript
interface PluginRegistrationModule {
  register(): void;
}

interface PluginLoadResult {
  readonly id: string;
  readonly tier: 2 | 3;
  readonly status: "loaded" | "fallback" | "failed";
  readonly error?: unknown;
}
```

### Implementation

`init()` is called **once** at application startup to establish the shared scope. Individual plugins are then loaded via `loadRemote()` with inline remote configuration. This avoids re-initialisation conflicts when multiple pages or navigations trigger plugin loading.

```typescript
import { init, loadRemote } from "@module-federation/enhanced/runtime";

const DEFAULT_TIMEOUT_MS = 10_000;
let initialized = false;

export function initFederationRuntime(): void {
  if (initialized) return;
  init({ name: "casehub-host" });
  initialized = true;
}

export async function loadFederatedPlugins(
  plugins: FederatedPlugin[],
  timeoutMs = DEFAULT_TIMEOUT_MS
): Promise<PluginLoadResult[]> {
  if (plugins.length === 0) return [];

  initFederationRuntime();

  return Promise.all(plugins.map(p => loadSinglePlugin(p, timeoutMs)));
}

async function loadSinglePlugin(
  manifest: FederatedPlugin,
  timeoutMs: number
): Promise<PluginLoadResult> {
  try {
    const module = await withTimeout(
      loadRemote<PluginRegistrationModule>(
        `${manifest.id}/${manifest.module}`,
        { remoteInfo: { name: manifest.id, entry: manifest.url } }
      ),
      timeoutMs
    );

    if (!module?.register) {
      throw new Error(
        `Plugin ${manifest.id} does not export register()`
      );
    }

    module.register();
    return { id: manifest.id, tier: 2, status: "loaded" };
  } catch (error) {
    if (manifest.iframe) {
      registerIframeFallback(manifest.id, manifest.iframe);
      return { id: manifest.id, tier: 3, status: "fallback", error };
    }
    return { id: manifest.id, tier: 2, status: "failed", error };
  }
}
```

### Behaviors

1. **Single initialisation** — `initFederationRuntime()` calls `init()` once, establishing the shared scope. Subsequent calls are no-ops. Individual remotes are configured inline per `loadRemote()` call.
2. **Parallel loading** — all plugins load concurrently via `Promise.all`. A slow plugin does not block others.
3. **Per-plugin timeout** — 10s default, configurable. Prevents a single unresponsive CDN from blocking the entire page.
4. **Fallback path** — when federation fails and `iframe` is declared, the plugin is registered as an iframe component via a new `FederatedIframeFallback` element (see §5).
5. **Error reporting** — `PluginLoadResult[]` returned to `loadSite()` for logging, toast display, or builder status.

### Timeout helper

The timer is cleared on resolution to avoid dangling rejected promises. The original promise's rejection is swallowed on timeout to prevent unhandled rejection errors.

```typescript
function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  let timer: ReturnType<typeof setTimeout>;
  const timeoutPromise = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error(`Timeout after ${ms}ms`)), ms);
  });
  return Promise.race([
    promise.finally(() => clearTimeout(timer)),
    timeoutPromise,
  ]).catch((err) => {
    promise.catch(() => {}); // swallow original rejection on timeout
    throw err;
  });
}
```

---

## 5. Iframe Fallback Registration

When federation fails for a dual-tier plugin, the loader registers a `FederatedIframeFallback` element.

**Why not reuse `PagesIframePlugin`:** The existing `PagesIframePlugin` loads iframes from a hardcoded relative path (`/pages/component/${componentId}/index.html`) and extends `PagesElement` (a data-bound base class activated via the `iframe-plugin` data component path). The fallback needs an absolute URL and goes through the `host-panel` activation path (via `registerPanel()`). These are different activation paths in `activation.ts`. A new element is required.

```typescript
function registerIframeFallback(id: string, iframeUrl: string): void {
  const tagName = `pages-plugin-${id}-fallback`;
  if (!customElements.get(tagName)) {
    customElements.define(tagName, createFederatedIframeFallback(iframeUrl));
  }
  registerPanel(id, tagName);
}
```

### FederatedIframeFallback element

`createFederatedIframeFallback()` returns a Lit element class that:
- Accepts an **absolute iframe URL** (not a componentId-based relative path)
- Implements `ConfigurablePanel<Record<string, unknown>>` and `DataReceiver`
- Creates an `<iframe>` with the absolute URL as `src`
- Bridges `configure()` props to the iframe via `postMessage` INIT messages
- Bridges `DataReceiver` property changes (`dataSet`, `loading`, `error`) to `postMessage` DATASET messages
- Listens for FILTER messages from the iframe and emits `pages-filter` events

This follows the same `postMessage` protocol as `PagesIframePlugin` (INIT → DATASET → FILTER) but operates through the `host-panel` activation path. The fallback is transparent — the activation callback sees a registered panel and creates it normally.

---

## 6. Error States

### PluginLoadError element

When federation fails and no iframe fallback is available, a `pages-plugin-error` element is registered:

```typescript
function registerErrorElement(id: string, error: unknown): void {
  const tagName = `pages-plugin-${id}-error`;
  if (!customElements.get(tagName)) {
    customElements.define(tagName, createPluginErrorElement(id, error));
  }
  registerPanel(id, tagName);
}
```

The error element renders a user-visible message:

```
⚠ Plugin "gantt-chart" failed to load
Could not reach https://cdn.example.com/gantt/remoteEntry.js
```

### Failure mode summary

| Failure | Detection | Recovery |
|---------|-----------|----------|
| `remoteEntry.js` unreachable | `loadRemote()` rejects or timeout | iframe fallback if declared; otherwise error element |
| Plugin loads but `register()` missing | Null check after `loadRemote()` | Same fallback path |
| `customElements.define()` throws | Caught in `loadSinglePlugin` try/catch | Same fallback path |
| Shared dependency version mismatch | Module Federation logs warning, uses host version (`singleton: true`) | No failure — host version wins |

### Retry semantics

Module Federation caches **successful** remote loads only. Failed loads are not cached. However, within a browser session, the error custom element is registered via `customElements.define()` (which is permanent per the Custom Elements spec — there is no `undefine()`). Therefore:

- **Within a session:** failed plugins remain failed. The error element stays registered. No dynamic retry without a full page reload.
- **On page reload:** the custom element registry is cleared. The loader retries all plugins from scratch. A previously failed plugin can succeed if the CDN is now reachable.

---

## 7. Plugin Contract

### What a federated plugin must export

The remote module (declared by `module` in the manifest) must export a `register()` function:

```typescript
// Plugin's src/register.ts

import { registerPanel } from "@casehubio/pages-component/hosting";
import { GanttChartElement } from "./gantt-chart-element";

export function register(): void {
  if (!customElements.get("pages-plugin-gantt")) {
    customElements.define("pages-plugin-gantt", GanttChartElement);
  }
  registerPanel("gantt-chart", "pages-plugin-gantt");
}
```

### Element naming convention

Federated plugin elements use `pages-plugin-<name>` prefix. This stays within the established `pages-*` convention (per `web-component-strategy.md`) while avoiding collisions with host-owned `pages-<name>` elements. The `web-component-strategy.md` protocol should be updated to carve out the `pages-plugin-*` namespace for federated plugins.

### Element contract

The custom element must implement `ConfigurablePanel` from `@casehubio/pages-component/hosting`. The interface is generic — the runtime calls `configure()` with `Record<string, unknown>` from the YAML `panelProps`:

```typescript
interface ConfigurablePanel<P extends Record<string, unknown> = Record<string, unknown>> {
  configure(props: P): void;
}
```

If the element receives data, it also implements `DataReceiver`. This is a **property-based** interface, not method-based. The runtime delivers data by setting `panel.dataSet = typedDataSet` via a proxy. The data type is `TypedDataSet` (from `@casehubio/pages-data`), which provides typed row access:

```typescript
interface DataReceiver {
  loading: boolean;
  dataSet: TypedDataSet | undefined;
  error: string;
}
```

**Mutual-clearing invariant:** Setting `dataSet` must clear `error` and set `loading = false`. Setting `error` must clear `dataSet` and set `loading = false`. Setting `loading = true` must clear `error`. The pipeline delivers one of `dataSet` or `error` per cycle, never both — but stale values from a prior cycle must not persist alongside fresh values.

These are the existing interfaces used by all host-panel components. No new interfaces are introduced.

### Element implementation

Plugin elements extend `LitElement` (or `PagesElement`/`PagesContentElement` from `pages-viz` for data-bound components with built-in refresh, resize, and render dispatch):

```typescript
import { LitElement, html } from "lit";
import { property, state } from "lit/decorators.js";
import type { ConfigurablePanel, DataReceiver } from "@casehubio/pages-component/hosting";
import type { TypedDataSet } from "@casehubio/pages-data";

export class GanttChartElement extends LitElement
  implements ConfigurablePanel, DataReceiver {

  @state() private _props?: Record<string, unknown>;

  // --- DataReceiver properties (set by the runtime via proxy) ---

  private _loading = false;
  private _dataSet: TypedDataSet | undefined;
  private _error = "";

  @property({ attribute: false })
  get loading(): boolean { return this._loading; }
  set loading(v: boolean) {
    this._loading = v;
    if (v) this._error = "";
    this.requestUpdate();
  }

  @property({ attribute: false })
  get dataSet(): TypedDataSet | undefined { return this._dataSet; }
  set dataSet(v: TypedDataSet | undefined) {
    this._dataSet = v;
    if (v !== undefined) { this._loading = false; this._error = ""; }
    this.requestUpdate();
  }

  @property({ attribute: false })
  get error(): string { return this._error; }
  set error(v: string) {
    this._error = v;
    if (v) { this._dataSet = undefined; this._loading = false; }
    this.requestUpdate();
  }

  // --- ConfigurablePanel ---

  configure(props: Record<string, unknown>): void {
    this._props = props;
    this.requestUpdate();
  }

  render() {
    if (this._error) return html`<p class="error">${this._error}</p>`;
    if (this._loading || !this._dataSet) return html`<p>Loading…</p>`;
    // render gantt visualization from this._dataSet
  }
}
```

### Shared dependencies available to plugins

| Package | What it provides | Singleton |
|---------|-----------------|-----------|
| `lit` | LitElement, html, css, decorators | Yes |
| `@lit/reactive-element` | Reactive property system | Yes |
| `lit-html` | Template rendering | Yes |
| `lit-element` | LitElement base class | Yes |
| `@casehubio/pages-component` | `ConfigurablePanel`, `DataReceiver`, `registerPanel`, event helpers | Yes |
| `@casehubio/pages-viz` | `PagesElement`, `PagesContentElement` base classes | Yes |
| `@casehubio/pages-data` | `TypedDataSet` types, data operations | Yes |
| `@casehubio/pages-ui-tokens` | CSS design tokens for consistent theming | Yes |
| `echarts` | Charting library | Yes |

All shared as singletons — the host's version wins. Plugin authors declare these as `dependencies` in their `package.json` for type checking and dev, but at runtime they receive the host's copy.

---

## 8. Host Webpack Configuration

### ModuleFederationPlugin in webapp

```javascript
// webapp/webpack.config.js

const { ModuleFederationPlugin } = require("@module-federation/enhanced/webpack");

module.exports = {
  // ... existing config ...
  plugins: [
    new ModuleFederationPlugin({
      name: "casehub_host",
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
    // ... existing CopyPlugin ...
  ],
};
```

### Why these choices

- **`singleton: true` for all shared deps:** Lit's custom element registry is global — two versions of Lit registering the same element tag causes runtime errors. Echarts has global state. The pages-* packages define interfaces that must match between host and plugin.
- **`requiredVersion` on all packages:** Every shared package declares a version contract. `lit` and `echarts` use semver ranges matching the host's current major version. The `@casehubio/*` packages use `"*"` (any version) during pre-release — breaking changes are expected and singletons ensure the host version wins regardless. Once the platform stabilises, these tighten to semver ranges.
- **No `exposes`:** The host only consumes remotes, it does not expose modules.
- **No `remotes` at build time:** Remotes are configured at runtime via the `loadRemote()` inline remote config. This is essential for YAML-declared plugins that aren't known at build time.

---

## 9. Plugin Authoring Scaffold

### Location

`tools/create-casehub-plugin/`

### Template structure

```
tools/create-casehub-plugin/
  ├── template/
  │   ├── src/
  │   │   ├── register.ts            # register() entry point
  │   │   ├── example-element.ts     # Lit custom element implementing ConfigurablePanel + DataReceiver
  │   │   └── index.html             # dev preview page
  │   ├── vite.config.ts             # Vite + @module-federation/vite
  │   ├── package.json
  │   └── tsconfig.json
  └── README.md                      # authoring guide
```

### Template vite.config.ts

```typescript
import { defineConfig } from "vite";
import { federation } from "@module-federation/vite";

export default defineConfig({
  plugins: [
    federation({
      name: "{{pluginName}}",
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
```

### Dev workflow

1. Copy template: `cp -r tools/create-casehub-plugin/template/ my-plugin/`
2. `cd my-plugin && npm install`
3. `npm run dev` — starts Vite dev server at `localhost:5173`
4. Add to test page YAML:
   ```yaml
   plugins:
     - id: my-plugin
       url: http://localhost:5173/remoteEntry.js
       module: ./register
   ```
5. The plugin loads live in the host app. Vite HMR works for plugin development.

### Build and publish

```bash
npm run build      # produces dist/remoteEntry.js + chunks
# Upload dist/ to any static host or CDN
```

### CORS requirements

Module Federation loads `remoteEntry.js` and subsequent chunks via dynamic script injection. The plugin CDN must serve appropriate CORS headers:

- `Access-Control-Allow-Origin: *` (or the specific host origin)

Without CORS headers, the browser blocks cross-origin chunk loading with opaque errors. The scaffold README documents this requirement.

---

## 10. Testing Strategy

### Unit tests

| Component | Tests | Location |
|-----------|-------|----------|
| Plugin manifest Zod schema | Validates federation, iframe-only, dual-tier, and invalid entries | `packages/pages-schema/` |
| `loadFederatedPlugins()` | Mocks `@module-federation/enhanced/runtime`. Tests: successful load, timeout, fallback to iframe, missing `register()`, parallel loading | `packages/pages-runtime/` |
| `registerIframeFallback()` | Verifies fallback element creation and panel registration | `packages/pages-runtime/` |
| Plugin error element | Renders error message for failed plugins | `packages/pages-runtime/` |

### Integration tests

| Scenario | Verification |
|----------|-------------|
| Host loads a federated plugin | Plugin's custom element appears in DOM, receives `configure()` call and `dataSet` property assignment |
| Federation fails, iframe fallback activates | `FederatedIframeFallback` renders, postMessage protocol active |
| Federation fails, no fallback | Error element renders with plugin id and error message |
| Multiple plugins load in parallel | All plugins register, site renders complete |
| Plugin origin not in allowlist | Loader rejects plugin before `loadRemote()`, returns `failed` status |

### End-to-end validation

The scaffold template serves as the end-to-end test: build the template, load it in the host app, verify the custom element renders and receives data.

---

## 11. Security Model

### Trust model

Page YAML is authored by developers with application-write access. The `plugins:` section carries the same trust level as other YAML sections that control application behaviour (e.g., `datasets:` can point to arbitrary REST endpoints, `pages:` can include arbitrary HTML). Plugin URLs are developer-controlled configuration, not user-supplied input.

Federated plugins run in the **same origin and execution context** as the host application. They have full access to the DOM, cookies, localStorage, authenticated API endpoints, and loaded datasets. This is by design — Tier 2 plugins are trusted code that shares dependencies with the host, unlike Tier 3 iframe plugins which have full process isolation.

### Origin allowlist

The site configuration declares trusted plugin origins via a `pluginOrigins` list:

```yaml
# Site-level configuration
pluginOrigins:
  - https://plugins.casehub.io
  - https://cdn.example.com
  - http://localhost:5173    # dev
```

The federation loader rejects any plugin whose `url` does not match a declared origin. This prevents accidental loading from untrusted CDNs if YAML is edited carelessly or loaded from a less-trusted source (e.g., `DynamicPageLoader`).

If no `pluginOrigins` list is declared, the loader logs a warning and loads all plugins (permissive default for development). Production deployments should always declare an allowlist.

### Content Security Policy (CSP)

Hosts that use federation must add trusted plugin origins to the `script-src` CSP directive. Module Federation loads `remoteEntry.js` and subsequent chunks as dynamic scripts — `script-src` must include the plugin CDN origins.

Example CSP header:
```
Content-Security-Policy: script-src 'self' https://plugins.casehub.io https://cdn.example.com;
```

### Sub-Resource Integrity (SRI)

SRI is deferred to future work. Module Federation's chunk loading dynamically resolves chunk URLs from the remote entry manifest — the host does not know chunk URLs or hashes at build time. SRI for federated chunks requires upstream support in `@module-federation/enhanced`.

---

## 12. Migration and Compatibility

### No breaking changes

- `registerPanel()` API is unchanged
- The activation callback is unchanged
- Existing Tier 1 (direct import) components are unaffected
- Existing Tier 3 (iframe) components are unaffected
- Pages without a `plugins:` section behave identically to today

### Migration path for existing iframe components

An existing iframe plugin can adopt Tier 2 incrementally:

1. Rewrite the component as a Lit custom element implementing `ConfigurablePanel`/`DataReceiver`
2. Configure Module Federation in the plugin's build
3. Update the page YAML from iframe-only to dual-tier (keeping the iframe URL as fallback)
4. Once stable, remove the `iframe` field

### Relationship to migration spec

This design supersedes sections 5-7 of `docs/specs/gwt-to-typescript-migration/03-displayer-and-plugins.md`. Key differences:

| Migration spec | This design |
|----------------|-------------|
| React components (`MelvizComponentProps`) | Lit web components (`ConfigurablePanel`/`DataReceiver`) |
| `ComponentRegistration` with `React.ComponentType` render | `registerPanel(typeName, tagName)` with custom elements |
| React error boundaries for isolation | Custom element boundary (errors in one element don't crash siblings) |
| `PluginRegistry` class with capabilities | Existing `panel-registry.ts` Map — no new registry |

The migration spec's plugin manifest schema (§7.3) is preserved with one addition: the `iframe` field on federated entries for fallback support.

---

## References

- `../../../packages/pages-component/src/model/panel-registry.ts` — existing registerPanel API
- `packages/pages-runtime/src/activation.ts` — activation callback, host-panel handling
- `packages/pages-runtime/src/site.ts` — loadSite entry point
- `packages/pages-component/src/model/hosting.ts` — ConfigurablePanel, DataReceiver interfaces
- `packages/pages-viz/src/components/PagesIframePlugin.ts` — existing iframe host component
- `packages/pages-iframe-api/` — existing iframe guest SDK
- `packages/pages-webpack-base/webpack.common.config.js` — current webpack base config
- `webapp/webpack.config.js` — current webapp webpack config
- `docs/specs/gwt-to-typescript-migration/03-displayer-and-plugins.md` — migration spec §5-7 (superseded by this design)
- `docs/protocols/casehub/web-component-strategy.md` — Lit conventions, element naming
- `docs/protocols/casehub/pages-event-contract.md` — event system (federated plugins participate directly)
- `docs/protocols/casehub/iframe-component-lifecycle.md` — Tier 3 protocol (fallback path)
- Issue casehubio/casehub-pages#92
