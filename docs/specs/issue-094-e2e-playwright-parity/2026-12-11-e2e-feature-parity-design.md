# E2E Feature Parity Test Suite — Design Spec

**Issue:** casehubio/casehub-pages#94
**Branch:** `issue-094-e2e-playwright-parity`
**Date:** 2026-12-11

## Purpose

Permanent E2E test harness for casehub-pages. The DashBuilder feature set is the floor — every capability the old system had is proven to work in pages. The suite then grows with the platform: new features add tests here, regressions are caught here.

## Existing State

- **21 Playwright spec files**, ~175 tests, 3,775 lines
- **Smoke test** covers all 116 samples (load + render + no errors)
- Targeted specs exist for: gallery navigation, charts, selectors, tables, dock drag, floating workspace, builder, view-state persistence, accessibility, themes, code editor, modals, frame sandbox, domain samples, coordination primitives, step workflows
- **Duplicated helpers** across files: `openSample()`, `getComponentStatuses()`, `countRenderedCharts()` copy-pasted in smoke.spec.ts, gallery.spec.ts, selector-filter.spec.ts
- Playwright config: Chromium only, `http-server dist` on port 8081, 30s timeout
- No CI workflow for Playwright
- No real-time test infrastructure (WS/SSE mocking)

## Design

### 1. Shared Test Utilities

Consolidate duplicated helpers into `examples/tests/helpers/`:

```
examples/tests/helpers/
  sample-loader.ts    — openSample(), waitForData()
  component-status.ts — getComponentStatuses(), countRenderedCharts(), countRenderedTables()
  filter-helpers.ts   — getSelectorOptions(), selectFilterOption(), waitForFilterUpdate()
  navigation.ts       — switchToTab(), switchToPage(), getHash(), verifyDeepLink()
  table-helpers.ts    — sortByColumn(), clickNextPage(), getTableRows(), hasSortIndicator()
  assertions.ts       — expectNoErrors(), expectComponentsRendered(), expectDataLoaded()
```

Each existing spec file is updated to import from helpers instead of defining its own copies. IntelliJ refactoring tools handle the extract-and-replace.

### 2. Category Coverage

One spec file per sample category with behavioral assertions. The smoke test proves "it loads." These specs prove "it works."

#### Charts (`charts-parity.spec.ts`)
- Bar, line, area, pie render with echarts canvas
- Correct number of series/data points for known fixtures
- Chart type variants (scatter, bubble, timeseries, meter, density heatmap) render

#### Tables (`tables-parity.spec.ts`)
- Data table loads with rows
- Pagination: next/prev changes visible rows
- Sorting: click header, verify order changes, sort indicator appears
- Column settings: visibility, width applied
- Accumulate flag: data accumulates correctly

#### Metrics (`metrics-parity.spec.ts`)
- Metric components render with values
- Gauges/meters display (canvas or SVG present)
- Badges and countdown render

#### Maps (`maps-parity.spec.ts`)
- SVG heatmap renders SVG elements with data attributes
- Maps component renders (canvas or tile container present)

#### Forms (`forms-parity.spec.ts`)
- Schema form renders input fields from schema
- Contact manager: input, validation feedback, form submission
- Developer registration: multi-field form with validation

#### Layout (`layout-parity.spec.ts`)
- Carousel: navigate slides, content switches
- Stack: switch between stacked views
- Dock workbench: panels render in dock slots
- Tabs: switching tabs changes visible content
- Sidebar: toggle sidebar visibility
- Accordion: expand/collapse sections
- Floating workspace: panels render, can be repositioned

#### Interactivity (`interactivity-parity.spec.ts`)
- Action button: click fires action, downstream component updates
- Dynamic visibility: toggling visibility shows/hides components
- Navigation rebinding: changing navigation target updates bound component
- Selectors and filters: selection updates downstream charts/tables

#### Cross-Filtering (`cross-filter-parity.spec.ts`)
- Select a filter value → downstream chart re-renders with filtered data
- Select a different value → chart updates again
- Reset to "All" → chart shows full dataset
- Multiple selectors: each independently filters its bound components
- Verify data content changes, not just that the component re-renders

#### Graph Editing (`graph-editing-parity.spec.ts`)
- Basic pipeline: nodes and edges render in SVG/canvas
- Interactive editing: node selection, basic interaction
- Multi-select: selecting multiple nodes
- Nested pipeline: nested graph renders

#### Grid Editing (`grid-editing-parity.spec.ts`)
- Grid renders panels in correct positions
- Color grid: panels have distinct styling
- Content layout: panels contain expected content components

#### Content (`content-parity.spec.ts`)
- Alerts render with correct severity styling
- Content types: HTML, markdown, title render with text content

#### Custom Components (`custom-components-parity.spec.ts`)
- Code editor: Monaco/CM loads, has content
- Document diff: diff view renders with two sides
- Iframe components: iframe loads with correct src
- Drift badge: renders with status

#### Theming (`theming-parity.spec.ts`)
- Dark mode: applying dark theme changes CSS custom properties
- Theme picker: selecting a theme applies its tokens
- Theme designer: editing a token value updates preview
- Token showcase: all tokens render with values

#### Monitoring (`monitoring-parity.spec.ts`)
- Representative monitoring dashboards (Ansible, JVM, Kubernetes) render all components
- Metrics, charts, and tables populate with data
- Multi-component layouts render without errors

#### Domain Showcases (`domain-showcases-parity.spec.ts`)
- Multi-component dashboards (Fleet Monitor, Patient Tracker, Sales Dashboard) render
- Cross-component data flow: filters affect charts and tables
- All component types in each showcase render with data

#### Scenarios (`scenarios-parity.spec.ts`)
- UI Automation, External Calls, Data Injection render step cards
- Control flow: if-else, match, try-catch views render
- Step modifiers: decorators display on steps

#### Server (`server-parity.spec.ts`)
- Apps Within Apps: nested application renders
- Multi-Topic Dashboard: multiple data topics render
- Reconnect Replay: component renders (connection mocked)
- Prometheus Metrics: renders with mock data

### 3. Real-Time Mock Server

Lightweight mock servers for WebSocket and SSE, used by real-time sample tests:

```
examples/server/
  mock-ws-server.ts   — WebSocket echo/push server on configurable port
  mock-sse-server.ts  — SSE event stream server on configurable port
```

**WebSocket mock:** Accepts connections, sends periodic JSON data messages matching the format the Polling/Live Event Stream samples expect. Configurable message interval and payload.

**SSE mock:** Streams `data:` events at a configurable interval. Supports `Last-Event-ID` for reconnection replay.

**Integration with Playwright:** The `playwright.config.ts` `webServer` array starts both mock servers alongside `http-server`. Tests for Live Data and Server categories connect to these mocks.

**Test assertions for real-time:**
- Component receives and renders at least one data update after initial load
- Data content changes between updates (not stale)
- Connection established (no error state on component)

### 4. Multi-Page Navigation Tests

Verify tabbed/multi-page dashboards:

- Switch between pages via tab bar → content changes
- URL hash updates to reflect current page
- Direct navigation to URL with page hash → correct page loads
- Back/forward browser navigation works between pages
- Page-specific components load data independently

Covered in `layout-parity.spec.ts` (tabs section) and `navigation.ts` helpers. Note: `view-state.spec.ts` already covers URL deep linking for table sort/pagination state. This work extends URL testing to page-level navigation, not duplicates the table-level tests.

### 5. Playwright Configuration Updates

```typescript
// examples/playwright.config.ts
export default defineConfig({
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
    {
      command: "npx tsx server/mock-sse-server.ts",
      port: 8083,
      reuseExistingServer: true,
    },
  ],
});
```

Changes from current config:
- `retries: 1` — single retry for flaky network/timing issues
- `trace: "on-first-retry"` — capture trace on retry for debugging
- `workers` limited in CI to avoid resource contention
- Three web servers: static gallery + WS mock + SSE mock

### 6. CI Workflow

`.github/workflows/playwright.yml`:

- **Trigger:** PR to main, push to main
- **Steps:**
  1. Checkout
  2. Node setup + yarn install (cached)
  3. Build examples gallery (`yarn build` in examples/)
  4. Install Playwright Chromium (`npx playwright install chromium`)
  5. Run tests (`npx playwright test`)
  6. Upload test results artifact on failure
- **Concurrency:** cancel in-progress runs for same PR

### Not In Scope

- **Screenshot/visual regression baselines** — UI changes too frequently; structural assertions suffice. Can be layered on for productisation.
- **Multi-browser matrix** — Chromium only. Adding Firefox/WebKit is a config change when needed.
- **Builder/editor E2E** — already has dedicated specs (`builder.spec.ts`, `code-editor.spec.ts`), not duplicated here.
- **Performance benchmarks** — this suite tests correctness, not speed.

## File Organisation

```
examples/
  playwright.config.ts              — updated config
  server/
    mock-ws-server.ts               — new: WS mock
    mock-sse-server.ts              — new: SSE mock
  tests/
    helpers/
      sample-loader.ts              — new: shared openSample, waitForData
      component-status.ts           — new: shared status helpers
      filter-helpers.ts             — new: shared filter interaction
      navigation.ts                 — new: shared page/tab navigation
      table-helpers.ts              — new: shared table interaction
      assertions.ts                 — new: shared assertion utilities
    charts-parity.spec.ts           — new
    tables-parity.spec.ts           — new
    metrics-parity.spec.ts          — new
    maps-parity.spec.ts             — new
    forms-parity.spec.ts            — new
    layout-parity.spec.ts           — new
    interactivity-parity.spec.ts    — new
    cross-filter-parity.spec.ts     — new
    graph-editing-parity.spec.ts    — new
    grid-editing-parity.spec.ts     — new
    content-parity.spec.ts          — new
    custom-components-parity.spec.ts — new
    theming-parity.spec.ts          — new
    monitoring-parity.spec.ts       — new
    domain-showcases-parity.spec.ts — new
    scenarios-parity.spec.ts        — new
    server-parity.spec.ts           — new
    smoke.spec.ts                   — updated: imports from helpers
    gallery.spec.ts                 — updated: imports from helpers
    selector-filter.spec.ts         — updated: imports from helpers
    [other existing specs]          — updated: imports from helpers

.github/workflows/
  playwright.yml                    — new: CI workflow
```

## References

- casehubio/casehub-pages#94 — issue definition
- Migration spec §06 — six-layer testing strategy
- `examples/playwright.config.ts` — existing Playwright configuration
- `examples/tests/smoke.spec.ts` — existing smoke test pattern and helpers
- `examples/tests/gallery.spec.ts` — existing gallery test pattern and helpers
- `examples/tests/selector-filter.spec.ts` — existing filter test pattern
- `examples/tests/view-state.spec.ts` — existing URL persistence tests
- `examples/server/` — existing server infrastructure
- `examples/dist/samples.json` — gallery sample manifest (116 samples, 18 categories)
