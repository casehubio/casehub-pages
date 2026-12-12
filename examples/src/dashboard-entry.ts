// Slim dashboard bundle — only the components overunity's CI dashboard needs.
// Import individual components to avoid pulling all 14 chart types.

// Stat tiles (replaces hand-built HTML+CSS KPIs)
import "@casehubio/pages-viz/dist/components/PagesMetric.js";

// Charts (replaces hand-drawn SVG donut/gauge/bars)
import "@casehubio/pages-viz/dist/charts/PagesPieChart.js";
import "@casehubio/pages-viz/dist/charts/PagesMeter.js";
import "@casehubio/pages-viz/dist/charts/PagesBarChart.js";
import "@casehubio/pages-viz/dist/charts/PagesLineChart.js";

// Alerts (build failure notifications)
import "@casehubio/pages-viz/dist/components/PagesAlert.js";
import "@casehubio/pages-viz/dist/components/PagesBadge.js";

// Theming
import { applyTheme, getTheme } from "@casehubio/pages-ui-tokens";

applyTheme('casehub-dark');

export { applyTheme, getTheme };
