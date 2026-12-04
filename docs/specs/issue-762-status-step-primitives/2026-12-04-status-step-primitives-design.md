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
  disabled?: boolean;
  ariaCurrent?: 'step' | 'location' | 'date' | 'time' | 'page' | true;
}
```

`StatusStepVariant` matches the vocabulary of `PagesStatusDot` in `pages-ui-components` and maps to design tokens (`--pages-{variant}-9`). Domain status values (`satisfied`, `completed`, `active`, `pending`, `failed`, `skipped`, `blocked`) are mapped to variants by consumer components — the primitive does not encode domain knowledge.

`disabled` and `ariaCurrent` are interaction/accessibility properties, not domain knowledge. The consumer maps domain state to these when building the `StatusStepNode[]` array (e.g., goal-progress sets `disabled: true` for pending/blocked goals and `ariaCurrent: 'step'` for the active goal). The primitive places these attributes on the item wrapper element where assistive technology can read them from the focused element.

`StatusStepDirection` maps 1:1 to `RovingDirection` from `RovingTabindexMixin` (which also supports `'both'`). The list operates in a single direction — `'both'` is excluded because a status-step list is either vertical or horizontal, never both simultaneously.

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
@customElement('pages-status-step-list')
class PagesStatusStepList extends RovingTabindexMixin(LitElement) {
  @property() direction: StatusStepDirection = 'vertical';
  @property({ attribute: false }) items: StatusStepNode[] = [];
  @property({ attribute: 'selected-id' }) selectedId?: string;
  @property({ attribute: 'aria-label' }) override ariaLabel: string = '';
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

  override rovingSelector = '[role="listitem"]';
  override rovingDirection: RovingDirection; // derived from `direction`
}
```

**Responsibilities:**
- Direction-aware layout (flex-column for vertical, flex-row for horizontal)
- Connector rendering between items (default: colored line matching `fromNode.variant`; overridable via `renderConnector`)
- Keyboard navigation via `RovingTabindexMixin` — up/down for vertical, left/right for horizontal, Home/End for both
- Enter/Space activation — emits selection event on the focused item
- Selection tracking via `selectedId` property

**Events:** Emits `status-step:select` via `emitPagesEvent()` (from `@casehubio/pages-component`, an existing dependency of `pages-primitives`) when an item is clicked or activated via keyboard (Enter/Space). Topic follows the colon-separated pages-event-contract convention. Payload: `{ id: string, node: StatusStepNode }`.

**Default item rendering:** When `renderItem` is not provided, renders each item using `renderStatusStepItem(node)` — dot + label only.

**Empty state:** When `items` is empty, renders nothing (empty DOM). Consumers that need an empty-state message (like `PagesEventTimeline`'s "No events" div) handle that at a higher level before passing items to the list.

**Focusable container:** Each item is wrapped in a focusable `<div role="listitem" tabindex="...">` managed by `RovingTabindexMixin`. The list itself uses `role="list"`. The `<div>` wrapper (rather than `<button>`) is intentional: some consumers render nested interactive content within items (e.g., the vertical timeline's expand/collapse `<button>`), and nesting `<button>` inside `<button>` is invalid HTML. Enter/Space activation is handled by a keydown handler on the component, consistent with the WAI-ARIA APG composite widget pattern where keyboard interaction is managed by the container, not individual items.

**ARIA attributes:**

| Attribute | Element | Source |
|-----------|---------|--------|
| `role="list"` | Container | Primitive |
| `aria-label` | Container | Consumer-provided via `ariaLabel` property |
| `aria-orientation` | Container | Derived from `direction` (`"vertical"` or `"horizontal"`) |
| `role="listitem"` | Item wrapper | Primitive |
| `aria-current` | Item wrapper | Primitive — from `node.ariaCurrent` if explicitly set; falls back to `"true"` when `node.id === selectedId` and `node.ariaCurrent` is not set. Consumer provides `ariaCurrent` on the node for domain-specific semantics (e.g., goal-progress sets `ariaCurrent: 'step'` on the active goal). |
| `aria-disabled` | Item wrapper | Primitive — `"true"` when `node.disabled === true`. Consumer provides `disabled` on the node based on domain logic (e.g., goal-progress sets `disabled: true` for pending/blocked goals). |

**Disabled items:** When `node.disabled === true`, the primitive sets `aria-disabled="true"` on the wrapper and skips emitting `status-step:select` on click/Enter/Space for that item. This matches the current `PagesGoalProgress` behavior where clicking a disabled `<button>` does not emit `goal:selected`.

Note: `aria-selected` is NOT used. It is invalid on `role="listitem"` per WAI-ARIA 1.2 (only valid on `gridcell`, `option`, `row`, `tab`, `columnheader`, `rowheader`, `treeitem`). The `aria-current` attribute is a global attribute (valid on any role) and its semantics — "indicates the current item within a container or set of related elements" — correctly describe the selected/active item in a status-step list.

**Connectors:** Inserted between items (not before the first or after the last). Default connectors are `<div aria-hidden="true">` elements styled as lines — vertical connectors are 2px wide, centered under the dot column; horizontal connectors fill the gap between stages. Default connector color matches `fromNode.variant` (the preceding node's status). This matches the goal-progress semantic (connector reflects the state of the node you're leaving). The horizontal timeline uses `toNode`-based coloring (connector reflects the state of the node you're entering) and overrides this via `renderConnector`.

## Consumer Refactoring

### PagesGoalProgress

Currently: `GoalBreadcrumbItem` web component + inline list rendering + inline connector rendering. `PagesGoalProgress` extends `RovingTabindexMixin(LitElement)` with `rovingSelector = 'goal-breadcrumb-item'`.

After: Composes `<pages-status-step-list direction="vertical">` with a `renderItem` callback that renders the existing breadcrumb item layout (dot + label + description). `GoalBreadcrumbItem` as a separate web component is removed.

**Mixin transfer:** `PagesGoalProgress` drops `RovingTabindexMixin` from its class hierarchy — `extends LitElement` only. Keyboard navigation is fully delegated to the composed `PagesStatusStepList`. Keeping the mixin on both parent and child would cause duplicate ArrowUp/ArrowDown handlers to fire.

**Layout composition:** The existing sidebar + content flex layout is unchanged. `PagesGoalProgress` keeps its `.sidebar` nav, `.content` div, and `<slot>`. The `<pages-status-step-list>` replaces the inline `<ol>` inside the sidebar nav. The `renderItem` callback renders each item as a `<button>` with `all: unset` (preserving the native button semantics from the current `GoalBreadcrumbItem`), with `aria-label` set by the callback based on `GoalNode` state. `aria-disabled` and `aria-current` are set on the wrapper by the primitive from the node's `disabled` and `ariaCurrent` properties.

**Event forwarding:** `PagesGoalProgress` listens for `pages-event` on the composed `<pages-status-step-list>` element, intercepts `status-step:select`, stops propagation, and re-emits the domain event:

```typescript
// In PagesGoalProgress render():
<pages-status-step-list
  .items=${stepNodes}
  .renderItem=${this._renderGoalItem}
  selected-id=${this.selectedGoalId}
  aria-label="Goal steps"
  @pages-event=${this._handlePrimitiveEvent}
>

private _handlePrimitiveEvent(e: CustomEvent) {
  const { topic, payload } = e.detail;
  if (topic === 'status-step:select') {
    e.stopPropagation();
    emitPagesEvent(this, 'goal:selected', { id: payload.id });
  }
}
```

This preserves the existing `goal:selected` topic that consumers (gallery, casehubio/connectors#399) listen for. Without this forwarding, `status-step:select` would bubble through `PagesGoalProgress`'s shadow DOM with `composed: true` and reach external listeners with the wrong topic — a silent breaking change.

Node mapping:
```typescript
function goalToStepNode(goal: GoalNode): StatusStepNode {
  return {
    id: goal.id,
    label: goal.label,
    variant: goalStatusToVariant(goal.status),
    disabled: goal.status !== 'satisfied' && goal.status !== 'active',
    ariaCurrent: goal.status === 'active' ? 'step' : undefined,
  };
}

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

Currently: `renderVerticalTimeline()` pure function with inline dot styling, inline connector (CSS `::before` pseudo-element), inline keyboard handlers (`_handleVerticalKeyDown`).

After: Composes `<pages-status-step-list direction="vertical">` with a `renderItem` callback for the existing node layout (dot + label + timestamp + actor + expandable detail). Keyboard nav moves from inline handlers to `RovingTabindexMixin` — this adds Home/End support (WAI-ARIA APG compliance fix).

**Keyboard handler removal:** `PagesEventTimeline._handleVerticalKeyDown` and `_handleHorizontalKeyDown` become dead code after refactoring and are removed. `PagesStatusStepList`'s `RovingTabindexMixin` replaces them, adding Home/End support that the inline handlers lacked.

**Filter bar:** The category filter bar (`renderFilterBar()`) stays in `PagesEventTimeline`, rendered before the `<pages-status-step-list>` element. `PagesEventTimeline` filters nodes and passes the filtered array to `PagesStatusStepList.items`. The filter bar is not part of the primitive — it's a consumer-level concern.

**Event forwarding:** `PagesEventTimeline` intercepts `status-step:select` on the composed `<pages-status-step-list>` and re-emits the domain event with the original `EventTimelineNode` and index:

```typescript
// In PagesEventTimeline _renderTimeline():
<pages-status-step-list
  .items=${stepNodes}
  .renderItem=${this._renderTimelineItem}
  direction=${layout}
  aria-label="Timeline"
  @pages-event=${this._handlePrimitiveEvent}
>

private _handlePrimitiveEvent(e: CustomEvent) {
  const { topic, payload } = e.detail;
  if (topic === 'status-step:select') {
    e.stopPropagation();
    const originalNode = this._filteredNodes.find(n => n.key === payload.id);
    if (originalNode) {
      const index = this._filteredNodes.indexOf(originalNode);
      this._handleToggleExpand(originalNode.key);
      emitPagesEvent(this, 'event-timeline:node-selected', { node: originalNode, index });
    }
  }
}
```

This preserves the existing `event-timeline:node-selected` topic (referenced by the DSL composition spec at `docs/specs/issue-317-dsl-composition-gaps/2026-08-17-dsl-composition-gaps-design.md:245`) with the original `EventTimelineNode` payload shape.

Node mapping (incidentally corrects pre-existing `--pages-error-*` token bug — the design system uses `--pages-danger-*`, not `--pages-error-*`):
```typescript
function eventToStepNode(node: EventTimelineNode): StatusStepNode {
  return {
    id: node.key,
    label: node.label,
    variant: eventStatusToVariant(node.status),
  };
}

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

Currently: `renderHorizontalTimeline()` with stage-node circles, inline connector styling, inline keyboard handlers. Uses `--pages-error-9` for failed status (incorrect token — should be `--pages-danger-9`).

After: Composes `<pages-status-step-list direction="horizontal">` with a `renderItem` callback for the stage layout (numbered circle + label + actor + timestamp). The connector coloring is overridden via `renderConnector` — the horizontal timeline uses `toNode`-based coloring (the current node's status determines the preceding connector), which differs from the primitive's default `fromNode`-based coloring. The token correction from `--pages-error-*` → `--pages-danger-*` happens automatically through the variant mapping.

### PagesEventTimeline — compact renderer

**Out of scope.** The compact layout is a summary visualisation (`role="img"`, single-click-to-expand, temporal weight spacing) — not a navigable list. Different interaction model, different ARIA semantics. Stays as `renderCompactTimeline()` in `pages-viz`.

## Package Placement

`PagesStatusStepList` goes in `@casehubio/pages-primitives` under `status-step/`:

```
packages/pages-primitives/src/
  status-step/
    index.ts                        # re-exports
    types.ts                        # StatusStepNode, StatusStepVariant, StatusStepDirection
    pages-status-step-list.ts       # web component (registers pages-status-step-list)
    status-step-item.ts             # renderStatusStepItem() + styles
    pages-status-step-list.test.ts
    status-step-item.test.ts
```

Exported as `@casehubio/pages-primitives/status-step` via package.json exports map, following the existing sub-path convention (`@casehubio/pages-primitives/a11y`).

## What This Spec Does Not Cover

- **Mosaic timeline migrations** (NarrativeTimeline, DocumentTimeline) — these don't exist in this repo yet. They are future consumers, not design drivers. Tracked by casehubio/casehub-mosaic#350.
- **SummarisationTimeline** — multi-lane SVG, too specialised for the shared primitive. This is an architectural exclusion, not deferred work — the multi-lane SVG interaction model is fundamentally different from a linear status-step list.
- **New YAML types** — `PagesStatusStepList` is TS-only. Existing YAML surfaces (`PagesGoalProgress`, `PagesEventTimeline`) are unchanged. This is a scope boundary, not deferred work — YAML types are only needed when new YAML component types are introduced, which is not part of this extraction.

**Relationship to issue #762:** The issue body lists "Migrate mosaic's NarrativeTimeline, DocumentTimeline to shared primitive" as in-scope. This spec covers extraction and pages-side refactoring only. The mosaic migration is tracked separately in casehubio/casehub-mosaic#350 because it requires mosaic-side changes.

## Testing

- **Unit tests for `PagesStatusStepList`:** direction-aware layout rendering, connector insertion between items, keyboard navigation (arrow keys per direction, Home/End), selection via click and Enter/Space, `status-step:select` event emission via `emitPagesEvent()`, disabled items do not emit `status-step:select`, `renderItem` callback invocation, `renderConnector` override, default rendering without callbacks, empty items renders nothing, ARIA attributes (`aria-label`, `aria-orientation`, `aria-current` on selected/current item, `aria-disabled` on disabled items).
- **Unit tests for `renderStatusStepItem`:** renders dot with correct variant class, renders label, renders optional content, applies variant-specific CSS.
- **Consumer refactoring tests:** existing `PagesGoalProgress` and `PagesEventTimeline` behavior must be preserved. Test DOM queries will need updating to match the new structure (e.g., querying `pages-status-step-list` and `[role="listitem"]` instead of `goal-breadcrumb-item`), but the observable behavior — rendering, selection, event emission, keyboard navigation — must be identical. Event topic tests must verify that `goal:selected` and `event-timeline:node-selected` are still emitted with the correct payloads (event forwarding from `status-step:select`). The one intentional behavioral change: event timeline gains Home/End key support.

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
