import { describe, it, expect, beforeEach } from 'vitest';
import { OTelStepExecutionListener } from './otel-step-execution-listener.js';
import type { ResolvedStep, PluginStep } from './walker.js';
import { stepSuccess, stepFailure } from './walker.js';
import type { Tracer, Span, SpanOptions } from '@opentelemetry/api';
import { SpanStatusCode } from '@opentelemetry/api';

interface MockSpan {
  name: string;
  attributes: Map<string, string>;
  status: { code: number; message?: string } | null;
  ended: boolean;
  end(): void;
  setAttribute(key: string, value: string): MockSpan;
  setStatus(s: { code: number; message?: string }): MockSpan;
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
    listener.beforeStep(step);
    listener.afterStep(step, stepSuccess({}), {});
    expect(mock.spans[0]!.attributes.get('casehub.step.name')).toBe('my-step');
  });

  it('omits casehub.step.name when step name is null', () => {
    const step = makePluginStep(null, 'log');
    listener.beforeStep(step);
    listener.afterStep(step, stepSuccess({}), {});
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
