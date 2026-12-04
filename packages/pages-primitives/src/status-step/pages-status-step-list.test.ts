import { describe, it, expect, afterEach, vi } from 'vitest';
import { html } from 'lit';
import type { StatusStepNode } from './types.js';
import './pages-status-step-list.js';

const ITEMS: StatusStepNode[] = [
  { id: 'a', label: 'First', variant: 'success' },
  { id: 'b', label: 'Second', variant: 'accent' },
  { id: 'c', label: 'Third', variant: 'neutral' },
];

function createElement(
  items: StatusStepNode[],
  opts: { direction?: string; selectedId?: string } = {}
): HTMLElement {
  const el = document.createElement('pages-status-step-list') as any;
  el.items = items;
  if (opts.direction) el.direction = opts.direction;
  if (opts.selectedId) el.selectedId = opts.selectedId;
  document.body.appendChild(el);
  return el;
}

function shadow(el: HTMLElement): ShadowRoot {
  return el.shadowRoot!;
}

describe('PagesStatusStepList', () => {
  afterEach(() => { document.body.innerHTML = ''; });

  it('renders a listitem for each item', async () => {
    const el = createElement(ITEMS);
    await (el as any).updateComplete;
    const items = shadow(el).querySelectorAll('[role="listitem"]');
    expect(items.length).toBe(3);
  });

  it('uses role="list" on the container', async () => {
    const el = createElement(ITEMS);
    await (el as any).updateComplete;
    const list = shadow(el).querySelector('[role="list"]');
    expect(list).not.toBeNull();
  });

  it('sets aria-orientation from direction', async () => {
    const el = createElement(ITEMS, { direction: 'horizontal' });
    await (el as any).updateComplete;
    const list = shadow(el).querySelector('[role="list"]');
    expect(list!.getAttribute('aria-orientation')).toBe('horizontal');
  });

  it('renders connectors between items but not before first or after last', async () => {
    const el = createElement(ITEMS);
    await (el as any).updateComplete;
    const connectors = shadow(el).querySelectorAll('.ssl-connector');
    expect(connectors.length).toBe(2);
  });

  it('emits status-step:select on item click', async () => {
    const el = createElement(ITEMS);
    await (el as any).updateComplete;
    const handler = vi.fn();
    el.addEventListener('pages-event', (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (detail.topic === 'status-step:select') handler(detail.payload);
    });
    const item = shadow(el).querySelector('[role="listitem"]') as HTMLElement;
    item.click();
    expect(handler).toHaveBeenCalledWith({ id: 'a', node: ITEMS[0] });
  });

  it('does not emit status-step:select for disabled items', async () => {
    const items: StatusStepNode[] = [
      { id: 'a', label: 'First', variant: 'neutral', disabled: true },
    ];
    const el = createElement(items);
    await (el as any).updateComplete;
    const handler = vi.fn();
    el.addEventListener('pages-event', handler);
    const item = shadow(el).querySelector('[role="listitem"]') as HTMLElement;
    item.click();
    expect(handler).not.toHaveBeenCalled();
  });

  it('sets aria-disabled on disabled items', async () => {
    const items: StatusStepNode[] = [
      { id: 'a', label: 'First', variant: 'neutral', disabled: true },
    ];
    const el = createElement(items);
    await (el as any).updateComplete;
    const item = shadow(el).querySelector('[role="listitem"]');
    expect(item!.getAttribute('aria-disabled')).toBe('true');
  });

  it('sets aria-current on selected item', async () => {
    const el = createElement(ITEMS, { selectedId: 'b' });
    await (el as any).updateComplete;
    const items = shadow(el).querySelectorAll('[role="listitem"]');
    expect(items[0]!.hasAttribute('aria-current')).toBe(false);
    expect(items[1]!.getAttribute('aria-current')).toBe('true');
  });

  it('uses node.ariaCurrent value when provided', async () => {
    const items: StatusStepNode[] = [
      { id: 'a', label: 'First', variant: 'accent', ariaCurrent: 'step' },
    ];
    const el = createElement(items, { selectedId: 'a' });
    await (el as any).updateComplete;
    const item = shadow(el).querySelector('[role="listitem"]');
    expect(item!.getAttribute('aria-current')).toBe('step');
  });

  it('renders nothing when items is empty', async () => {
    const el = createElement([]);
    await (el as any).updateComplete;
    const list = shadow(el).querySelector('[role="list"]');
    expect(list!.children.length).toBe(0);
  });

  it('uses renderItem callback when provided', async () => {
    const el = createElement(ITEMS) as any;
    el.renderItem = (node: StatusStepNode) => html`<span class="custom">${node.label}</span>`;
    document.body.appendChild(el);
    await el.updateComplete;
    const custom = shadow(el).querySelector('.custom');
    expect(custom).not.toBeNull();
    expect(custom!.textContent).toBe('First');
  });

  it('emits status-step:select on Enter key', async () => {
    const el = createElement(ITEMS);
    await (el as any).updateComplete;
    const handler = vi.fn();
    el.addEventListener('pages-event', (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (detail.topic === 'status-step:select') handler(detail.payload);
    });
    const item = shadow(el).querySelector('[role="listitem"]') as HTMLElement;
    item.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, composed: true }));
    expect(handler).toHaveBeenCalledWith({ id: 'a', node: ITEMS[0] });
  });

  it('applies vertical direction class by default', async () => {
    const el = createElement(ITEMS);
    await (el as any).updateComplete;
    const list = shadow(el).querySelector('.ssl-list--vertical');
    expect(list).not.toBeNull();
  });

  it('applies horizontal direction class', async () => {
    const el = createElement(ITEMS, { direction: 'horizontal' });
    await (el as any).updateComplete;
    const list = shadow(el).querySelector('.ssl-list--horizontal');
    expect(list).not.toBeNull();
  });

  it('renders default item content when no renderItem', async () => {
    const el = createElement(ITEMS);
    await (el as any).updateComplete;
    const dot = shadow(el).querySelector('.ssi-dot--success');
    expect(dot).not.toBeNull();
    const label = shadow(el).querySelector('.ssi-label');
    expect(label!.textContent).toBe('First');
  });

  it('defaults selectionMode to single', async () => {
    const el = createElement(ITEMS) as any;
    await el.updateComplete;
    expect(el.selectionMode).toBe('single');
  });

  it('still emits status-step:select in single mode', async () => {
    const el = createElement(ITEMS) as any;
    el.selectionMode = 'single';
    await el.updateComplete;
    const handler = vi.fn();
    el.addEventListener('pages-event', (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (detail.topic === 'status-step:select') handler(detail.payload);
    });
    const item = shadow(el).querySelector('[role="listitem"]') as HTMLElement;
    item.click();
    expect(handler).toHaveBeenCalledWith({ id: 'a', node: ITEMS[0] });
  });

  describe('selectionMode=none', () => {
    it('does not emit status-step:select on click', async () => {
      const el = createElement(ITEMS) as any;
      el.selectionMode = 'none';
      await el.updateComplete;
      const handler = vi.fn();
      el.addEventListener('pages-event', handler);
      const item = shadow(el).querySelector('[role="listitem"]') as HTMLElement;
      item.click();
      expect(handler).not.toHaveBeenCalled();
    });

    it('does not set tabindex on items', async () => {
      const el = createElement(ITEMS) as any;
      el.selectionMode = 'none';
      await el.updateComplete;
      const items = shadow(el).querySelectorAll('[role="listitem"]');
      for (const item of items) {
        expect(item.hasAttribute('tabindex')).toBe(false);
      }
    });

    it('does not emit on Enter key', async () => {
      const el = createElement(ITEMS) as any;
      el.selectionMode = 'none';
      await el.updateComplete;
      const handler = vi.fn();
      el.addEventListener('pages-event', handler);
      const item = shadow(el).querySelector('[role="listitem"]') as HTMLElement;
      item.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, composed: true }));
      expect(handler).not.toHaveBeenCalled();
    });

    it('applies ssl-list--static class', async () => {
      const el = createElement(ITEMS) as any;
      el.selectionMode = 'none';
      await el.updateComplete;
      const list = shadow(el).querySelector('.ssl-list');
      expect(list!.classList.contains('ssl-list--static')).toBe(true);
    });
  });
});
