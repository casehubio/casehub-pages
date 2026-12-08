import type { ResolvedStep } from './walker.js';

export interface AnnotationContext {
  documentType: string;
  metadata: Record<string, unknown>;
}

export const UNKNOWN_ANNOTATION_CONTEXT: AnnotationContext = Object.freeze({
  documentType: 'unknown',
  metadata: Object.freeze({} as Record<string, unknown>),
});

export type DomainAnnotationHandler = (step: ResolvedStep, context: AnnotationContext) => void;
