export type WizardStepStatus = 'done' | 'current' | 'upcoming';

export interface WizardStep {
  id: string;
  label: string;
  status: WizardStepStatus;
}
