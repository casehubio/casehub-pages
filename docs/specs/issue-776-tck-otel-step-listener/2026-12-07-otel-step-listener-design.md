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

### beforeStep(step)

- Creates a span named `step:<action>` (e.g., `step:log`, `step:if-else`, `step:block`)
  - For plugin steps: uses `entry.qualifiedName` as the action
  - For structural steps: uses `step.kind`
- Sets attributes: `step.name` (the user-assigned name, if any), `step.kind`
- Activates the span via `trace.setSpan(context.active(), span)` and pushes the resulting context onto an internal stack

### afterStep(step, result, detail)

- Pops the span context from the internal stack
- Sets `step.outcome` attribute to `result.kind` (`success` or `failure`)
- On failure: sets span status to `SpanStatusCode.ERROR` with `result.message`
- Ends the span

### onBackgroundFailure(stepName, result)

- Creates a standalone span `step:background-failure:<stepName>` (no stack interaction)
- Sets error status and message
- Ends the span immediately

## 4. Span Context Stack

Java uses ThreadLocal for span nesting. In TS, the evaluator calls `beforeStep` → `dispatch` → `afterStep` for each step. Within a single execution thread, an internal `Array<{ span: Span; context: Context }>` works as a stack — `beforeStep` pushes, `afterStep` pops. This is correct because:

- Block/if-else/try-catch steps nest: parent's `beforeStep` is called, then each child's before/after pair, then parent's `afterStep` — stack handles this naturally
- Parallel steps: each branch runs concurrently but the evaluator's listener calls are still paired per step — the stack handles interleaving correctly as long as each before/after pair matches (which it does, since `StructuralEvaluator.evaluate()` guarantees this)

## 5. TCK Fixtures

New fixture: `packages/yaml-core/src/test/tck/level-1-foundational/otel-listener.test.yaml`

The fixture format declares an `otel` config section. Tests use a mock tracer to verify span lifecycle:

1. **Single step creates and ends span** — log one step, assert span started and ended with correct name
2. **Span attributes set correctly** — step name, kind, and outcome attributes present
3. **Failure sets error status** — step that fails, assert span has ERROR status
4. **Nested steps create nested spans** — block with children, assert parent span contains child spans

The TCK test runner gains:
- A `MockTracer` / `MockSpan` that records operations (start, set attribute, set status, end)
- A `resolveOtelListener()` function to build listener config from fixture YAML
- Updated test runner loop to handle `otel` config and `expectSpans` assertions

## 6. Unit Tests

New file: `packages/yaml-core/src/step/otel-step-execution-listener.test.ts`

Tests with mock tracer:

1. Creates span with correct name for plugin step (`step:log`)
2. Creates span with correct name for structural step (`step:if-else`)
3. Sets step.name attribute when step has a user-assigned name
4. Sets step.kind attribute
5. Sets outcome=success on successful step
6. Sets ERROR status and message on failed step
7. Ends span after step completes
8. Handles nested steps — stack push/pop for block with children
9. `onBackgroundFailure` creates standalone error span
10. No-ops gracefully when tracer returns no-op spans (SDK absent)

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
| `packages/yaml-core/src/step/otel-step-execution-listener.test.ts` | **New** — unit tests |
| `packages/yaml-core/src/test/tck/level-1-foundational/otel-listener.test.yaml` | **New** — L1 fixture |
| `packages/yaml-core/src/test/tck/tck-execution.test.ts` | **Modified** — OTel fixture wiring |
| `packages/yaml-core/src/step/index.ts` | **Modified** — re-export |

## References

- Java `OTelStepExecutionListener.java` — span lifecycle (beforeStep starts, afterStep ends, onBackgroundFailure standalone)
- Java `StructuralStepEvaluator.evaluateInternal()` — listener call sites
- TS `step-execution-listener.ts` — interface from #775
- TS `structural-evaluator.ts:30-51` — evaluate method with listener hooks (#775)
- TS `tck-execution.test.ts` — TCK test runner patterns
- `@opentelemetry/api` package — stable API layer for library consumption
- Design spec `2026-12-06-playbook-tck-design.md` — gap N6 in §5.2
