import { describe, it, expect, beforeEach } from 'vitest';
import type { GoalNode } from './types.js';
import './goal-breadcrumb-item.js';

function createElement(goal: GoalNode, selected = false): HTMLElement {
  const el = document.createElement('goal-breadcrumb-item') as any;
  el.goal = goal;
  el.selected = selected;
  document.body.appendChild(el);
  return el;
}

function shadow(el: HTMLElement): ShadowRoot {
  return el.shadowRoot!;
}

describe('GoalBreadcrumbItem', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
  });

  it('renders the goal label', async () => {
    const el = createElement({ id: 'g1', label: 'Install DB', status: 'satisfied' });
    await (el as any).updateComplete;
    const label = shadow(el).querySelector('.label');
    expect(label?.textContent?.trim()).toBe('Install DB');
  });

  it('renders checkmark indicator for satisfied status', async () => {
    const el = createElement({ id: 'g1', label: 'Install DB', status: 'satisfied' });
    await (el as any).updateComplete;
    const indicator = shadow(el).querySelector('.indicator');
    expect(indicator?.textContent?.trim()).toBe('✓');
  });

  it('renders filled indicator for active status', async () => {
    const el = createElement({ id: 'g1', label: 'Configure', status: 'active' });
    await (el as any).updateComplete;
    const indicator = shadow(el).querySelector('.indicator');
    expect(indicator?.classList.contains('active')).toBe(true);
  });

  it('renders empty indicator for pending status', async () => {
    const el = createElement({ id: 'g1', label: 'Ready', status: 'pending' });
    await (el as any).updateComplete;
    const indicator = shadow(el).querySelector('.indicator');
    expect(indicator?.classList.contains('pending')).toBe(true);
  });

  it('renders blocked indicator for blocked status', async () => {
    const el = createElement({ id: 'g1', label: 'Blocked', status: 'blocked' });
    await (el as any).updateComplete;
    const indicator = shadow(el).querySelector('.indicator');
    expect(indicator?.classList.contains('blocked')).toBe(true);
  });

  it('sets aria-disabled on pending items', async () => {
    const el = createElement({ id: 'g1', label: 'Pending', status: 'pending' });
    await (el as any).updateComplete;
    const item = shadow(el).querySelector('.item');
    expect(item?.getAttribute('aria-disabled')).toBe('true');
  });

  it('sets aria-current=step on active items', async () => {
    const el = createElement({ id: 'g1', label: 'Active', status: 'active' });
    await (el as any).updateComplete;
    const item = shadow(el).querySelector('.item');
    expect(item?.getAttribute('aria-current')).toBe('step');
  });

  it('applies selected class when selected is true', async () => {
    const el = createElement({ id: 'g1', label: 'Done', status: 'satisfied' }, true);
    await (el as any).updateComplete;
    const item = shadow(el).querySelector('.item');
    expect(item?.classList.contains('selected')).toBe(true);
  });

  it('renders description when present', async () => {
    const el = createElement({
      id: 'g1', label: 'Install', status: 'satisfied',
      description: 'Install the database',
    });
    await (el as any).updateComplete;
    const desc = shadow(el).querySelector('.description');
    expect(desc?.textContent?.trim()).toBe('Install the database');
  });
});
