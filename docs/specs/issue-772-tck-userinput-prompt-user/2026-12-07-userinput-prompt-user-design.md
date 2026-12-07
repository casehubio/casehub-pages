# TCK UserInputProvider/PromptUser Parity (N2)

**Issue:** casehubio/casehub-pages#772
**Parent:** casehubio/casehub-pages#669
**Date:** 2026-12-07
**TCK level:** L5 (Expert)
**Effort:** M

---

## 1. Problem Statement

The Java runtime supports manual intervention via `UserInputProvider` — a `@FunctionalInterface` that prompts the user for input during failure recovery. When a `FailureRecoveryHandler` returns a `PromptUser` action, the runner calls the provider, injects the response into a `manual` variable scope, and marks the step as RECOVERED.

The TS port (#771) added the `prompt-user` RecoveryAction variant and all recovery infrastructure, but the TCK runner treats `prompt-user` as always-failed (no provider). This issue wires the provider and adds TCK fixtures.

---

## 2. Scope

### In scope
- `UserInputProvider` function type in `recovery.ts`
- Wire `prompt-user` handling in TCK runner's `attemptRecovery` with provider support
- Manual scope accumulation in `runTckTestWithRecovery` (so `${manual.varName}` works)
- `PromptUserTestHandler` test handler
- L5 YAML fixtures for PromptUser scenarios
- Integration tests for multi-prompt, cancel, no-provider cases
- Conformance declaration update

### Out of scope
- Production UserInputProvider implementations (UI prompt dialogs, CLI input)
- Changes to StructuralEvaluator

---

## 3. Design

### 3.1 UserInputProvider Type (`recovery.ts`)

```typescript
export type UserInputProvider =
  (promptText: string, context: Record<string, unknown>) => string | null;
```

Returns `string` for user input, `null` for cancellation. Matches Java's `@FunctionalInterface`.

### 3.2 TCK Runner Extension (`tck-execution.test.ts`)

Extend `runTckTestWithRecovery` signature:

```typescript
async function runTckTestWithRecovery(
  steps: Record<string, unknown>[],
  vars?: Record<string, unknown>,
  handlers?: FailureRecoveryHandler[],
  maxDepth?: number,
  userInputProvider?: UserInputProvider,
): Promise<{ result: Result; outcomes: StepOutcomeRecord[] }>
```

Extend `attemptRecovery` to handle `prompt-user`:

```typescript
case 'prompt-user':
  if (!userInputProvider) {
    return { recovered: false };
  }
  const context: Record<string, unknown> = {
    capability: action.capability,
    variableName: action.variableName,
    ...action.metadata,
  };
  const input = userInputProvider(action.promptText, context);
  if (input === null) {
    return { recovered: false };
  }
  return { recovered: true, outputVars: { [action.variableName]: input } };
```

Add manual scope accumulation in `runTckTestWithRecovery`: when `prompt-user` recovers with outputVars, accumulate into a `manualAccumulator` and inject as `resolver.withObjectScope('manual', manualAccumulator)`.

### 3.3 Test Handler

```typescript
class PromptUserTestHandler implements FailureRecoveryHandler {
  canRecover(failure): boolean {
    return failure.failureCategory === 'unmet-requirement';
  }
  diagnose(failure, context): RecoveryAction {
    // Extract prompt config from failure detail options
    return { kind: 'prompt-user', promptText: ..., variableName: ..., capability: ..., metadata: {} };
  }
}
```

Registered as `'prompt-user'` in `TEST_HANDLERS`.

### 3.4 YAML Fixtures

Add to `failure-recovery.test.yaml` (or a new L5 fixture file):

1. **prompt-user succeeds**: handler returns prompt-user → provider returns value → step RECOVERED, `${manual.varName}` available
2. **prompt-user cancelled**: provider returns null → step FAILED
3. **prompt-user no provider**: no provider configured → step FAILED

Since YAML fixtures need a way to specify the mock provider's response, add `recovery.provider` config:
```yaml
recovery:
  handlers: ["prompt-user"]
  provider:
    response: "+1234567890"  # or null for cancel
```

### 3.5 Integration Tests

Add to `failure-recovery.test.ts`:

1. **Multiple prompts accumulate in manual scope**: two prompt-user recoveries → both values in `${manual.phone}` and `${manual.email}`
2. **Provider context carries capability and variableName**: verify the context map passed to the provider
3. **No provider falls back gracefully**: prompt-user action with no provider → recovered: false

### 3.6 Conformance

Update `conformance.md`: move N2 from open to closed, update L5 status and test counts.

---

## 4. Implementation Sequence

### Batch 1: Type + Runner wiring
- Add `UserInputProvider` type to `recovery.ts`, export from `index.ts`
- Wire `prompt-user` handling in `attemptRecovery` with provider and manual scope
- Add `PromptUserTestHandler` to test handlers

### Batch 2: Tests + Conformance
- Add YAML fixtures and integration tests
- Update conformance declaration

---

## References

- `UserInputProvider.java` — Java SPI interface
- `PlaybookRunnerCore.java:460-484` — Java PromptUser recovery path
- `PlaybookManualPromptTest.java` — Java integration tests (reference for TS tests)
- `recovery.ts` — existing TS recovery types (from #771)
- `tck-execution.test.ts` — existing TCK runner with recovery support (from #771)
- `conformance.md` — conformance declaration to update
