# Design: OTelStepExecutionListener

**Issue:** casehubio/casehub-pages#776 — TCK OTelStepExecutionListener parity (N6)
**TCK Level:** L1
**Effort:** M

## 1. Problem

The Java platform has an `OTelStepExecutionListener` that creates OpenTelemetry spans around step execution for observability. The TS port has `StepExecutionListener` (#775) but no concrete OTel implementation — this is gap N6 in the TCK parity audit.

## 2. Dependency

Add `@opentelemetry/api` as a dependency of `packages/yaml-core/package.json`. This is the stable API layer (~50KB) — no SDK, no implementation bundled. All calls are no-ops when no OTel SDK is registered by the application. This matches Java's approach of depending on `io.opentelemetry:opentelemetry-api`.

## 3. OTelStepExecutionListener

New file: `packages/yaml-core/src/step/otel-step-execution-listener.ts`

Implements `StepExecutionListener`. Constructor takes a `Tracer` instance from `@opentelemetry/api` — the application provides it.

### Attribute namespace

Matches the Java convention: all attributes use the `casehub.step.*` namespace.

| Attribute | Type | Set in | Description |
|-----------|------|--------|-------------|
| `casehub.step.name` | string | `afterStep` | User-assigned step name (omitted when null) |
| `casehub.step.type` | string | `afterStep` | Step kind (`plugin`, `block`, `if-else`, etc.) |
| `casehub.step.action` | string | `afterStep` | Plugin qualifiedName (plugin steps only, omitted for structural) |
| `casehub.step.outcome` | string | `afterStep` | `success` or `failure` |
| `casehub.step.audit` | string | `afterStep` | From `result.executionMetadata['casehub.step.audit']` if present |

All attributes are set in `afterStep`, not `beforeStep` — matching Java's lifecycle. If a step hangs without completing `afterStep`, the in-flight span is bare (no attributes), which is the correct Java behavior.

### beforeStep(step)

- Creates a span named `step:<action>`:
  - For plugin steps: uses `entry.qualifiedName` (e.g., `step:log`)
  - For structural steps: uses `step.kind` (e.g., `step:if-else`, `step:block`)
- Activates the span via `trace.setSpan(context.active(), span)`
- Stores the span in an internal `Map` keyed by step reference (see §4)

### afterStep(step, result, detail)

- Looks up the span from the internal `Map` by step reference
- If not found: no-op (defensive guard against mismatched calls)
- Sets all attributes (see table above)
- If `step.name` is null: omits `casehub.step.name` attribute entirely (matches Java's null check)
- On failure: sets span status to `SpanStatusCode.ERROR` with `result.message`
- Ends the span
- Removes the entry from the Map

### onBackgroundFailure(stepName, result)

- Creates a standalone span `step:background:<stepName>` (matches Java naming)
- Sets `casehub.step.outcome` to `failure`
- Sets error status with `result.message`
- Ends the span immediately
- No Map interaction (standalone span)

**Note:** `onBackgroundFailure` currently has no callers in production code — `StructuralEvaluator` does not invoke it. This method is ported for interface completeness. The caller will be added when background step failure reporting is ported.

## 4. Span Context Map (not Stack)

Java uses `ThreadLocal<Deque<SpanEntry>>` for span nesting — each thread gets its own stack. In TS, the evaluator's `evaluate()` method is async. For parallel steps (`evaluateParallel`), multiple child `evaluate()` calls run concurrently via `Promise.allSettled`. Their `beforeStep`/`afterStep` calls can interleave in arbitrary order depending on which async operation completes first.

A LIFO stack would mis-pair spans with steps under interleaving:
1. A's `beforeStep` pushes A_span
2. B's `beforeStep` pushes B_span
3. A's `afterStep` pops → gets B_span (wrong!)

**Solution:** Use an internal `Map<ResolvedStep, { span: Span; parentContext: Context }>` instead of a stack. Each step gets its own keyed entry — `beforeStep` stores by step reference, `afterStep` looks up by step reference. This handles arbitrary interleaving correctly.

Block/if-else/try-catch nesting works naturally: the parent step's Map entry persists while children are processed, and each child has its own distinct entry.

## 5. TCK Fixtures

New fixture: `packages/yaml-core/src/test/tck/level-1-foundational/otel-listener.test.yaml`

The fixture format declares an `otel: true` flag. When present, the test runner creates a `MockTracer` that records span operations and wires an `OTelStepExecutionListener` with it.

**MockTracer/MockSpan:** The `MockTracer` implements `@opentelemetry/api`'s `Tracer` interface. `MockSpan` records: `name`, `attributes` (Map), `status`, `ended` (boolean), `parentSpanId` (for nesting). The MockTracer exposes a `spans: MockSpan[]` array for assertions.

**Assertion format:** `expectSpans` is an array of objects, each with `name`, optional `attributes`, optional `status`, and optional `parentName` (for nesting validation). Example:

```yaml
expectSpans:
  - name: "step:log"
    attributes:
      casehub.step.outcome: success
  - name: "step:assertThat"
    attributes:
      casehub.step.outcome: success
```

Tests:

1. **Single step creates span** — log one step, assert span started and ended with correct name and outcome
2. **Span attributes set correctly** — step name, type, action, outcome attributes present with `casehub.step.*` namespace
3. **Failure sets error status** — step that fails, assert span has ERROR status and failure message
4. **Nested steps create parent-child spans** — block with children, assert parent span contains child spans via `parentName`
5. **Parallel steps create independent spans** — parallel with two branches, assert both spans exist with correct names (no mis-pairing)

## 6. Unit Tests

New file: `packages/yaml-core/src/step/otel-step-execution-listener.test.ts`

Tests with mock tracer:

1. Creates span with correct name for plugin step (`step:log`)
2. Creates span with correct name for structural step (`step:if-else`)
3. Sets `casehub.step.name` attribute when step has a user-assigned name
4. Omits `casehub.step.name` attribute when step name is null
5. Sets `casehub.step.type` attribute to step kind
6. Sets `casehub.step.action` for plugin steps only
7. Sets `casehub.step.outcome` to `success` on successful step
8. Sets `casehub.step.audit` from executionMetadata when present
9. Sets ERROR status and message on failed step
10. Ends span after step completes
11. Handles nested steps — Map keyed by step reference
12. Handles parallel step interleaving — Map lookup by step reference, not stack pop
13. `onBackgroundFailure` creates standalone error span named `step:background:<name>`
14. No-ops gracefully when tracer returns no-op spans (SDK absent)
15. `afterStep` without matching `beforeStep` is a no-op (defensive guard)

## 7. Exports

Add to `packages/yaml-core/src/step/index.ts`:
```typescript
export { OTelStepExecutionListener } from './otel-step-execution-listener.js';
```

## 8. Files

| File | Change |
|------|--------|
| `packages/yaml-core/package.json` | **Modified** — add `@opentelemetry/api` dependency |
| `packages/yaml-core/src/step/otel-step-execution-listener.ts` | **New** — OTel listener |
| `packages/yaml-core/src/step/otel-step-execution-listener.test.ts` | **New** — unit tests with mock tracer |
| `packages/yaml-core/src/test/tck/level-1-foundational/otel-listener.test.yaml` | **New** — L1 fixture |
| `packages/yaml-core/src/test/tck/tck-execution.test.ts` | **Modified** — OTel fixture wiring |
| `packages/yaml-core/src/step/index.ts` | **Modified** — re-export |

## 9. Known Gaps

- **SKIPPED outcome:** Java handles `result.isSkipped()` as a third outcome. The TS `Result` type only has `success` and `failure` — no SKIPPED variant. This is a known platform difference, not addressed in this issue.
- **`onBackgroundFailure` caller:** No production code invokes this method yet. Ported for interface completeness.

## References

- Java `OTelStepExecutionListener.java` — span lifecycle, attribute names (`casehub.step.*`), `afterStep`-only attribute setting
- Java `StructuralStepEvaluator.evaluateInternal()` — listener call sites
- TS `step-execution-listener.ts` — interface from #775
- TS `structural-evaluator.ts:30-51` — evaluate method with listener hooks (#775)
- TS `tck-execution.test.ts` — TCK test runner patterns
- `@opentelemetry/api` package — stable API layer for library consumption
- Design spec `2026-12-06-playbook-tck-design.md` — gap N6 in §5.2
- Coherence review `issue-776-otel-listener-coherence-20261207-180342` — 12 findings incorporated
