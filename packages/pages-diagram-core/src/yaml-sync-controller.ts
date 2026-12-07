import type { ReactiveControllerHost, ReactiveController } from 'lit';
import type { YamlPathResolver } from './yaml-path-resolver.js';

export interface SyncOptions {
  readonly cursorDebounceMs?: number;
  readonly highlightStyle?: string;
  readonly scrollPadding?: number;
}

interface Disposable {
  dispose(): void;
}

interface Position {
  line: number;
  col: number;
}

interface EditableTextBridge {
  getCursor(): Position;
  onCursorChange(callback: () => void): Disposable;
  highlightBlock(pos: Position, style?: string): string;
  removeHighlight(id: string): void;
}

const DEFAULT_OPTIONS: Required<SyncOptions> = {
  cursorDebounceMs: 150,
  highlightStyle: 'box',
  scrollPadding: 3,
};

export class YamlSyncController implements ReactiveController {
  private _host: ReactiveControllerHost & HTMLElement;
  private _options: Required<SyncOptions>;
  private _resolver: YamlPathResolver | null = null;
  private _bridge: EditableTextBridge | null = null;
  private _scrollTo: ((offset: number) => void) | null = null;
  private _syncing = false;
  private _cursorDisposable: Disposable | null = null;
  private _debounceTimer: ReturnType<typeof setTimeout> | null = null;
  private _currentHighlightId: string | null = null;

  syncedNodeId: string | undefined = undefined;
  editMode = false;

  constructor(host: ReactiveControllerHost & HTMLElement, options?: SyncOptions) {
    this._host = host;
    this._options = { ...DEFAULT_OPTIONS, ...options };
    host.addController(this);
  }

  setResolver(resolver: YamlPathResolver): void {
    this._resolver = resolver;
  }

  setEditorBridge(bridge: EditableTextBridge): void {
    this._bridge = bridge;
    this._setupCursorListener();
  }

  setScrollTo(fn: (offset: number) => void): void {
    this._scrollTo = fn;
  }

  toggleEditMode(): void {
    this.editMode = !this.editMode;
    this._host.requestUpdate();
  }

  hostConnected(): void {
    this._host.addEventListener('pages-event', this._handlePagesEvent as EventListener);
  }

  hostDisconnected(): void {
    this._host.removeEventListener('pages-event', this._handlePagesEvent as EventListener);
    this._cursorDisposable?.dispose();
    this._cursorDisposable = null;
    if (this._debounceTimer) clearTimeout(this._debounceTimer);
    this._clearHighlight();
  }

  private _handlePagesEvent = (e: CustomEvent<{ topic: string; payload: any }>) => {
    const { topic, payload } = e.detail;
    if (topic === 'graph:node:click') {
      const nodeId = (payload as { nodeId?: unknown } | null | undefined)?.nodeId;
      if (typeof nodeId === 'string') this._onDiagramNodeClick(nodeId);
    }
  };

  private _onDiagramNodeClick(nodeId: string): void {
    if (!this._resolver || !this._bridge) return;

    const range = this._resolver.resolveRange(nodeId);
    if (!range) return;

    this._syncing = true;
    try {
      this._clearHighlight();
      this._currentHighlightId = this._bridge.highlightBlock(
        { line: range.startLine, col: range.startCol },
        this._options.highlightStyle,
      );
      this._scrollTo?.(range.startOffset);
      this.syncedNodeId = nodeId;
      this._host.requestUpdate();
    } finally {
      this._syncing = false;
    }
  }

  private _setupCursorListener(): void {
    this._cursorDisposable?.dispose();
    if (!this._bridge) return;

    this._cursorDisposable = this._bridge.onCursorChange(() => {
      if (this._syncing || !this._resolver || !this._bridge) return;

      if (this._debounceTimer) clearTimeout(this._debounceTimer);
      this._debounceTimer = setTimeout(() => {
        const cursor = this._bridge!.getCursor();
        const nodeId = this._resolver!.findNodeAtCursor(cursor.line, cursor.col);

        if (nodeId === this.syncedNodeId) return;

        this._syncing = true;
        try {
          this.syncedNodeId = nodeId;
          if (nodeId) {
            const event = new CustomEvent('pages-event', {
              bubbles: true,
              composed: true,
              detail: { topic: 'graph:selection:change', payload: { nodeIds: [nodeId] } },
            });
            this._host.dispatchEvent(event);
          }
          this._host.requestUpdate();
        } finally {
          this._syncing = false;
        }
      }, this._options.cursorDebounceMs);
    });
  }

  private _clearHighlight(): void {
    if (this._currentHighlightId && this._bridge) {
      this._bridge.removeHighlight(this._currentHighlightId);
      this._currentHighlightId = null;
    }
  }
}
