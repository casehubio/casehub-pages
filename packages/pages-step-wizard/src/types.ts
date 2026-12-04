import type { StatusStepVariant, StatusStepNode } from '@casehubio/pages-primitives/status-step';

export type WizardStepStatus = 'done' | 'current' | 'upcoming';

export interface WizardStep {
  id: string;
  label: string;
  status: WizardStepStatus;
}

export function wizardStatusToVariant(status: WizardStepStatus): StatusStepVariant {
  switch (status) {
    case 'done': return 'success';
    case 'current': return 'accent';
    case 'upcoming': return 'neutral';
  }
}

export function wizardStepToNode(step: WizardStep): StatusStepNode {
  const node: StatusStepNode = {
    id: step.id,
    label: step.label,
    variant: wizardStatusToVariant(step.status),
    disabled: step.status === 'upcoming',
  };
  if (step.status === 'current') node.ariaCurrent = 'step';
  return node;
}
