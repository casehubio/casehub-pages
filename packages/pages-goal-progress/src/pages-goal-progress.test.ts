import { describe, it, expect, beforeEach, vi } from 'vitest';
import type { GoalNode } from './types.js';
import './pages-goal-progress.js';

const GOALS: GoalNode[] = [
  { id: 'g1', label: 'Install DB', status: 'satisfied' },
  { id: 'g2', label: 'Migrate schema', status: 'satisfied' },
  { id: 'g3', label: 'Configure connection', status: 'active' },
  { id: 'g4', label: 'Application ready', status: 'pending' },
];

function createElement(goals: GoalNode[], selectedGoalId?: string): HTMLElement {
  const el = document.createElement('pages-goal-progress') as any;
  el.goals = goals;
  if (selectedGoalId) el.selectedGoalId = selectedGoalId;
  document.body.appendChild(el);
  return el;
}

function shadow(el: HTMLElement): ShadowRoot {
  return el.shadowRoot!;
}

describe('PagesGoalProgress', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
  });

  it('renders a breadcrumb item for each goal', async () => {
    const el = createElement(GOALS);
    await (el as any).updateComplete;
    const items = shadow(el).querySelectorAll('goal-breadcrumb-item');
    expect(items.length).toBe(4);
  });

  it('defaults selectedGoalId to the first active goal', async () => {
    const el = createElement(GOALS) as any;
    await el.updateComplete;
    expect(el.selectedGoalId).toBe('g3');
  });

  it('marks the selected breadcrumb item', async () => {
    const el = createElement(GOALS, 'g1');
    await (el as any).updateComplete;
    const items = shadow(el).querySelectorAll('goal-breadcrumb-item');
    expect((items[0] as any).selected).toBe(true);
    expect((items[1] as any).selected).toBe(false);
  });

  it('emits goal:selected when a clickable breadcrumb is clicked', async () => {
    const el = createElement(GOALS);
    await (el as any).updateComplete;

    const handler = vi.fn();
    el.addEventListener('pages-event', (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (detail.topic === 'goal:selected') handler(detail.payload);
    });

    const items = shadow(el).querySelectorAll<HTMLElement>('goal-breadcrumb-item');
    items[0]!.click();

    expect(handler).toHaveBeenCalledWith({ id: 'g1' });
  });

  it('does not emit goal:selected when a pending breadcrumb is clicked', async () => {
    const el = createElement(GOALS);
    await (el as any).updateComplete;

    const handler = vi.fn();
    el.addEventListener('pages-event', handler);

    const items = shadow(el).querySelectorAll<HTMLElement>('goal-breadcrumb-item');
    items[3]!.click();

    expect(handler).not.toHaveBeenCalled();
  });

  it('renders a default slot for content area', async () => {
    const el = createElement(GOALS);
    await (el as any).updateComplete;
    const slot = shadow(el).querySelector('slot');
    expect(slot).not.toBeNull();
  });

  it('sets role=region and aria-label on host', async () => {
    const el = createElement(GOALS);
    await (el as any).updateComplete;
    expect(el.getAttribute('role')).toBe('region');
    expect(el.getAttribute('aria-label')).toBe('Goal progress');
  });

  it('renders navigation landmark in sidebar', async () => {
    const el = createElement(GOALS);
    await (el as any).updateComplete;
    const nav = shadow(el).querySelector('nav');
    expect(nav).not.toBeNull();
  });

  it('does not emit goal:selected when a blocked breadcrumb is clicked', async () => {
    const goals: GoalNode[] = [
      { id: 'g1', label: 'Done', status: 'satisfied' },
      { id: 'g2', label: 'Blocked', status: 'blocked' },
    ];
    const el = createElement(goals, 'g1');
    await (el as any).updateComplete;

    const handler = vi.fn();
    el.addEventListener('pages-event', handler);

    const items = shadow(el).querySelectorAll<HTMLElement>('goal-breadcrumb-item');
    items[1]!.click();

    expect(handler).not.toHaveBeenCalled();
  });

  it('falls back to active goal when selectedGoalId no longer exists in goals', async () => {
    const el = createElement(GOALS, 'g1') as any;
    await el.updateComplete;
    expect(el.selectedGoalId).toBe('g1');

    el.goals = [
      { id: 'g5', label: 'New goal', status: 'active' },
      { id: 'g6', label: 'Pending', status: 'pending' },
    ];
    await el.updateComplete;

    expect(el.selectedGoalId).toBe('g5');
  });
});
