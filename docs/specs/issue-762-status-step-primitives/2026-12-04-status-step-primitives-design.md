# StatusStepList/StatusStepItem Primitives — Design Spec

**Issue:** casehubio/casehub-pages#762
**Branch:** `issue-762-status-step-primitives`
**Package:** `@casehubio/pages-primitives/status-step`

## Problem

Multiple components render the same visual pattern: status-indicated items (dots + labels) in directional lists with connecting lines. `PagesGoalProgress` and `PagesEventTimeline` (vertical + horizontal renderers) each implement this independently — different types, different status vocabularies, different keyboard handling, duplicated connector rendering.

## Architecture

Three-layer composable architecture where each layer is independently useful:

### Layer 1 — Types

```typescript
type StatusStepVariant = 'success' | 'warning' | 'danger' | 'neutral' | 'info' | 'accent';

type StatusStepDirection = 'vertical' | 'horizontal';

interface StatusStepNode {
  id: string;
  label: string;
  variant: StatusStepVariant;
}
```

`StatusStepVariant` matches the vocabulary of `PagesStatusDot` in `pages-ui-components` and maps to design tokens (`--pages-{variant}-9`). Domain status values (`satisfied`, `completed`, `active`, `pending`, `failed`, `skipped`, `blocked`) are mapped to variants by consumer components — the primitive does not encode domain knowledge.

### Layer 2 — Item render function

```typescript
function renderStatusStepItem(
  node: StatusStepNode,
  content?: TemplateResult
): TemplateResult;

const statusStepItemStyles: CSSResult;
```

Renders: variant-colored dot + label + optional caller-provided content. The dot is CSS inside the caller's shadow root, not a separate `PagesStatusDot` component — avoids shadow DOM boundaries that would complicate roving tabindex.

The render function is optional — consumers can use the `renderItem` callback on `StatusStepList` to render items however they want. `renderStatusStepItem` is a convenience for the common case.

### Layer 3 — List web component

```typescript
@customElement('status-step-list')
class StatusStepList extends RovingTabindexMixin(LitElement) {
  @property() direction: StatusStepDirection = 'vertical';
  @property({ attribute: false }) items: StatusStepNode[] = [];
  @property({ attribute: 'selected-id' }) selectedId?: string;
  @property({ attribute: false }) renderItem?: (
    node: StatusStepNode,
    index: number,
    selected: boolean
  ) => TemplateResult;
  @property({ attribute: false }) renderConnector?: (
    fromNode: StatusStepNode,
    toNode: StatusStepNode,
    direction: StatusStepDirection
  ) => TemplateResult;
}
```

**Responsibilities:**
- Direction-aware layout (flex-column for vertical, flex-row for horizontal)
- Connector rendering between items (default: colored line matching `fromNode.variant`; overridable via `renderConnector`)
- Keyboard navigation via `RovingTabindexMixin` — up/down for vertical, left/right for horizontal, Home/End for both
- Selection tracking via `selectedId` property
- Emits `status-step:select` event when an item is clicked or activated via keyboard (Enter/Space)

**Default item rendering:** When `renderItem` is not provided, renders each item using `renderStatusStepItem(node)` — dot + label only.

**Focusable container:** Each item is wrapped in a focusable `<div role="listitem" tabindex="...">` managed by `RovingTabindexMixin`. The list itself uses `role="list"`.

**Connectors:** Inserted between items (not before the first or after the last). Default connectors are `<div>` elements styled as lines — vertical connectors are 2px wide, centered under the dot column; horizontal connectors fill the gap between stages.

## Consumer Refactoring

### PagesGoalProgress

Currently: `GoalBreadcrumbItem` web component + inline list rendering + inline connector rendering.

After: Composes `<status-step-list direction="vertical">` with a `renderItem` callback that renders the existing breadcrumb item layout (dot + label + description). `GoalBreadcrumbItem` as a separate web component is removed.

Variant mapping:
```typescript
function goalStatusToVariant(status: GoalStatus): StatusStepVariant {
  switch (status) {
    case 'satisfied': return 'success';
    case 'active': return 'accent';
    case 'pending': return 'neutral';
    case 'blocked': return 'danger';
  }
}
```

`GoalNode` stays as a domain type. The component maps `GoalNode[]` → `StatusStepNode[]` at the boundary, passing domain-specific data through the render callback's closure.

### PagesEventTimeline — vertical renderer

Currently: `renderVerticalTimeline()` pure function with inline dot styling, inline connector (CSS `::before` pseudo-element), inline keyboard handlers.

After: Composes `<status-step-list direction="vertical">` with a `renderItem` callback for the existing node layout (dot + label + timestamp + actor + expandable detail). Keyboard nav moves from inline handlers to `RovingTabindexMixin` — this adds Home/End support (WAI-ARIA APG compliance fix).

Variant mapping:
```typescript
function eventStatusToVariant(status: EventNodeStatus): StatusStepVariant {
  switch (status) {
    case 'completed': return 'success';
    case 'active': return 'accent';
    case 'pending': return 'neutral';
    case 'failed': return 'danger';
    case 'skipped': return 'neutral';
  }
}
```

### PagesEventTimeline — horizontal renderer

Currently: `renderHorizontalTimeline()` with stage-node circles, inline connector styling, inline keyboard handlers.

After: Composes `<status-step-list direction="horizontal">` with a `renderItem` callback for the stage layout (numbered circle + label + actor + timestamp).

### PagesEventTimeline — compact renderer

**Out of scope.** The compact layout is a summary visualisation (`role="img"`, single-click-to-expand, temporal weight spacing) — not a navigable list. Different interaction model, different ARIA semantics. Stays as `renderCompactTimeline()` in `pages-viz`.

## Package Placement

`StatusStepList` goes in `@casehubio/pages-primitives` under `status-step/`:

```
packages/pages-primitives/src/
  status-step/
    index.ts              # re-exports
    types.ts              # StatusStepNode, StatusStepVariant, StatusStepDirection
    status-step-list.ts   # web component
    status-step-item.ts   # renderStatusStepItem() + styles
    status-step-list.test.ts
    status-step-item.test.ts
```

Exported as `@casehubio/pages-primitives/status-step` via package.json exports map, following the existing sub-path convention (`@casehubio/pages-primitives/a11y`).

## What This Spec Does Not Cover

- **Mosaic timeline migrations** (NarrativeTimeline, DocumentTimeline) — these don't exist in this repo yet. They are future consumers, not design drivers.
- **SummarisationTimeline** — multi-lane SVG, too specialised for the shared primitive.
- **New YAML types** — `StatusStepList` is TS-only. Existing YAML surfaces (`PagesGoalProgress`, `PagesEventTimeline`) are unchanged.

## Testing

- **Unit tests for `StatusStepList`:** direction-aware layout rendering, connector insertion between items, keyboard navigation (arrow keys per direction, Home/End), selection via click and Enter/Space, `status-step:select` event emission, `renderItem` callback invocation, `renderConnector` override, default rendering without callbacks.
- **Unit tests for `renderStatusStepItem`:** renders dot with correct variant class, renders label, renders optional content, applies variant-specific CSS.
- **Consumer refactoring tests:** existing `PagesGoalProgress` and `PagesEventTimeline` test suites must pass unchanged (behavior-preserving refactor). The one intentional behavioral change: event timeline gains Home/End key support.

## References

- `packages/pages-goal-progress/src/goal-breadcrumb-item.ts` — current breadcrumb item to extract
- `packages/pages-goal-progress/src/pages-goal-progress.ts` — current list rendering + connector logic
- `packages/pages-goal-progress/src/types.ts` — GoalNode, GoalStatus
- `packages/pages-viz/src/components/PagesEventTimeline.ts` — event timeline orchestrator
- `packages/pages-viz/src/components/event-timeline-types.ts` — EventTimelineNode, EventNodeStatus
- `packages/pages-viz/src/components/event-timeline/renderers/vertical.ts` — vertical renderer
- `packages/pages-viz/src/components/event-timeline/renderers/horizontal.ts` — horizontal renderer
- `packages/pages-viz/src/components/event-timeline/renderers/compact.ts` — compact renderer (out of scope)
- `packages/pages-ui-components/src/status-dot/pages-status-dot.ts` — PagesStatusDot variant vocabulary
- `packages/pages-primitives/src/a11y/roving-tabindex.ts` — RovingTabindexMixin
- casehubio/casehub-pages#757 — goal-progress (first consumer)
