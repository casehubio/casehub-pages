import type { StatusStepVariant, StatusStepNode } from '@casehubio/pages-primitives/status-step';

export type GoalStatus = 'satisfied' | 'active' | 'pending' | 'blocked';

export interface GoalNode {
  id: string;
  label: string;
  status: GoalStatus;
  description?: string;
}

export function goalStatusToVariant(status: GoalStatus): StatusStepVariant {
  switch (status) {
    case 'satisfied': return 'success';
    case 'active': return 'accent';
    case 'pending': return 'neutral';
    case 'blocked': return 'danger';
  }
}

export function goalToStepNode(goal: GoalNode): StatusStepNode {
  const node: StatusStepNode = {
    id: goal.id,
    label: goal.label,
    variant: goalStatusToVariant(goal.status),
    disabled: goal.status !== 'satisfied' && goal.status !== 'active',
  };
  if (goal.status === 'active') node.ariaCurrent = 'step';
  return node;
}
