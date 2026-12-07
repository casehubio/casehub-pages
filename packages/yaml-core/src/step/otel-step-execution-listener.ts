import type { Tracer, Span } from '@opentelemetry/api';
import { SpanStatusCode } from '@opentelemetry/api';
import type { ResolvedStep, Result } from './walker.js';
import type { StepExecutionListener } from './step-execution-listener.js';

export class OTelStepExecutionListener implements StepExecutionListener {
  private readonly tracer: Tracer;
  private readonly activeSpans = new Map<ResolvedStep, Span>();

  constructor(tracer: Tracer) {
    this.tracer = tracer;
  }

  beforeStep(step: ResolvedStep): void {
    const action = step.kind === 'plugin'
      ? (step as { entry: { qualifiedName: string } }).entry.qualifiedName
      : step.kind;
    const span = this.tracer.startSpan(`step:${action}`);
    this.activeSpans.set(step, span);
  }

  afterStep(step: ResolvedStep, result: Result, _detail: Record<string, unknown>): void {
    const span = this.activeSpans.get(step);
    if (!span) return;
    this.activeSpans.delete(step);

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
