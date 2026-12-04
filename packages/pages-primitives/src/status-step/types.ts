import type { TemplateResult } from 'lit';

export type SelectionMode = 'single' | 'range' | 'none';

export type StatusStepVariant = 'success' | 'warning' | 'danger' | 'neutral' | 'info' | 'accent';

export type StatusStepDirection = 'vertical' | 'horizontal';

export interface StatusStepNode {
  id: string;
  label: string;
  variant: StatusStepVariant;
  disabled?: boolean;
  ariaCurrent?: 'step' | 'location' | 'date' | 'time' | 'page' | true;
}

export interface StatusStepListRenderItem {
  (node: StatusStepNode, index: number, selected: boolean): TemplateResult;
}

export interface StatusStepListRenderConnector {
  (fromNode: StatusStepNode, toNode: StatusStepNode, direction: StatusStepDirection): TemplateResult;
}

export interface StatusStepRangePayload {
  startId: string;
  endId: string;
  startIndex: number;
  endIndex: number;
}
