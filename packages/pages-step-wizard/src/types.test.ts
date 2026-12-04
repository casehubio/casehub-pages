import { describe, it, expect } from 'vitest';
import { wizardStatusToVariant, wizardStepToNode } from './types.js';
import type { WizardStep } from './types.js';

describe('wizardStatusToVariant', () => {
  it('maps done to success', () => {
    expect(wizardStatusToVariant('done')).toBe('success');
  });

  it('maps current to accent', () => {
    expect(wizardStatusToVariant('current')).toBe('accent');
  });

  it('maps upcoming to neutral', () => {
    expect(wizardStatusToVariant('upcoming')).toBe('neutral');
  });
});

describe('wizardStepToNode', () => {
  it('maps id and label through', () => {
    const step: WizardStep = { id: 's1', label: 'Step 1', status: 'done' };
    const node = wizardStepToNode(step);
    expect(node.id).toBe('s1');
    expect(node.label).toBe('Step 1');
  });

  it('sets disabled for upcoming steps', () => {
    const node = wizardStepToNode({ id: 'x', label: 'X', status: 'upcoming' });
    expect(node.disabled).toBe(true);
  });

  it('does not disable done steps', () => {
    const node = wizardStepToNode({ id: 'x', label: 'X', status: 'done' });
    expect(node.disabled).toBeFalsy();
  });

  it('does not disable current steps', () => {
    const node = wizardStepToNode({ id: 'x', label: 'X', status: 'current' });
    expect(node.disabled).toBeFalsy();
  });

  it('sets ariaCurrent=step for current status', () => {
    const node = wizardStepToNode({ id: 'x', label: 'X', status: 'current' });
    expect(node.ariaCurrent).toBe('step');
  });

  it('does not set ariaCurrent for done status', () => {
    const node = wizardStepToNode({ id: 'x', label: 'X', status: 'done' });
    expect(node.ariaCurrent).toBeUndefined();
  });
});
