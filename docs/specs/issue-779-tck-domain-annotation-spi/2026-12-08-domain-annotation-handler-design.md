# DomainAnnotationHandler SPI Parity (N10)

**Issue:** casehubio/casehub-pages#779
**Parent:** casehubio/casehub-pages#669 (Playbook TCK and TypeScript Port Parity)
**TCK Level:** L2 (Basic Patterns)
**Date:** 2026-12-08

---

## 1. Problem Statement

The platform (Java) added a `DomainAnnotationHandler` SPI that lets domain-specific code register handlers for playbook annotations beyond the built-in decorator and injection annotations. After `Walker.resolve()` produces the resolved step tree, `Walker.callHandlers()` does a depth-first traversal, invoking all registered handlers for each step that carries annotations. An `AnnotationContext` threads document-level metadata (document type, playbook name) to each handler call.

The TS port has all annotation parsing and step-level annotation infrastructure but lacks the handler dispatch SPI and context threading. This is gap N10.

---

## 2. Platform Contract

### DomainAnnotationHandler

```java
@FunctionalInterface
public interface DomainAnnotationHandler {
    void handle(ResolvedStep step, AnnotationContext context);
}
```

A single-method interface. Called once per `ResolvedStep` where `step.annotations()` is non-empty. The handler reads annotations from the step itself.

### AnnotationContext

```java
public record AnnotationContext(String documentType, Map<String, Object> metadata) {
    public static final AnnotationContext UNKNOWN = new AnnotationContext("unknown", Map.of());
}
```

- `documentType` — identifies the document kind: `"playbook"`, `"goal"`, `"plugin"`, or `"unknown"`
- `metadata` — caller-provided key-value pairs (e.g., `{name: "onboarding"}`)
- `UNKNOWN` — static sentinel for callers that lack document context

### Walker.callHandlers

```java
public static void callHandlers(
    List<ResolvedStep> steps,
    List<DomainAnnotationHandler> handlers,
    AnnotationContext context)
```

Depth-first recursive traversal of the sealed `ResolvedStep` hierarchy:

| Step type | Children traversed |
|-----------|-------------------|
| `BlockStep` | `steps` |
| `ParallelStep` | `steps` |
| `RaceStep` | `branches` |
| `IfElseStep` | `thenSteps`, `elseSteps` |
| `TryCatchFinallyStep` | `trySteps`, `catchSteps`, `finallySteps` |
| `MatchStep` | `cases[*].steps` |
| `SelectStep` | `branches[*].steps` |
| Leaf steps | No recursion |

For each step: (1) if `annotations` is non-empty, invoke every handler with the step and context; (2) recurse into child steps.

A 2-arg overload without `context` passes `AnnotationContext.UNKNOWN`.

### Integration point

`PlaybookRunnerCore` accepts `List<DomainAnnotationHandler>` as a constructor parameter. After `Walker.resolve()` and before the step evaluator runs:

```java
if (!domainAnnotationHandlers.isEmpty()) {
    var annotationContext = new AnnotationContext("playbook", Map.of("name", playbookName));
    Walker.callHandlers(resolved, domainAnnotationHandlers, annotationContext);
}
```

---

## 3. TS Port Design

### 3.1 Types — `domain-annotation-handler.ts`

New file at `packages/yaml-core/src/step/domain-annotation-handler.ts`:

```typescript
import type { ResolvedStep } from './walker.js';

export interface AnnotationContext {
  documentType: string;
  metadata: Record<string, unknown>;
}

export const UNKNOWN_ANNOTATION_CONTEXT: AnnotationContext = {
  documentType: 'unknown',
  metadata: {},
};

export type DomainAnnotationHandler = (step: ResolvedStep, context: AnnotationContext) => void;
```

### 3.2 Walker.callHandlers

Add a static method to the Walker class in `walker.ts`:

```typescript
static callHandlers(
  steps: ResolvedStep[],
  handlers: DomainAnnotationHandler[],
  context: AnnotationContext = UNKNOWN_ANNOTATION_CONTEXT,
): void
```

Traversal logic mirrors the platform exactly. The TS `ResolvedStep` is a discriminated union on `kind`, so the switch uses `step.kind` instead of Java's sealed-class pattern matching. The TS step types map to the platform as follows:

| TS kind | Has children | Children fields |
|---------|-------------|-----------------|
| `block` | yes | `steps` |
| `parallel` | yes | `steps` |
| `race` | yes | `steps` |
| `if-else` | yes | `thenSteps`, `elseSteps` |
| `try-catch-finally` | yes | `trySteps`, `catchSteps`, `finallySteps` |
| `match` | yes | `cases[*].steps` |
| `select` | yes | `branches[*].steps` |
| `plugin` | no | — |
| `invoke` | no | — |
| `barrier` | no | — |
| `quorum` | no | — |
| `delay` | no | — |
| `emit-event` | no | — |
| `control` | no | — |
| `fused-pipeline` | no | — |
| `await` | no | — |

### 3.3 Exports

Export from `packages/yaml-core/src/step/index.ts` and `packages/yaml-core/src/index.ts`:

```typescript
export type { DomainAnnotationHandler, AnnotationContext } from './domain-annotation-handler.js';
export { UNKNOWN_ANNOTATION_CONTEXT } from './domain-annotation-handler.js';
```

### 3.4 TCK Fixtures

Write L2 TCK fixtures at `packages/yaml-core/src/test/tck/level-2-basic-patterns/`:

**`domain-annotation-handler.test.yaml`** — declarative fixture covering:

1. **Handler receives annotated plugin step** — a single `#@audit(PII)` annotated step, handler receives the annotation and context
2. **Handler receives context metadata** — verify `documentType` and `metadata.name` are threaded through
3. **No handler call for unannotated steps** — steps without annotations do not trigger handlers
4. **Recursive traversal into block** — annotated step inside `block:` is visited
5. **Recursive traversal into try-catch** — annotated steps in both `try:` and `catch:` branches are visited
6. **Recursive traversal into match cases** — annotated steps inside match case bodies are visited
7. **Multiple handlers** — all registered handlers are called for each annotated step

If declarative YAML fixtures cannot express handler registration and assertion (the TCK runner would need a handler registration extension), use a `.test.ts` file instead — `domain-annotation-handler.test.ts` alongside the TCK fixtures, following the pattern established by `tck-execution.test.ts`.

### 3.5 TCK Runner Extension

The TCK runner (`yaml-test-executor.ts`) may need a small extension to register domain annotation handlers and call `Walker.callHandlers()` after resolution. This follows the same pattern used for `FailureRecoveryHandler` and `StepExecutionListener` registration in the TCK runner.

---

## 4. Scope

### In scope
- `DomainAnnotationHandler` function type
- `AnnotationContext` interface and `UNKNOWN_ANNOTATION_CONTEXT` constant
- `Walker.callHandlers()` static method with recursive traversal
- Package exports from `step/index.ts` and root `index.ts`
- TCK fixtures proving handler dispatch and context threading
- Unit tests for `callHandlers` traversal (block, if-else, try-catch, match, select, race)

### Out of scope
- Wiring into the pages scenario engine (no `PlaybookRunnerCore` equivalent exists yet)
- Document-type inference from playbook content
- Domain-specific handler implementations (consumers implement these)

---

## 5. Implementation Batches

### Batch 1: Foundation
- **Task 1:** Create `domain-annotation-handler.ts` with types and constant
- **Task 2:** Add `Walker.callHandlers()` to `walker.ts`

### Batch 2: Integration
- **Task 3:** Wire exports from `step/index.ts` and root `index.ts`
- **Task 4:** Write TCK tests (handler dispatch, context threading, recursive traversal)

---

## References

- `Walker.java` (platform `origin/main`) — `callHandlers` method
- `DomainAnnotationHandler.java` (platform `origin/main`) — SPI interface
- `AnnotationContext.java` (platform `origin/main`) — context record
- `PlaybookRunnerCore.java` (platform `origin/main`) — wiring example
- `WalkerAnnotationTest.java` (platform `origin/main`) — unit tests for callHandlers
- `walker.ts` — TS Walker with `resolve()` and `ResolvedStep` types
- `annotation-map.ts` — TS `Annotation` interface
- `structural-evaluator.ts` — TS evaluator (annotation injection point)
- `recovery.ts` — established SPI port pattern (function types, interfaces)
- `step-execution-listener.ts` — established SPI port pattern
- `issue-669 TCK design spec` — gap N10 definition
- `issue-771 decisions.md` — precedent for types+fixtures scope pattern
