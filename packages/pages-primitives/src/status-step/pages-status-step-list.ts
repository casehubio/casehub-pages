import { LitElement, html, css, nothing, type CSSResultOrNative } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import { adoptStyles } from '@lit/reactive-element';
import { emitPagesEvent } from '@casehubio/pages-data';
import { RovingTabindexMixin } from '../a11y/roving-tabindex.js';
import type { RovingDirection } from '../a11y/roving-tabindex.js';
import { renderStatusStepItem, statusStepItemStyles } from './status-step-item.js';
import type {
  StatusStepNode,
  StatusStepDirection,
  StatusStepListRenderItem,
  StatusStepListRenderConnector,
} from './types.js';

@customElement('pages-status-step-list')
export class PagesStatusStepList extends RovingTabindexMixin(LitElement) {
  override rovingSelector = '[role="listitem"]';
  override rovingDirection: RovingDirection = 'vertical';

  @property() direction: StatusStepDirection = 'vertical';
  @property({ attribute: false }) items: StatusStepNode[] = [];
  @property({ attribute: 'selected-id' }) selectedId?: string;
  @property({ attribute: false }) renderItem?: StatusStepListRenderItem;
  @property({ attribute: false }) renderConnector?: StatusStepListRenderConnector;
  @property({ attribute: false }) additionalStyles?: CSSResultOrNative[];

  static override styles = css`
    :host { display: block; }

    .ssl-list {
      display: flex;
      list-style: none;
      margin: 0;
      padding: 0;
    }

    .ssl-list--vertical {
      flex-direction: column;
    }

    .ssl-list--horizontal {
      flex-direction: row;
      align-items: flex-start;
    }

    .ssl-item {
      display: flex;
      align-items: flex-start;
      gap: var(--pages-space-2, 8px);
      padding: var(--pages-space-2, 8px) var(--pages-space-3, 12px);
      border-radius: var(--pages-radius-md, 6px);
      cursor: default;
      outline: none;
      transition: background var(--pages-duration-fast, 0.1s) var(--pages-ease-out, ease-out);
    }

    .ssl-item:not([aria-disabled="true"]) {
      cursor: pointer;
    }

    .ssl-item:not([aria-disabled="true"]):hover {
      background: var(--pages-neutral-3, rgba(255, 255, 255, 0.05));
    }

    .ssl-item:focus-visible {
      outline: 2px solid var(--pages-accent-8, #1d4ed8);
      outline-offset: 2px;
    }

    .ssl-item[aria-current] {
      background: var(--pages-accent-3, rgba(137, 180, 250, 0.1));
    }

    .ssl-connector {
      flex-shrink: 0;
    }

    .ssl-connector--vertical {
      width: 2px;
      height: var(--pages-space-1, 4px);
      margin-left: 17px;
    }

    .ssl-connector--horizontal {
      height: 2px;
      flex: 1;
      min-width: 12px;
      margin-top: 17px;
    }

    .ssl-connector--success { background: var(--pages-success-6, #74c7a4); }
    .ssl-connector--warning { background: var(--pages-warning-6, #e5c890); }
    .ssl-connector--danger { background: var(--pages-danger-6, #e78284); }
    .ssl-connector--neutral { background: var(--pages-neutral-4, #45475a); }
    .ssl-connector--info { background: var(--pages-info-6, #85c1dc); }
    .ssl-connector--accent { background: var(--pages-accent-6, #8caaee); }

    ${statusStepItemStyles}
  `;

  override willUpdate(changed: Map<string, unknown>): void {
    super.willUpdate(changed);
    if (changed.has('direction')) {
      this.rovingDirection = this.direction;
    }
    if (changed.has('additionalStyles')) {
      const base = (this.constructor as typeof LitElement).elementStyles;
      adoptStyles(this.shadowRoot!, [...base, ...(this.additionalStyles ?? [])]);
    }
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this.addEventListener('keydown', this._handleActivation);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.removeEventListener('keydown', this._handleActivation);
  }

  private _handleActivation = (e: KeyboardEvent): void => {
    if (e.key === 'Enter' || e.key === ' ') {
      const target = e.composedPath().find(
        (el) => el instanceof HTMLElement && el.getAttribute('role') === 'listitem'
      ) as HTMLElement | undefined;
      if (!target) return;
      const listItems = Array.from(
        this.shadowRoot!.querySelectorAll('[role="listitem"]')
      );
      const index = listItems.indexOf(target);
      if (index >= 0) {
        e.preventDefault();
        this._selectItem(index);
      }
    }
  };

  private _selectItem(index: number): void {
    const node = this.items[index];
    if (!node || node.disabled) return;
    emitPagesEvent(this, 'status-step:select', { id: node.id, node });
  }

  private _renderDefaultConnector(fromNode: StatusStepNode): ReturnType<typeof html> {
    return html`
      <div
        class=${classMap({
          'ssl-connector': true,
          [`ssl-connector--${this.direction}`]: true,
          [`ssl-connector--${fromNode.variant}`]: true,
        })}
        aria-hidden="true"
      ></div>
    `;
  }

  override render() {
    return html`
      <div
        class=${classMap({
          'ssl-list': true,
          [`ssl-list--${this.direction}`]: true,
        })}
        role="list"
        aria-label=${this.ariaLabel || nothing}
        aria-orientation=${this.direction}
      >
        ${this.items.map((node, i) => {
          const selected = node.id === this.selectedId;
          const ariaCurrent = node.ariaCurrent
            ?? (selected ? 'true' : undefined);

          return html`
            ${i > 0
              ? (this.renderConnector
                ? this.renderConnector(this.items[i - 1]!, node, this.direction)
                : this._renderDefaultConnector(this.items[i - 1]!))
              : nothing}
            <div
              role="listitem"
              tabindex="-1"
              aria-current=${ariaCurrent ?? nothing}
              aria-disabled=${node.disabled ? 'true' : nothing}
              class="ssl-item"
              @click=${() => this._selectItem(i)}
            >
              ${this.renderItem
                ? this.renderItem(node, i, selected)
                : renderStatusStepItem(node)}
            </div>
          `;
        })}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'pages-status-step-list': PagesStatusStepList;
  }
}
