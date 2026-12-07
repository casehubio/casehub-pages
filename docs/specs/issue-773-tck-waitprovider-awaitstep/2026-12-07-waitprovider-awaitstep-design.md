# WaitProvider / AwaitStep TCK Parity (N3)

**Issue:** #773
**TCK level:** L5
**Effort:** S

## Summary

Port the Java `WaitProvider` SPI, `WaitRequest`, `WaitResult` types, and `AwaitStep` resolved step to the TS runtime. This closes conformance gap N3 — the TS port currently has no equivalent of the request-intervention wait-state pattern.

## Types

### WaitRequest

```typescript
export interface WaitRequest {
  readonly name: string;
  readonly description: string | null;
  readonly context: Record<string, unknown>;
  readonly timeout?: number; // milliseconds
}
```

Maps from Java's `WaitRequest(String name, String description, Map<String, Object> context, Duration timeout)`. Timeout is in milliseconds, matching the TS codebase convention (see `parseDurationMs` in walker.ts).

### WaitResult

```typescript
export type WaitResult =
  | { kind: 'completed'; payload: Record<string, unknown> }
  | { kind: 'timed-out'; name: string }
  | { kind: 'cancelled'; name: string; reason: string };
```

Maps from Java's sealed `WaitResult` with records `Completed`, `TimedOut`, `Cancelled`. Uses TS discriminated union (same pattern as `Result` and `RecoveryAction`).

### WaitProvider

```typescript
export type WaitProvider =
  (request: WaitRequest) => WaitResult;
```

Maps from Java's `@FunctionalInterface WaitProvider { WaitResult await(WaitRequest) }`. Type alias matching `UserInputProvider`'s style.

All three types live in `packages/yaml-core/src/step/recovery.ts` alongside the existing recovery SPI types.

## Walker Changes

### AwaitStep Interface

```typescript
export interface AwaitStep {
  kind: 'await';
  name: string | null;
  interventionName: string;
  description: string | null;
  context: Record<string, unknown>;
  decorators: Record<string, unknown>;
  annotations: unknown[];
}
```

Added to the `ResolvedStep` discriminated union.

### Parsing

The `await` key is already in `RESERVED_KEYS` and `DECORATOR_KEYS`. When `await` appears as a structural type (object value with `intervention:` sub-key), it is parsed as an `AwaitStep`:

```yaml
await:
  intervention: approval-required
  description: "Waiting for ${var.approverName} approval"
  context:
    requestId: "${var.id}"
```

Recognition follows the `barrier`/`quorum` pattern — add an explicit structural check before the decorator fallback: `key === 'await' && typeof value === 'object' && value !== null && !Array.isArray(value) && 'intervention' in value`. The `'intervention' in value` guard distinguishes `await: { intervention: "..." }` (AwaitStep) from any decorator usage. The `await` key stays in both `RESERVED_KEYS` and `DECORATOR_KEYS` — the `await` inside `barrier: { await: [...] }` is a sub-key of the barrier value, not a top-level key, so there is no conflict.

### Validation

- `intervention` is required — throw if missing or blank
- `description` is optional (string or null)
- `context` is optional (defaults to `{}`)

## Evaluator Changes

### evaluateAwait

New method on `StructuralEvaluator`:

1. Lookup `WaitProvider` from `context.services` — if absent, return failure with `"no-provider"` category (fail-closed, matching Java)
2. Resolve variables in `description` using `context.resolver.resolveString()`
3. Resolve string values in `context` map using `context.resolver.resolveString()` per entry
4. Read `timeout` from decorators, parse with `parseDurationMs` if present
5. Build `WaitRequest` and call provider
6. Map result: `completed` → `stepSuccess(payload)`, `timed-out` → `stepFailure` with `"timeout"` category, `cancelled` → `stepFailure` with `"cancelled"` category
7. Wrap provider call in try/catch — runtime errors return failure with `"provider-error"` category

### Dispatch

Add `case 'await': return this.evaluateAwait(step, context);` to the `dispatch` switch.

## TCK Fixtures

### L5 YAML Fixtures

New file: `packages/yaml-core/src/test/tck/level-5-expert/await-intervention.test.yaml`

Test cases:
1. **await-completed** — provider returns `completed` with payload, assert payload accessible
2. **await-timed-out** — provider returns `timed-out`, expect failure
3. **await-cancelled** — provider returns `cancelled` with reason, expect failure
4. **await-no-provider** — no provider registered, expect failure (fail-closed)
5. **await-with-variable-resolution** — description and context contain `${var.x}` expressions, verify they resolve before reaching provider

### Integration Tests

In `tck-execution.test.ts`:
- Register `WaitProvider` in `MapServiceRegistry` for test scenarios
- Wire test providers that return each result variant
- Verify variable resolution in description and context
- Verify no-provider fail-closed behavior

### Test Directory

Create `level-5-expert/` directory under the TCK test path. Add to `LEVEL_DIRS` map in `tck-execution.test.ts`:
```typescript
const LEVEL_DIRS: Record<number, string> = {
  1: 'level-1-foundational',
  2: 'level-2-basic-patterns',
  5: 'level-5-expert',
};
```

## Exports

Add to `packages/yaml-core/src/step/index.ts`:
- Type exports: `AwaitStep`, `WaitProvider`, `WaitRequest`, `WaitResult`
- Add `AwaitStep` to the `ResolvedStep` type export group

## Conformance

Update `docs/conformance.md`:
- Add N3 to Closed Gaps table: `N3 | WaitProvider SPI ported; L5 TCK fixtures verify await-intervention with ServiceRegistry wiring`
- Update L5 status and test counts

## References

- Java `WaitProvider.java`, `WaitRequest.java`, `WaitResult.java` — `/platform/yaml-step-runtime/src/main/java/io/casehub/yaml/step/runner/`
- Java `Walker.java:727-738` — `await` structural key parsing
- Java `StructuralStepEvaluator.java:839-872` — `evaluateAwait` method
- `packages/yaml-core/src/step/recovery.ts` — existing recovery SPI types
- `packages/yaml-core/src/step/walker.ts` — ResolvedStep union, structural parsing
- `packages/yaml-core/src/step/structural-evaluator.ts` — evaluator dispatch, ServiceRegistry lookups
- #772 — prior art: UserInputProvider/PromptUser TCK parity (N2)
- D1 decision: ServiceRegistry wiring over constructor injection
