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
