import { describe, it, expect, beforeEach, vi } from 'vitest';

describe('jcef adapter', () => {
  beforeEach(async () => {
    document.body.innerHTML = '<pages-step-viewer></pages-step-viewer>';
    await import('./jcef.js');
  });

  it('updateYaml parses steps and sets them on the viewer', () => {
    const yaml = '- action: greet\n  input:\n    message: hello\n';
    (window as any).updateYaml(yaml);
    const viewer = document.querySelector('pages-step-viewer') as any;
    expect(viewer.steps.length).toBe(1);
    expect(viewer.positionInfos.length).toBeGreaterThan(0);
    expect(viewer.error).toBeNull();
  });

  it('updateYaml sets error on invalid YAML', () => {
    (window as any).updateYaml('- action: foo\n  bad:\n bad');
    const viewer = document.querySelector('pages-step-viewer') as any;
    expect(viewer.error).not.toBeNull();
  });

  it('updateYaml handles empty string', () => {
    (window as any).updateYaml('');
    const viewer = document.querySelector('pages-step-viewer') as any;
    expect(viewer.steps).toEqual([]);
    expect(viewer.error).toBeNull();
  });

  it('syncCursorLine delegates to viewer.syncLine', () => {
    const yaml = '- action: greet\n  input:\n    message: hello\n- action: bye\n';
    (window as any).updateYaml(yaml);
    const viewer = document.querySelector('pages-step-viewer') as any;
    const spy = vi.spyOn(viewer, 'syncLine');
    (window as any).syncCursorLine(3);
    expect(spy).toHaveBeenCalledWith(3);
  });

  it('registerClickCallback wires step-click to callback with line', () => {
    const yaml = '- action: greet\n  input:\n    message: hello\n';
    (window as any).updateYaml(yaml);
    const callback = vi.fn();
    (window as any).registerClickCallback(callback);

    const viewer = document.querySelector('pages-step-viewer')!;
    viewer.dispatchEvent(new CustomEvent('viewer-select', {
      bubbles: true,
      composed: true,
      detail: { line: 0, endLine: 3 },
    }));

    expect(callback).toHaveBeenCalledWith('0');
  });
});
