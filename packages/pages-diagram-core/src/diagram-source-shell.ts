import { LitElement, html, css, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { YamlPathResolver } from './yaml-path-resolver.js';
import { YamlSyncController } from './yaml-sync-controller.js';
import type { Extension } from '@codemirror/state';

type YamlPaths = ReadonlyMap<string, readonly (string | number)[]>;

/** The slotted diagram element, accessed by duck typing (any pages diagram component). */
interface DiagramHost {
  yaml?: string;
  _currentYaml?: string;
  _adapterResult?: { yamlPaths?: YamlPaths };
  _fullRender?: (yaml: string) => Promise<void>;
  _updateWithoutLayout?: (yaml: string) => void;
}

/** The pages-code-editor element, accessed by duck typing to keep pages-editor-core optional. */
interface CodeEditorHost {
  updateComplete: Promise<unknown>;
  editorView?: { dispatch(spec: { selection: { anchor: number }; scrollIntoView: boolean }): void };
}

@customElement('pages-diagram-source-shell')
export class DiagramSourceShell extends LitElement {
  static override styles = css`
    :host {
      display: flex;
      flex-direction: row;
      width: 100%;
      height: 100%;
    }
    .diagram-pane {
      min-width: 0;
      overflow: hidden;
    }
    .divider {
      width: 4px;
      cursor: col-resize;
      background: var(--pages-neutral-4, #e0e0e0);
      flex-shrink: 0;
    }
    .divider:hover {
      background: var(--pages-accent-8, #5b8def);
    }
    .editor-pane {
      display: flex;
      flex-direction: column;
      min-width: 0;
      overflow: hidden;
    }
    .editor-toolbar {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 4px 8px;
      background: var(--pages-neutral-2, #f8f8f8);
      border-bottom: 1px solid var(--pages-neutral-4, #e0e0e0);
      flex-shrink: 0;
    }
    .editor-toolbar button {
      padding: 2px 8px;
      border: 1px solid var(--pages-neutral-6, #d0d0d0);
      border-radius: var(--pages-radius-sm, 4px);
      background: var(--pages-neutral-1, #fff);
      cursor: pointer;
      font-size: 12px;
    }
    .editor-toolbar button:hover {
      background: var(--pages-neutral-3, #eee);
    }
    pages-code-editor {
      flex: 1;
      height: auto;
      border: none;
      border-radius: 0;
    }
  `;

  @property({ type: String }) language: 'yaml' | 'json' | 'markdown' = 'yaml';
  @property({ type: Boolean, attribute: 'show-editor' }) showEditor = true;
  @property({ type: Array }) extensions: Extension[] = [];

  @state() private _yaml = '';
  @state() private _editorRatio = 0.4;

  private _syncController = new YamlSyncController(this);
  private _resolver: YamlPathResolver | null = null;
  private _diagramEl: HTMLElement | null = null;

  override connectedCallback() {
    super.connectedCallback();
    this.setAttribute('role', 'region');
    this.setAttribute('aria-label', 'Diagram with YAML source editor');

    try {
      const saved = localStorage.getItem('pages-diagram-source-shell-ratio');
      if (saved) this._editorRatio = parseFloat(saved);
    } catch { /* localStorage may be unavailable */ }
  }

  protected override firstUpdated() {
    this._observeSlot();
  }

  private _observeSlot() {
    const slot = this.shadowRoot?.querySelector('slot');
    slot?.addEventListener('slotchange', () => this._onSlotChange());
    this._onSlotChange();
  }

  private _onSlotChange() {
    const slot = this.shadowRoot?.querySelector('slot');
    const assigned = slot?.assignedElements() ?? [];
    const diagram = assigned[0] as HTMLElement | undefined;
    if (!diagram) return;

    this._diagramEl = diagram;
    this._connectDiagram(diagram as HTMLElement & DiagramHost);
  }

  private _connectDiagram(diagram: DiagramHost) {
    const update = () => {
      const yaml = diagram._currentYaml ?? diagram.yaml ?? '';
      const yamlPaths: YamlPaths = diagram._adapterResult?.yamlPaths ?? new Map();

      if (yaml !== this._yaml) {
        this._yaml = yaml;
      }

      if (this._resolver) {
        this._resolver.rebuildIndex(yaml, yamlPaths);
      } else {
        this._resolver = new YamlPathResolver(yaml, yamlPaths);
        this._syncController.setResolver(this._resolver);
      }

      void this._wireEditor();
    };

    const origFullRender = diagram._fullRender?.bind(diagram);
    if (origFullRender) {
      diagram._fullRender = async (yamlStr: string) => {
        await origFullRender(yamlStr);
        update();
      };
    }

    const origUpdateWithoutLayout = diagram._updateWithoutLayout?.bind(diagram);
    if (origUpdateWithoutLayout) {
      diagram._updateWithoutLayout = (yamlStr: string) => {
        origUpdateWithoutLayout(yamlStr);
        update();
      };
    }

    update();
  }

  private async _wireEditor() {
    const editor = this.shadowRoot?.querySelector('pages-code-editor') as (CodeEditorHost & Record<symbol, unknown>) | null | undefined;
    if (!editor) return;

    await editor.updateComplete;

    try {
      const editorCorePath = '@casehubio/pages-editor-core';
      const { EDITABLE_TEXT } = (await import(/* @vite-ignore */ editorCorePath)) as { EDITABLE_TEXT: symbol };
      const bridge = editor[EDITABLE_TEXT] as Parameters<YamlSyncController['setEditorBridge']>[0] | undefined;
      const view = editor.editorView;

      if (bridge) this._syncController.setEditorBridge(bridge);
      if (view) {
        this._syncController.setScrollTo((offset: number) => {
          view.dispatch({ selection: { anchor: offset }, scrollIntoView: true });
        });
      }
    } catch {
      // pages-editor-core not available — sync won't work but shell still renders
    }
  }

  private _onEditorInput(e: Event) {
    if (!this._syncController.editMode) return;
    const editor = e.target as any;
    const newYaml = editor.value;

    if (this._diagramEl) {
      (this._diagramEl as any).yaml = newYaml;
    }
  }

  private _toggleEditMode() {
    this._syncController.toggleEditMode();
  }

  private _startResize(e: PointerEvent) {
    e.preventDefault();
    const startX = e.clientX;
    const startRatio = this._editorRatio;
    const totalWidth = this.clientWidth;

    const onMove = (ev: PointerEvent) => {
      const dx = ev.clientX - startX;
      const newRatio = Math.max(0.15, Math.min(0.7, startRatio - dx / totalWidth));
      this._editorRatio = newRatio;
    };

    const onUp = () => {
      try {
        localStorage.setItem('pages-diagram-source-shell-ratio', String(this._editorRatio));
      } catch { /* ignore */ }
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerup', onUp);
    };

    document.addEventListener('pointermove', onMove);
    document.addEventListener('pointerup', onUp);
  }

  override render() {
    const diagramFlex = this.showEditor ? `flex: ${1 - this._editorRatio}` : 'flex: 1';
    const editorFlex = `flex: ${this._editorRatio}`;

    return html`
      <div class="diagram-pane" style=${diagramFlex}>
        <slot></slot>
      </div>
      ${this.showEditor ? html`
        <div class="divider"
             role="separator"
             aria-orientation="vertical"
             @pointerdown=${this._startResize}></div>
        <div class="editor-pane" style=${editorFlex}>
          <div class="editor-toolbar">
            <button aria-pressed=${String(this._syncController.editMode)}
                    @click=${this._toggleEditMode}>
              ${this._syncController.editMode ? 'Editing' : 'Read-only'}
            </button>
          </div>
          <pages-code-editor
            .value=${this._yaml}
            language=${this.language}
            ?readonly=${!this._syncController.editMode}
            .extensions=${this.extensions}
            label="YAML source"
            @input=${this._onEditorInput}
          ></pages-code-editor>
        </div>
      ` : nothing}
    `;
  }
}
