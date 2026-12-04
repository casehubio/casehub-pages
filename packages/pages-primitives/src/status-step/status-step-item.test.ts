import { describe, it, expect } from 'vitest';
import { html } from 'lit';
import { renderStatusStepItem } from './status-step-item.js';
import type { StatusStepNode } from './types.js';

describe('renderStatusStepItem', () => {
  const node: StatusStepNode = {
    id: 'n1',
    label: 'Install DB',
    variant: 'success',
  };

  it('returns a TemplateResult', () => {
    const tpl = renderStatusStepItem(node);
    expect(tpl).toBeDefined();
  });

  it('renders with optional content', () => {
    const content = html`<span class="extra">Extra info</span>`;
    const tpl = renderStatusStepItem(node, content);
    expect(tpl).toBeDefined();
  });

  it('accepts all variant values', () => {
    const variants = ['success', 'warning', 'danger', 'neutral', 'info', 'accent'] as const;
    for (const variant of variants) {
      const n: StatusStepNode = { id: 'x', label: 'X', variant };
      const tpl = renderStatusStepItem(n);
      expect(tpl).toBeDefined();
    }
  });
});
