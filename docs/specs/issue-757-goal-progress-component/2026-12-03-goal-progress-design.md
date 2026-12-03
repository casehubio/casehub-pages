# Goal Progress Component — Design Spec

**Issue:** casehubio/casehub-pages#757
**Branch:** issue-757-goal-progress-component
**Date:** 2026-12-03

## Overview

A Lit web component for goal-driven setup flows. A sidebar breadcrumb list
shows goal chain state; a slotted content area renders consumer-provided
content for the selected goal. Designed for maximum reusability and LLM
discoverability — self-describing types, single-element API, clear ARIA
semantics.

First consumer: casehubio/connectors#399 (connector setup). The component
is domain-agnostic and intended for any linear goal-chain scenario:
onboarding, pipeline configuration, multi-step setup.

## Data Contract

```typescript
type GoalStatus = 'satisfied' | 'active' | 'pending' | 'blocked';

interface GoalNode {
  id: string;
  label: string;
  status: GoalStatus;
  description?: string;
}
```

Linear array — ordering implies dependency chain. No options array (content
rendering is the consumer's responsibility via slots). No parent/child
references. Future DAG extension could add an optional `dependsOn?: string[]`
without breaking existing consumers.

## Component API

```typescript
@customElement('pages-goal-progress')
class PagesGoalProgress extends LitElement {
  @property({ attribute: false }) goals: GoalNode[] = [];
  @property({ attribute: 'selected-goal-id' }) selectedGoalId?: string;
}
```

- `goals` — ordered list of goal nodes with current status
- `selectedGoalId` — which goal's content to show; defaults to the first
  `active` goal if not set

The component is fully controlled: the consumer owns `selectedGoalId` and
updates it in response to `goal:selected` events.

## Events

Via `emitPagesEvent()` per pages-event-contract protocol:

| Topic | Payload | Trigger |
|-------|---------|---------|
| `goal:selected` | `{ id: string }` | User clicks a satisfied or active breadcrumb |

Pending and blocked breadcrumbs do not emit selection events.

The component does not emit `goal:resolved` — goal completion is the
consumer's domain. Consumers signal resolution by updating the `goals`
array (changing the resolved goal's status to `satisfied` and the next
goal to `active`).

## Layout

```
┌─────────────────────────────────────────┐
│  ┌──────────┐  ┌──────────────────────┐ │
│  │ Sidebar  │  │ Content Area         │ │
│  │          │  │                      │ │
│  │ ● Done ✓ │  │ <slot>               │ │
│  │ ● Done ✓ │  │   Consumer renders   │ │
│  │ ◉ Active │  │   content for the    │ │
│  │ ○ Pending│  │   selected goal      │ │
│  │ ○ Pending│  │                      │ │
│  │          │  │                      │ │
│  └──────────┘  └──────────────────────┘ │
└─────────────────────────────────────────┘
```

- Sidebar: fixed-width left panel, vertical breadcrumb list
- Content: flex-grow right panel, holds a default `<slot>`
- Horizontal flexbox layout at the host level

### CSS Custom Properties

| Property | Default | Purpose |
|----------|---------|---------|
| `--pages-goal-sidebar-width` | `220px` | Sidebar width |

All other styling uses standard `--pages-` design tokens from the
css-design-tokens protocol: spacing (`--pages-space-*`), colours
(`--pages-accent-*`, `--pages-neutral-*`, `--pages-success-*`),
typography (`--pages-font-size-*`), radius (`--pages-radius-*`).

## Breadcrumb Rendering

Each breadcrumb item is an internal `<goal-breadcrumb-item>` sub-component
(not registered as a public custom element — internal to the package).

### Status → Visual Mapping

| Status | Indicator | Colour | Clickable |
|--------|-----------|--------|-----------|
| `satisfied` | Circle with checkmark (✓) | `--pages-success-9` | Yes |
| `active` | Filled/highlighted circle | `--pages-accent-9` | Yes |
| `pending` | Empty circle | `--pages-neutral-6` | No |
| `blocked` | Circle with lock indicator | `--pages-neutral-6` | No |

The selected breadcrumb (matching `selectedGoalId`) receives a background
highlight and left border accent using `--pages-accent-3` / `--pages-accent-9`.

### Connecting Line

A vertical line connects breadcrumb items. Segments between satisfied goals
use `--pages-success-6`; segments after the active goal use
`--pages-neutral-4`.

## Accessibility

Per aria-interaction-contract protocol:

- Host element: `role="region"` with `aria-label="Goal progress"`
- Sidebar list: `role="navigation"` wrapping an `<ol>` with `role="list"`
- Each breadcrumb item: `role="listitem"`
  - Satisfied/active items contain a `<button>` with
    `aria-label="${label}"` and status context
  - Active goal marked with `aria-current="step"`
  - Satisfied goals: `aria-label="${label}, completed"`
  - Pending/blocked items are focusable (`tabindex="-1"` via roving
    tabindex) but `aria-disabled="true"`

### Keyboard Navigation

Via `RovingTabindexMixin` from `@casehubio/pages-primitives/a11y`:

- Arrow Up/Down moves focus between breadcrumb items
- Enter/Space activates a focusable (satisfied/active) breadcrumb
- Pending/blocked items receive focus but do not activate

## Package Structure

```
packages/pages-goal-progress/
  package.json          — @casehubio/pages-goal-progress
  tsconfig.json
  src/
    pages-goal-progress.ts    — main compound component
    goal-breadcrumb-item.ts   — internal sub-component per breadcrumb entry
    types.ts                  — GoalNode, GoalStatus exports
    index.ts                  — barrel export
  gallery.html                — standalone demo page
```

Dependencies:
- `lit` — component framework
- `@casehubio/pages-component` — `emitPagesEvent`
- `@casehubio/pages-primitives` — `RovingTabindexMixin`

No dependency on `pages-viz` base classes (not data-bound).

## Gallery

`gallery.html` with Vite dev server, following pages-step-viewer gallery
pattern. Scenarios:

1. **Happy path** — 2 satisfied, 1 active, 2 pending
2. **All satisfied** — complete chain, all green
3. **Single goal** — minimal case
4. **Blocked goal** — one item blocked
5. **Long chain** — 8+ items, tests scroll behaviour

## Testing

- Unit tests for `PagesGoalProgress`: property reactivity, event dispatch,
  selected-goal-id defaulting, breadcrumb click behaviour
- Unit tests for `GoalBreadcrumbItem`: status rendering, click/no-click
  per status, ARIA attributes
- Accessibility: axe-core validation on rendered gallery scenarios

## Future Considerations

- **DAG topology:** Optional `dependsOn?: string[]` on GoalNode could
  enable branching flows without breaking the linear contract
- **Breadcrumb extraction:** If consumers need just the sidebar list
  without the content wrapper, `goal-breadcrumb-item` can be promoted
  to a public element
- **Transition animations:** Status changes could animate (checkmark
  appear, next goal highlight) using `--pages-duration-*` tokens

## References

- casehubio/casehub-pages#757 — issue definition and data contract
- casehubio/connectors#399 — first consumer (connector setup)
- `packages/pages-step-viewer/` — existing visualization component pattern
- `packages/pages-viz/src/base/PagesContentElement.ts` — base class evaluation (not used)
- `packages/pages-primitives/src/a11y/roving-tabindex.ts` — keyboard navigation mixin
- `packages/pages-component/` — `emitPagesEvent` helper
- `docs/protocols/casehub/web-component-strategy.md` — Lit conventions, element naming
- `docs/protocols/casehub/pages-event-contract.md` — event dispatch pattern
- `docs/protocols/casehub/css-design-tokens.md` — token naming and categories
- `docs/protocols/casehub/aria-interaction-contract.md` — ARIA requirements
