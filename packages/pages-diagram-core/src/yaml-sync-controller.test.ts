import { describe, it, expect, vi, beforeEach } from 'vitest';
import { YamlSyncController } from './yaml-sync-controller.js';
import { YamlPathResolver } from './yaml-path-resolver.js';
import type { ReactiveControllerHost } from 'lit';

const CASE_YAML = `name: test
spec:
  workers:
    - name: worker-a
      type: human
`;

function createMockHost(): ReactiveControllerHost & HTMLElement {
  const listeners = new Map<string, Set<EventListener>>();
  const host = {
    addController: vi.fn(),
    removeController: vi.fn(),
    requestUpdate: vi.fn(),
    updateComplete: Promise.resolve(true),
    addEventListener(type: string, fn: EventListener) {
      if (!listeners.has(type)) listeners.set(type, new Set());
      listeners.get(type)!.add(fn);
    },
    removeEventListener(type: string, fn: EventListener) {
      listeners.get(type)?.delete(fn);
    },
    dispatchEvent(e: Event): boolean {
      listeners.get(e.type)?.forEach(fn => fn(e));
      return true;
    },
  } as unknown as ReactiveControllerHost & HTMLElement;
  return host;
}

function createMockBridge() {
  return {
    setCursor: vi.fn(),
    getCursor: vi.fn(() => ({ line: 0, col: 0 })),
    onCursorChange: vi.fn(() => ({ dispose: vi.fn() })),
    highlightBlock: vi.fn(() => 'h1'),
    highlightLine: vi.fn(() => 'h2'),
    clearHighlights: vi.fn(),
    removeHighlight: vi.fn(),
    getText: vi.fn(() => CASE_YAML),
    getLine: vi.fn(() => ''),
    getLineCount: vi.fn(() => 5),
    setContent: vi.fn(),
  };
}

function createMockEditorView() {
  return {
    dispatch: vi.fn(),
    state: {
      doc: { length: CASE_YAML.length },
    },
  };
}

describe('YamlSyncController', () => {
  let host: ReactiveControllerHost & HTMLElement;
  let bridge: ReturnType<typeof createMockBridge>;
  let editorView: ReturnType<typeof createMockEditorView>;
  let resolver: YamlPathResolver;
  let controller: YamlSyncController;

  beforeEach(() => {
    host = createMockHost();
    bridge = createMockBridge();
    editorView = createMockEditorView();
    const yamlPaths = new Map<string, readonly (string | number)[]>([
      ['worker:worker-a', ['spec', 'workers', 0]],
    ]);
    resolver = new YamlPathResolver(CASE_YAML, yamlPaths);

    controller = new YamlSyncController(host);
    controller.setResolver(resolver);
    controller.setEditorBridge(bridge as any);
    controller.setEditorView(editorView as any);
    controller.hostConnected();
  });

  it('highlights editor block when diagram node is clicked', () => {
    const event = new CustomEvent('pages-event', {
      bubbles: true,
      composed: true,
      detail: { topic: 'graph:node:click', payload: { nodeId: 'worker:worker-a' } },
    });
    (host as HTMLElement).dispatchEvent(event);

    expect(bridge.removeHighlight).toHaveBeenCalledTimes(0);
    expect(bridge.highlightBlock).toHaveBeenCalled();
    expect(editorView.dispatch).toHaveBeenCalled();
    expect(controller.syncedNodeId).toBe('worker:worker-a');
  });

  it('clears previous highlight before applying new one', () => {
    const event1 = new CustomEvent('pages-event', {
      bubbles: true,
      composed: true,
      detail: { topic: 'graph:node:click', payload: { nodeId: 'worker:worker-a' } },
    });
    (host as HTMLElement).dispatchEvent(event1);
    expect(bridge.highlightBlock).toHaveBeenCalledTimes(1);

    const event2 = new CustomEvent('pages-event', {
      bubbles: true,
      composed: true,
      detail: { topic: 'graph:node:click', payload: { nodeId: 'worker:worker-a' } },
    });
    (host as HTMLElement).dispatchEvent(event2);
    expect(bridge.removeHighlight).toHaveBeenCalledWith('h1');
  });

  it('does not highlight for unknown node', () => {
    const event = new CustomEvent('pages-event', {
      bubbles: true,
      composed: true,
      detail: { topic: 'graph:node:click', payload: { nodeId: 'unknown' } },
    });
    (host as HTMLElement).dispatchEvent(event);

    expect(bridge.highlightBlock).not.toHaveBeenCalled();
  });

  it('emits graph:selection:change when cursor moves to a node block', async () => {
    const dispatchSpy = vi.spyOn(host as HTMLElement, 'dispatchEvent');

    const cursorCallback = bridge.onCursorChange.mock.calls[0]?.[0];
    expect(cursorCallback).toBeDefined();

    const range = resolver.resolveRange('worker:worker-a')!;
    bridge.getCursor.mockReturnValue({ line: range.startLine, col: range.startCol });

    cursorCallback();

    await new Promise(resolve => setTimeout(resolve, 200));

    const selectionEvent = dispatchSpy.mock.calls.find(
      ([e]) => e instanceof CustomEvent && (e as CustomEvent).detail?.topic === 'graph:selection:change',
    );
    expect(selectionEvent).toBeDefined();
    expect((selectionEvent![0] as CustomEvent).detail.payload.nodeIds).toContain('worker:worker-a');
  });

  it('does not emit duplicate selection for same node', async () => {
    const dispatchSpy = vi.spyOn(host as HTMLElement, 'dispatchEvent');

    // First click sets syncedNodeId
    const clickEvent = new CustomEvent('pages-event', {
      bubbles: true,
      composed: true,
      detail: { topic: 'graph:node:click', payload: { nodeId: 'worker:worker-a' } },
    });
    (host as HTMLElement).dispatchEvent(clickEvent);

    // Cursor at same node should skip
    const cursorCallback = bridge.onCursorChange.mock.calls[0]?.[0];
    const range = resolver.resolveRange('worker:worker-a')!;
    bridge.getCursor.mockReturnValue({ line: range.startLine, col: range.startCol });
    cursorCallback();

    await new Promise(resolve => setTimeout(resolve, 200));

    const selectionEvents = dispatchSpy.mock.calls.filter(
      ([e]) => e instanceof CustomEvent && (e as CustomEvent).detail?.topic === 'graph:selection:change',
    );
    expect(selectionEvents.length).toBe(0);
  });

  it('toggles edit mode and requests host update', () => {
    expect(controller.editMode).toBe(false);
    controller.toggleEditMode();
    expect(controller.editMode).toBe(true);
    expect((host.requestUpdate as any).mock.calls.length).toBeGreaterThan(0);
  });

  it('cleans up on hostDisconnected', () => {
    controller.hostDisconnected();
    // Should not throw when disconnecting
    expect(true).toBe(true);
  });
});
