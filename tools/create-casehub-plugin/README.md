# create-casehub-plugin

Scaffold for creating CaseHub federated plugins (Tier 2 — Module Federation).

## Quick start

1. Copy the template: `cp -r template/ my-plugin/`
2. `cd my-plugin && npm install`
3. `npm run dev` — starts Vite dev server at `localhost:5173`
4. Add to your site YAML:

   ```yaml
   plugins:
     - id: my-plugin
       url: http://localhost:5173/remoteEntry.js
       module: ./register
   ```

5. The plugin loads live in the host app. Vite HMR works for plugin development.

## Plugin contract

Your plugin must export a `register()` function from the module declared in YAML:

```typescript
import { registerPanel } from "@casehubio/pages-component/hosting";
import { MyElement } from "./my-element.js";

export function register(): void {
  if (!customElements.get("pages-plugin-my-thing")) {
    customElements.define("pages-plugin-my-thing", MyElement);
  }
  registerPanel("my-plugin", "pages-plugin-my-thing");
}
```

Your custom element must implement `ConfigurablePanel` (required) and
optionally `DataReceiver` for data-bound components.

### Element naming

Use `pages-plugin-<name>` prefix for your custom elements.

### DataReceiver

`DataReceiver` is **property-based**, not method-based. The runtime sets
`loading`, `dataSet` (a `TypedDataSet`), and `error` as properties.
Implement the mutual-clearing invariant: setting `dataSet` clears `error`;
setting `error` clears `dataSet`.

## Build and publish

```bash
npm run build      # produces dist/remoteEntry.js + chunks
# Upload dist/ to any static host or CDN
```

## CORS

Your CDN must serve `Access-Control-Allow-Origin` headers. Without them,
the browser blocks cross-origin chunk loading. Most CDNs (Cloudflare,
AWS S3 + CloudFront, Vercel) support this out of the box.

## Shared dependencies

These packages are shared with the host — your plugin uses the host's
copy at runtime (not bundled):

- `lit`, `@lit/reactive-element`, `lit-html`, `lit-element`
- `@casehubio/pages-component`, `@casehubio/pages-viz`, `@casehubio/pages-data`
- `@casehubio/pages-ui-tokens`
- `echarts`

Declare them as `dependencies` in `package.json` for type checking and
dev, but they are not included in your build output.
