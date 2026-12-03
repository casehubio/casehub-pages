export type GoalStatus = 'satisfied' | 'active' | 'pending' | 'blocked';

export interface GoalNode {
  id: string;
  label: string;
  status: GoalStatus;
  description?: string;
}
