import { describe, it, expect, beforeEach, vi } from 'vitest';
import type { WizardStep } from './types.js';
import './pages-step-wizard.js';

const STEPS: WizardStep[] = [
  { id: 'api-key', label: 'API key', status: 'done' },
  { id: 'verify', label: 'Verify', status: 'current' },
  { id: 'confirm', label: 'Confirm', status: 'upcoming' },
];

function createElement(steps: WizardStep[], activeStepId?: string): HTMLElement {
  const el = document.createElement('pages-step-wizard') as any;
  el.steps = steps;
  if (activeStepId) el.activeStepId = activeStepId;
  document.body.appendChild(el);
  return el;
}

function shadow(el: HTMLElement): ShadowRoot {
  return el.shadowRoot!;
}

function stepList(el: HTMLElement): HTMLElement {
  return shadow(el).querySelector('pages-status-step-list')! as HTMLElement;
}

function listItems(el: HTMLElement): NodeListOf<HTMLElement> {
  return stepList(el).shadowRoot!.querySelectorAll('[role="listitem"]');
}

describe('PagesStepWizard', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
  });

  it('renders a listitem for each step', async () => {
    const el = createElement(STEPS);
    await (el as any).updateComplete;
    const list = stepList(el) as any;
    await list.updateComplete;
    expect(listItems(el).length).toBe(3);
  });

  it('defaults activeStepId to the current step', async () => {
    const el = createElement(STEPS) as any;
    await el.updateComplete;
    expect(el.activeStepId).toBe('verify');
  });

  it('marks done steps as clickable', async () => {
    const el = createElement(STEPS);
    await (el as any).updateComplete;
    const list = stepList(el) as any;
    await list.updateComplete;
    const items = listItems(el);
    expect(items[0]!.getAttribute('aria-disabled')).toBeNull();
  });

  it('marks upcoming steps as disabled', async () => {
    const el = createElement(STEPS);
    await (el as any).updateComplete;
    const list = stepList(el) as any;
    await list.updateComplete;
    const items = listItems(el);
    expect(items[2]!.getAttribute('aria-disabled')).toBe('true');
  });

  it('marks current step with aria-current=step', async () => {
    const el = createElement(STEPS);
    await (el as any).updateComplete;
    const list = stepList(el) as any;
    await list.updateComplete;
    const items = listItems(el);
    expect(items[1]!.getAttribute('aria-current')).toBe('step');
  });

  it('renders a content slot', async () => {
    const el = createElement(STEPS);
    await (el as any).updateComplete;
    const slot = shadow(el).querySelector('slot[name="step-content"]');
    expect(slot).not.toBeNull();
  });

  it('emits step:completed when step completion is signaled', async () => {
    const el = createElement(STEPS) as any;
    await el.updateComplete;

    const handler = vi.fn();
    el.addEventListener('pages-event', (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (detail.topic === 'step:completed') handler(detail.payload);
    });

    el.completeStep('verify');
    expect(handler).toHaveBeenCalledWith({ id: 'verify' });
  });

  it('emits step:selected when a done step is clicked', async () => {
    const el = createElement(STEPS);
    await (el as any).updateComplete;
    const list = stepList(el) as any;
    await list.updateComplete;

    const handler = vi.fn();
    el.addEventListener('pages-event', (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (detail.topic === 'step:selected') handler(detail.payload);
    });

    listItems(el)[0]!.click();
    expect(handler).toHaveBeenCalledWith({ id: 'api-key' });
  });

  it('does not emit step:selected when an upcoming step is clicked', async () => {
    const el = createElement(STEPS);
    await (el as any).updateComplete;
    const list = stepList(el) as any;
    await list.updateComplete;

    const handler = vi.fn();
    el.addEventListener('pages-event', handler);

    listItems(el)[2]!.click();
    expect(handler).not.toHaveBeenCalled();
  });

  it('renders no step bar for a single-step goal', async () => {
    const single: WizardStep[] = [
      { id: 'only', label: 'Only step', status: 'current' },
    ];
    const el = createElement(single);
    await (el as any).updateComplete;
    const list = shadow(el).querySelector('pages-status-step-list');
    expect(list).toBeNull();
    const slot = shadow(el).querySelector('slot[name="step-content"]');
    expect(slot).not.toBeNull();
  });

  it('uses horizontal direction for the step list', async () => {
    const el = createElement(STEPS);
    await (el as any).updateComplete;
    const list = stepList(el);
    expect(list.getAttribute('direction')).toBe('horizontal');
  });

  it('respects explicit activeStepId prop', async () => {
    const el = createElement(STEPS, 'api-key') as any;
    await el.updateComplete;
    expect(el.activeStepId).toBe('api-key');
  });

  it('falls back to current step when activeStepId no longer exists in steps', async () => {
    const el = createElement(STEPS, 'api-key') as any;
    await el.updateComplete;
    expect(el.activeStepId).toBe('api-key');

    el.steps = [
      { id: 's1', label: 'New step', status: 'current' },
      { id: 's2', label: 'Next', status: 'upcoming' },
    ];
    await el.updateComplete;
    expect(el.activeStepId).toBe('s1');
  });

  it('renders empty steps without error', async () => {
    const el = createElement([]);
    await (el as any).updateComplete;
    const list = shadow(el).querySelector('pages-status-step-list');
    expect(list).toBeNull();
    const slot = shadow(el).querySelector('slot[name="step-content"]');
    expect(slot).not.toBeNull();
  });

  it('passes additionalStyles to the step list for horizontal layout', async () => {
    const el = createElement(STEPS) as any;
    await el.updateComplete;
    const list = stepList(el) as any;
    expect(list.additionalStyles).toBeDefined();
    expect(list.additionalStyles.length).toBeGreaterThan(0);
  });

  it('renders a separator between step bar and content', async () => {
    const el = createElement(STEPS);
    await (el as any).updateComplete;
    const separator = shadow(el).querySelector('.sw-separator');
    expect(separator).not.toBeNull();
  });

  it('renders step labels with muted style for upcoming steps', async () => {
    const el = createElement(STEPS) as any;
    await el.updateComplete;
    const list = stepList(el) as any;
    await list.updateComplete;
    const items = listItems(el);
    const upcomingLabel = items[2]!.querySelector('.ssi-label');
    expect(upcomingLabel!.classList.contains('sw-label--muted')).toBe(true);
  });

  it('sets role=region and aria-label on host', async () => {
    const el = createElement(STEPS);
    await (el as any).updateComplete;
    expect(el.getAttribute('role')).toBe('region');
    expect(el.getAttribute('aria-label')).toBe('Step wizard');
  });

  it('emits step:selected when the current step is clicked', async () => {
    const el = createElement(STEPS);
    await (el as any).updateComplete;
    const list = stepList(el) as any;
    await list.updateComplete;

    const handler = vi.fn();
    el.addEventListener('pages-event', (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (detail.topic === 'step:selected') handler(detail.payload);
    });

    listItems(el)[1]!.click();
    expect(handler).toHaveBeenCalledWith({ id: 'verify' });
  });
});
