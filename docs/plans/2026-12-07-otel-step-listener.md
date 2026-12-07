# OTelStepExecutionListener Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use
> subagent-driven-development (recommended) or executing-plans to
> implement this plan task-by-task. Each task follows TDD
> (test-driven-development) and uses ide-tooling for structural
> editing. Steps use checkbox (`- [ ]`) syntax for tracking.

**Focal issue:** #776 — TCK OTelStepExecutionListener parity (N6)
**Issue group:** #776

**Goal:** Implement an OTel-based StepExecutionListener that creates spans around step execution, matching the Java platform's attribute namespace and lifecycle.

**Architecture:** `OTelStepExecutionListener` implements `StepExecutionListener` (#775). Takes an OTel `Tracer` from `@opentelemetry/api`. Uses an internal `Map<ResolvedStep, SpanEntry>` (not a stack) for parallel-safe span tracking. All attributes set in `afterStep` with `casehub.step.*` namespace.

**Tech Stack:** TypeScript, `@opentelemetry/api`, Vitest

## Global Constraints

- Attribute namespace: `casehub.step.*` (match Java)
- All attributes set in `afterStep`, not `beforeStep`
- `@opentelemetry/api` as dependency (API only, no SDK)
- `onBackgroundFailure` has no production caller — ported for interface completeness
- TS `Result` has no SKIPPED variant — only `success`/`failure` outcomes

---

## Batch 1: OTelStepExecutionListener with unit tests

### Task 1: Add `@opentelemetry/api` dependency and implement OTelStepExecutionListener

**Files:**
- Modify: `packages/yaml-core/package.json` (add dependency)
- Create: `packages/yaml-core/src/step/otel-step-execution-listener.ts`
- Create: `packages/yaml-core/src/step/otel-step-execution-listener.test.ts`
- Modify: `packages/yaml-core/src/step/index.ts` (add re-export)

**Interfaces:**
- Consumes: `StepExecutionListener` from `./step-execution-listener.js`, `ResolvedStep` and `Result` from `./walker.js`, `Tracer`/`Span`/`SpanStatusCode`/`context`/`trace` from `@opentelemetry/api`
- Produces: `OTelStepExecutionListener` class — used by Task 2 (TCK fixtures)

- [ ] **Step 1: Add `@opentelemetry/api` dependency**

Run: `yarn workspace yaml-core add @opentelemetry/api`

If yarn workspaces are not set up for direct add, manually edit `packages/yaml-core/package.json` — add to `dependencies`:

```json
"@opentelemetry/api": "^1.9.0"
```

Then run: `yarn install`

- [ ] **Step 2: Write failing tests**

Create `packages/yaml-core/src/step/otel-step-execution-listener.test.ts`:

```typescript
import { describe, it, expect, beforeEach } from 'vitest';
import { OTelStepExecutionListener } from './otel-step-execution-listener.js';
import type { ResolvedStep, Result, PluginStep } from './walker.js';
import { stepSuccess, stepFailure } from './walker.js';
import type { Tracer, Span, SpanOptions } from '@opentelemetry/api';
import { SpanStatusCode } from '@opentelemetry/api';

interface MockSpan {
  name: string;
  attributes: Map<string, string>;
  status: { code: number; message?: string } | null;
  ended: boolean;
  end(): void;
  setAttribute(key: string, value: string): this;
  setStatus(status: { code: number; message?: string }): this;
}

function createMockSpan(name: string): MockSpan {
  return {
    name,
    attributes: new Map(),
    status: null,
    ended: false,
    end() { this.ended = true; },
    setAttribute(key: string, value: string) { this.attributes.set(key, value); return this; },
    setStatus(s: { code: number; message?: string }) { this.status = s; return this; },
  };
}

function createMockTracer(): { tracer: Tracer; spans: MockSpan[] } {
  const spans: MockSpan[] = [];
  const tracer = {
    startSpan(name: string, _options?: SpanOptions): Span {
      const span = createMockSpan(name);
      spans.push(span);
      return span as unknown as Span;
    },
    startActiveSpan: undefined as unknown,
  } as unknown as Tracer;
  return { tracer, spans };
}

function makePluginStep(name: string | null, qualifiedName: string): PluginStep {
  return {
    kind: 'plugin',
    name,
    params: {},
    decorators: {},
    entry: {
      qualifiedName,
      definition: { name: qualifiedName, inputs: {}, outputs: {} },
      action: { async execute() { return stepSuccess({}); } },
    },
    annotations: [],
  } as unknown as PluginStep;
}

function makeBlockStep(name: string | null): ResolvedStep {
  return {
    kind: 'block',
    name,
    steps: [],
  } as unknown as ResolvedStep;
}

describe('OTelStepExecutionListener', () => {
  let mock: ReturnType<typeof createMockTracer>;
  let listener: OTelStepExecutionListener;

  beforeEach(() => {
    mock = createMockTracer();
    listener = new OTelStepExecutionListener(mock.tracer);
  });

  it('creates span with correct name for plugin step', () => {
    const step = makePluginStep('my-step', 'log');
    listener.beforeStep(step);
    expect(mock.spans).toHaveLength(1);
    expect(mock.spans[0]!.name).toBe('step:log');
  });

  it('creates span with correct name for structural step', () => {
    const step = makeBlockStep('my-block');
    listener.beforeStep(step);
    expect(mock.spans).toHaveLength(1);
    expect(mock.spans[0]!.name).toBe('step:block');
  });

  it('sets casehub.step.name when step has a name', () => {
    const step = makePluginStep('my-step', 'log');
    const result = stepSuccess({});
    listener.beforeStep(step);
    listener.afterStep(step, result, {});
    expect(mock.spans[0]!.attributes.get('casehub.step.name')).toBe('my-step');
  });

  it('omits casehub.step.name when step name is null', () => {
    const step = makePluginStep(null, 'log');
    const result = stepSuccess({});
    listener.beforeStep(step);
    listener.afterStep(step, result, {});
    expect(mock.spans[0]!.attributes.has('casehub.step.name')).toBe(false);
  });

  it('sets casehub.step.type to step kind', () => {
    const step = makePluginStep('s', 'log');
    listener.beforeStep(step);
    listener.afterStep(step, stepSuccess({}), {});
    expect(mock.spans[0]!.attributes.get('casehub.step.type')).toBe('plugin');
  });

  it('sets casehub.step.action for plugin steps', () => {
    const step = makePluginStep('s', 'log');
    listener.beforeStep(step);
    listener.afterStep(step, stepSuccess({}), {});
    expect(mock.spans[0]!.attributes.get('casehub.step.action')).toBe('log');
  });

  it('does not set casehub.step.action for structural steps', () => {
    const step = makeBlockStep('b');
    listener.beforeStep(step);
    listener.afterStep(step, stepSuccess({}), {});
    expect(mock.spans[0]!.attributes.has('casehub.step.action')).toBe(false);
  });

  it('sets casehub.step.outcome to success', () => {
    const step = makePluginStep('s', 'log');
    listener.beforeStep(step);
    listener.afterStep(step, stepSuccess({}), {});
    expect(mock.spans[0]!.attributes.get('casehub.step.outcome')).toBe('success');
  });

  it('sets casehub.step.audit from executionMetadata', () => {
    const step = makePluginStep('s', 'log');
    const result = stepSuccess({}, { 'casehub.step.audit': 'audited' });
    listener.beforeStep(step);
    listener.afterStep(step, result, {});
    expect(mock.spans[0]!.attributes.get('casehub.step.audit')).toBe('audited');
  });

  it('sets ERROR status on failure', () => {
    const step = makePluginStep('s', 'log');
    const result = stepFailure('something broke');
    listener.beforeStep(step);
    listener.afterStep(step, result, {});
    expect(mock.spans[0]!.status).toEqual({
      code: SpanStatusCode.ERROR,
      message: 'something broke',
    });
    expect(mock.spans[0]!.attributes.get('casehub.step.outcome')).toBe('failure');
  });

  it('ends span after afterStep', () => {
    const step = makePluginStep('s', 'log');
    listener.beforeStep(step);
    expect(mock.spans[0]!.ended).toBe(false);
    listener.afterStep(step, stepSuccess({}), {});
    expect(mock.spans[0]!.ended).toBe(true);
  });

  it('handles parallel step interleaving via Map', () => {
    const stepA = makePluginStep('a', 'log');
    const stepB = makePluginStep('b', 'log');
    listener.beforeStep(stepA);
    listener.beforeStep(stepB);
    listener.afterStep(stepA, stepSuccess({}), {});
    listener.afterStep(stepB, stepSuccess({}), {});
    expect(mock.spans[0]!.name).toBe('step:log');
    expect(mock.spans[0]!.attributes.get('casehub.step.name')).toBe('a');
    expect(mock.spans[0]!.ended).toBe(true);
    expect(mock.spans[1]!.attributes.get('casehub.step.name')).toBe('b');
    expect(mock.spans[1]!.ended).toBe(true);
  });

  it('onBackgroundFailure creates standalone error span', () => {
    listener.onBackgroundFailure!('bg-step', stepFailure('bg error'));
    expect(mock.spans).toHaveLength(1);
    expect(mock.spans[0]!.name).toBe('step:background:bg-step');
    expect(mock.spans[0]!.status).toEqual({
      code: SpanStatusCode.ERROR,
      message: 'bg error',
    });
    expect(mock.spans[0]!.ended).toBe(true);
  });

  it('afterStep without matching beforeStep is a no-op', () => {
    const step = makePluginStep('orphan', 'log');
    listener.afterStep(step, stepSuccess({}), {});
    expect(mock.spans).toHaveLength(0);
  });
});
```

- [ ] **Step 3: Run tests to verify they fail**

Run: `npx vitest run packages/yaml-core/src/step/otel-step-execution-listener.test.ts`
Expected: FAIL — module not found

- [ ] **Step 4: Implement OTelStepExecutionListener**

Create `packages/yaml-core/src/step/otel-step-execution-listener.ts`:

```typescript
import type { Tracer, Span } from '@opentelemetry/api';
import { SpanStatusCode } from '@opentelemetry/api';
import type { ResolvedStep, Result } from './walker.js';
import type { StepExecutionListener } from './step-execution-listener.js';

interface SpanEntry {
  span: Span;
}

export class OTelStepExecutionListener implements StepExecutionListener {
  private readonly tracer: Tracer;
  private readonly activeSpans = new Map<ResolvedStep, SpanEntry>();

  constructor(tracer: Tracer) {
    this.tracer = tracer;
  }

  beforeStep(step: ResolvedStep): void {
    const spanName = `step:${step.kind === 'plugin' ? (step as { entry: { qualifiedName: string } }).entry.qualifiedName : step.kind}`;
    const span = this.tracer.startSpan(spanName);
    this.activeSpans.set(step, { span });
  }

  afterStep(step: ResolvedStep, result: Result, _detail: Record<string, unknown>): void {
    const entry = this.activeSpans.get(step);
    if (!entry) return;
    this.activeSpans.delete(step);

    const { span } = entry;

    if (step.name != null) {
      span.setAttribute('casehub.step.name', step.name);
    }
    span.setAttribute('casehub.step.type', step.kind);

    if (step.kind === 'plugin') {
      span.setAttribute('casehub.step.action', (step as { entry: { qualifiedName: string } }).entry.qualifiedName);
    }

    span.setAttribute('casehub.step.outcome', result.kind);

    if (result.kind === 'success' && result.executionMetadata) {
      const audit = result.executionMetadata['casehub.step.audit'];
      if (audit != null) {
        span.setAttribute('casehub.step.audit', String(audit));
      }
    }

    if (result.kind === 'failure') {
      span.setStatus({ code: SpanStatusCode.ERROR, message: result.message });
    }

    span.end();
  }

  onBackgroundFailure(stepName: string, result: Result): void {
    const span = this.tracer.startSpan(`step:background:${stepName}`);
    span.setAttribute('casehub.step.outcome', 'failure');
    if (result.kind === 'failure') {
      span.setStatus({ code: SpanStatusCode.ERROR, message: result.message });
    }
    span.end();
  }
}
```

- [ ] **Step 5: Run tests to verify they pass**

Run: `npx vitest run packages/yaml-core/src/step/otel-step-execution-listener.test.ts`
Expected: 15 tests PASS

- [ ] **Step 6: Add re-export to index.ts**

Add after the `CompositeStepExecutionListener` export in `packages/yaml-core/src/step/index.ts`:

```typescript
export { OTelStepExecutionListener } from './otel-step-execution-listener.js';
```

- [ ] **Step 7: Run full yaml-core test suite for regression**

Run: `npx vitest run packages/yaml-core/`
Expected: all tests PASS (minus pre-existing `category-execution.test.ts` failure)

- [ ] **Step 8: Commit**

```bash
git add packages/yaml-core/package.json packages/yaml-core/src/step/otel-step-execution-listener.ts packages/yaml-core/src/step/otel-step-execution-listener.test.ts packages/yaml-core/src/step/index.ts yarn.lock
git commit -m "feat(#776): add OTelStepExecutionListener with @opentelemetry/api"
```

---

## Batch 2: TCK fixtures and test runner wiring

### Task 2: L1 TCK fixtures for OTel listener

**Files:**
- Create: `packages/yaml-core/src/test/tck/level-1-foundational/otel-listener.test.yaml`
- Modify: `packages/yaml-core/src/test/tck/tck-execution.test.ts` (OTel wiring)

**Interfaces:**
- Consumes: `OTelStepExecutionListener` from Task 1, `StepExecutionListener` from #775, mock tracer pattern from Task 1 test file

- [ ] **Step 1: Create L1 TCK fixture**

Create `packages/yaml-core/src/test/tck/level-1-foundational/otel-listener.test.yaml`:

```yaml
name: "L1 — OTel step execution listener"
tests:
  - name: "single step creates span with correct name and outcome"
    otel: true
    steps:
      - log: "hello"
    expectSpans:
      - name: "step:log"
        attributes:
          casehub.step.type: plugin
          casehub.step.action: log
          casehub.step.outcome: success

  - name: "span attributes include step name when present"
    otel: true
    steps:
      - name: greet
        log: "hello"
    expectSpans:
      - name: "step:log"
        attributes:
          casehub.step.name: greet
          casehub.step.outcome: success

  - name: "failure sets error status on span"
    otel: true
    steps:
      - assert:
          that: "false"
          equals: "true"
    expectSpans:
      - name: "step:assert"
        attributes:
          casehub.step.outcome: failure
        status: ERROR

  - name: "multiple steps create multiple spans in order"
    otel: true
    steps:
      - log: "first"
      - log: "second"
    expectSpans:
      - name: "step:log"
        attributes:
          casehub.step.outcome: success
      - name: "step:log"
        attributes:
          casehub.step.outcome: success
```

- [ ] **Step 2: Wire OTel listener into TCK test runner**

In `packages/yaml-core/src/test/tck/tck-execution.test.ts`, add imports:

```typescript
import { OTelStepExecutionListener } from '../../step/otel-step-execution-listener.js';
import { SpanStatusCode } from '@opentelemetry/api';
import type { Tracer, Span, SpanOptions } from '@opentelemetry/api';
```

Add mock tracer and resolveOtelListener function (before the `describe('TCK execution')` block, after the existing `resolveListeners` function):

```typescript
interface TckMockSpan {
  name: string;
  attributes: Map<string, string>;
  status: { code: number; message?: string } | null;
  ended: boolean;
  end(): void;
  setAttribute(key: string, value: string): TckMockSpan;
  setStatus(s: { code: number; message?: string }): TckMockSpan;
}

function createTckMockTracer(): { tracer: Tracer; spans: TckMockSpan[] } {
  const spans: TckMockSpan[] = [];
  const tracer = {
    startSpan(name: string, _options?: SpanOptions): Span {
      const span: TckMockSpan = {
        name,
        attributes: new Map(),
        status: null,
        ended: false,
        end() { this.ended = true; },
        setAttribute(key: string, value: string) { this.attributes.set(key, value); return this; },
        setStatus(s: { code: number; message?: string }) { this.status = s; return this; },
      };
      spans.push(span);
      return span as unknown as Span;
    },
    startActiveSpan: undefined as unknown,
  } as unknown as Tracer;
  return { tracer, spans };
}

function resolveOtelListener(config?: { otel?: boolean }):
  { listener: OTelStepExecutionListener | undefined; spans: TckMockSpan[] } {
  if (!config?.otel) return { listener: undefined, spans: [] };
  const { tracer, spans } = createTckMockTracer();
  return { listener: new OTelStepExecutionListener(tracer), spans };
}
```

Update the fixture runner loop to handle `otel` and `expectSpans`. In the existing test loop, after the `resolveListeners` call, add OTel resolution. The listener precedence: if `otel` is set, use the OTel listener; if `listener` is set, use the composite listener; otherwise no listener. Update the `runTckTest` call to pass whichever listener is active:

```typescript
for (const test of doc.tests ?? []) {
  it(test.name, async () => {
    const { listener: compositeListener, calls: listenerCalls } = resolveListeners(test.listener);
    const { listener: otelListener, spans: otelSpans } = resolveOtelListener(test);
    const activeListener = otelListener ?? compositeListener;
    const handlers = resolveHandlers(test.recovery);
    if (handlers.length > 0) {
      const provider = resolveProvider(test.recovery);
      const { result } = await runTckTestWithRecovery(test.steps, doc.vars ?? {}, handlers, DEFAULT_MAX_RECOVERY_DEPTH, provider);
      if (test.expectFailure) {
        expect(result.kind).toBe('failure');
      } else {
        expect(result.kind).toBe('success');
      }
    } else {
      const waitProv = resolveWaitProvider(test);
      const result = await runTckTest(test.steps, test.vars ?? doc.vars ?? {}, waitProv, activeListener);
      if (test.expectFailure) {
        expect(result.kind).toBe('failure');
      } else if (!test.expectSpans || test.expectSpans.every((s: Record<string, unknown>) => (s.attributes as Record<string, string>)?.['casehub.step.outcome'] !== 'failure')) {
        expect(result.kind).toBe('success');
      }
    }

    if (test.expectListenerCalls) {
      expect(listenerCalls).toEqual(test.expectListenerCalls);
    }

    if (test.expectSpans) {
      const expected = test.expectSpans as Array<{
        name: string;
        attributes?: Record<string, string>;
        status?: string;
      }>;
      expect(otelSpans.filter(s => s.ended)).toHaveLength(expected.length);
      for (let i = 0; i < expected.length; i++) {
        const exp = expected[i]!;
        const actual = otelSpans.filter(s => s.ended)[i]!;
        expect(actual.name).toBe(exp.name);
        if (exp.attributes) {
          for (const [key, value] of Object.entries(exp.attributes)) {
            expect(actual.attributes.get(key)).toBe(value);
          }
        }
        if (exp.status === 'ERROR') {
          expect(actual.status?.code).toBe(SpanStatusCode.ERROR);
        }
      }
    }
  });
}
```

- [ ] **Step 3: Run TCK tests**

Run: `npx vitest run packages/yaml-core/src/test/tck/tck-execution.test.ts`
Expected: all tests PASS, including the 4 new OTel fixture tests

- [ ] **Step 4: Run full yaml-core test suite**

Run: `npx vitest run packages/yaml-core/`
Expected: all tests PASS (minus pre-existing `category-execution.test.ts`)

- [ ] **Step 5: Commit**

```bash
git add packages/yaml-core/src/test/tck/level-1-foundational/otel-listener.test.yaml packages/yaml-core/src/test/tck/tck-execution.test.ts
git commit -m "feat(#776): add L1 TCK fixtures for OTelStepExecutionListener"
```

---

## References

- [2026-12-07-otel-step-listener-design.md] — design spec this plan implements
- [packages/yaml-core/src/step/step-execution-listener.ts] — StepExecutionListener interface (#775)
- [packages/yaml-core/src/step/structural-evaluator.ts:30-51] — evaluate method with listener hooks
- [packages/yaml-core/src/step/walker.ts:22-55] — Result type, ResolvedStep, PluginStep
- [packages/yaml-core/src/test/tck/tck-execution.test.ts] — TCK test runner
- [packages/yaml-core/src/step/index.ts] — package re-exports
- Java `OTelStepExecutionListener.java` — attribute names, lifecycle, span naming
- Coherence review findings — R1-01 through R1-12
- [GitHub #776] — focal issue
- [GitHub #775] — prerequisite (StepExecutionListener)
