import { describe, it, expect } from 'vitest';
import './diagram-source-shell.js';

describe('DiagramSourceShell', () => {
  it('is defined as a custom element', () => {
    expect(customElements.get('pages-diagram-source-shell')).toBeDefined();
  });

  it('has ARIA role and label on host', async () => {
    const el = document.createElement('pages-diagram-source-shell') as any;
    document.body.appendChild(el);
    await el.updateComplete;

    expect(el.getAttribute('role')).toBe('region');
    expect(el.getAttribute('aria-label')).toBe('Diagram with YAML source editor');

    el.remove();
  });

  it('renders editor pane when showEditor is true', async () => {
    const el = document.createElement('pages-diagram-source-shell') as any;
    el.showEditor = true;
    document.body.appendChild(el);
    await el.updateComplete;

    const editorPane = el.shadowRoot?.querySelector('.editor-pane');
    expect(editorPane).toBeTruthy();

    el.remove();
  });

  it('hides editor pane when showEditor is false', async () => {
    const el = document.createElement('pages-diagram-source-shell') as any;
    el.showEditor = false;
    document.body.appendChild(el);
    await el.updateComplete;

    const editorPane = el.shadowRoot?.querySelector('.editor-pane');
    expect(editorPane).toBeNull();

    el.remove();
  });

  it('renders divider with separator role when editor is shown', async () => {
    const el = document.createElement('pages-diagram-source-shell') as any;
    el.showEditor = true;
    document.body.appendChild(el);
    await el.updateComplete;

    const divider = el.shadowRoot?.querySelector('[role="separator"]');
    expect(divider).toBeTruthy();
    expect(divider?.getAttribute('aria-orientation')).toBe('vertical');

    el.remove();
  });

  it('renders edit mode toggle button with aria-pressed', async () => {
    const el = document.createElement('pages-diagram-source-shell') as any;
    el.showEditor = true;
    document.body.appendChild(el);
    await el.updateComplete;

    const toggle = el.shadowRoot?.querySelector('.editor-toolbar button');
    expect(toggle).toBeTruthy();
    expect(toggle?.getAttribute('aria-pressed')).toBe('false');

    el.remove();
  });

  it('contains a slot for diagram components', async () => {
    const el = document.createElement('pages-diagram-source-shell') as any;
    document.body.appendChild(el);
    await el.updateComplete;

    const slot = el.shadowRoot?.querySelector('slot');
    expect(slot).toBeTruthy();

    el.remove();
  });

  it('contains a pages-code-editor when editor is shown', async () => {
    const el = document.createElement('pages-diagram-source-shell') as any;
    el.showEditor = true;
    document.body.appendChild(el);
    await el.updateComplete;

    const editor = el.shadowRoot?.querySelector('pages-code-editor');
    expect(editor).toBeTruthy();
    expect(editor?.getAttribute('language')).toBe('yaml');

    el.remove();
  });
});
