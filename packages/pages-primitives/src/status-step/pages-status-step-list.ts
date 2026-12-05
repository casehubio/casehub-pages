import { LitElement, html, css, nothing, type CSSResultOrNative } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import { adoptStyles } from '@lit/reactive-element';
import { RovingTabindexMixin } from '../a11y/roving-tabindex.js';
import type { RovingDirection } from '../a11y/roving-tabindex.js';
import { renderStatusStepItem, statusStepItemStyles } from './status-step-item.js';
import { SingleSelectController } from './single-select-controller.js';
import { RangeSelectController } from './range-select-controller.js';
import type {
  SelectionMode,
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
  @property({ attribute: 'selection-mode' }) selectionMode: SelectionMode = 'single';
  @property({ attribute: 'range-start-id' }) rangeStartId?: string;
  @property({ attribute: 'range-end-id' }) rangeEndId?: string;
  @property({ attribute: false }) additionalStyles?: CSSResultOrNative[];

  private _selectCtrl: SingleSelectController | undefined =
    new SingleSelectController(this, () => this.items);
  private _rangeCtrl: RangeSelectController | undefined;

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

    .ssl-list--static .ssl-item {
      cursor: default;
    }

    .ssl-list--static .ssl-item:not([aria-disabled="true"]):hover {
      background: transparent;
    }

    .ssl-connector[data-in-range] {
      opacity: 1;
      box-shadow: 0 0 4px var(--pages-accent-6, #8caaee);
    }

    .ssl-item[data-range-anchor],
    .ssl-item[data-range-extent] {
      background: var(--pages-accent-3, rgba(137, 180, 250, 0.1));
      outline: 1px solid var(--pages-accent-6, #8caaee);
      outline-offset: -1px;
    }

    ${statusStepItemStyles}
  `;

  override willUpdate(changed: Map<string, unknown>): void {
    super.willUpdate(changed);
    if (changed.has('direction')) {
      this.rovingDirection = this.direction;
    }
    if (changed.has('selectionMode')) {
      if (this._selectCtrl) {
        this._selectCtrl.teardown();
        this.removeController(this._selectCtrl);
        this._selectCtrl = undefined;
      }
      if (this._rangeCtrl) {
        this._rangeCtrl.teardown();
        this.removeController(this._rangeCtrl);
        this._rangeCtrl = undefined;
      }
      if (this.selectionMode === 'none') {
        this.rovingSelector = '[data-roving-none]';
      } else if (this.selectionMode === 'single') {
        this._selectCtrl = new SingleSelectController(this, () => this.items);
        this.rovingSelector = '[role="listitem"]';
      } else if (this.selectionMode === 'range') {
        this._rangeCtrl = new RangeSelectController(this, () => this.items);
        this.rovingSelector = '[role="listitem"]';
        if (this.rangeStartId != null) {
          const startIdx = this.items.findIndex(n => n.id === this.rangeStartId);
          const endIdx = this.rangeEndId != null ? this.items.findIndex(n => n.id === this.rangeEndId) : null;
          this._rangeCtrl.setRange(startIdx >= 0 ? startIdx : null, endIdx !== null && endIdx >= 0 ? endIdx : null);
        }
      }
    }
    if (changed.has('additionalStyles')) {
      const base = (this.constructor as typeof LitElement).elementStyles;
      adoptStyles(this.shadowRoot!, [...base, ...(this.additionalStyles ?? [])]);
    }
    if ((changed.has('rangeStartId') || changed.has('rangeEndId') || changed.has('items')) && this._rangeCtrl) {
      const startIdx = this.rangeStartId != null
        ? this.items.findIndex(n => n.id === this.rangeStartId)
        : null;
      const endIdx = this.rangeEndId != null
        ? this.items.findIndex(n => n.id === this.rangeEndId)
        : null;
      if (startIdx !== null && startIdx >= 0) {
        this._rangeCtrl.setRange(startIdx, endIdx !== null && endIdx >= 0 ? endIdx : null);
      } else {
        this._rangeCtrl.setRange(null, null);
      }
    }
  }

  private _renderDefaultConnector(fromNode: StatusStepNode, fromIndex: number): ReturnType<typeof html> {
    const inRange = this.selectionMode === 'range'
      && this._rangeCtrl?.isInRange(fromIndex)
      && this._rangeCtrl?.isInRange(fromIndex + 1);
    return html`
      <div
        class=${classMap({
          'ssl-connector': true,
          [`ssl-connector--${this.direction}`]: true,
          [`ssl-connector--${fromNode.variant}`]: true,
        })}
        aria-hidden="true"
        data-in-range=${inRange ? '' : nothing}
      ></div>
    `;
  }

  private _handleItemClick(i: number, e: MouseEvent): void {
    if (this.selectionMode === 'range') {
      this._rangeCtrl?.handleClick(i, e.shiftKey);
    } else if (this.selectionMode === 'single') {
      this._selectCtrl?.handleClick(i);
    }
  }

  override render() {
    const isRange = this.selectionMode === 'range';
    return html`
      <div
        class=${classMap({
          'ssl-list': true,
          [`ssl-list--${this.direction}`]: true,
          'ssl-list--static': this.selectionMode === 'none',
        })}
        role="list"
        aria-label=${this.ariaLabel || nothing}
        aria-orientation=${this.direction}
        aria-multiselectable=${isRange ? 'true' : nothing}
      >
        ${this.items.map((node, i) => {
          const selected = node.id === this.selectedId;
          const ariaCurrent = node.ariaCurrent
            ?? (selected ? 'true' : undefined);
          const inRange = isRange && this._rangeCtrl?.isInRange(i);

          return html`
            ${i > 0
              ? (this.renderConnector
                ? this.renderConnector(this.items[i - 1]!, node, this.direction)
                : this._renderDefaultConnector(this.items[i - 1]!, i - 1))
              : nothing}
            <div
              role="listitem"
              tabindex=${this.selectionMode !== 'none' ? '-1' : nothing}
              aria-current=${ariaCurrent ?? nothing}
              aria-disabled=${node.disabled ? 'true' : nothing}
              aria-selected=${isRange && inRange ? 'true' : nothing}
              class="ssl-item"
              data-range-anchor=${isRange && this._rangeCtrl?.isAnchor(i) ? '' : nothing}
              data-range-extent=${isRange && this._rangeCtrl?.isExtent(i) ? '' : nothing}
              @click=${this.selectionMode !== 'none' ? (e: MouseEvent) => this._handleItemClick(i, e) : nothing}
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
