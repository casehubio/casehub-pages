import type { ReactiveController, ReactiveControllerHost } from 'lit';
import { emitPagesEvent } from '@casehubio/pages-data';
import type { StatusStepNode, StatusStepRangePayload } from './types.js';

export class RangeSelectController implements ReactiveController {
  private _host: ReactiveControllerHost & HTMLElement;
  private _getItems: () => StatusStepNode[];

  private _anchorIndex: number | null = null;
  private _extentIndex: number | null = null;

  get anchorIndex(): number | null { return this._anchorIndex; }
  get extentIndex(): number | null { return this._extentIndex; }

  constructor(
    host: ReactiveControllerHost & HTMLElement,
    getItems: () => StatusStepNode[],
  ) {
    this._host = host;
    this._getItems = getItems;
    host.addController(this);
  }

  hostConnected(): void {
    this._host.addEventListener('keydown', this._handleActivation);
  }

  hostDisconnected(): void {
    this._host.removeEventListener('keydown', this._handleActivation);
  }

  teardown(): void {
    this._host.removeEventListener('keydown', this._handleActivation);
  }

  handleClick(index: number, shiftKey: boolean): void {
    const items = this._getItems();
    const node = items[index];
    if (!node || node.disabled) return;

    if (shiftKey && this._anchorIndex !== null) {
      this._extentIndex = index;
    } else if (this._anchorIndex === null || this._extentIndex !== null) {
      this._anchorIndex = index;
      this._extentIndex = null;
    } else {
      this._extentIndex = index;
    }

    this._emitRange(items);
    this._host.requestUpdate();
  }

  isInRange(index: number): boolean {
    if (this._anchorIndex === null) return false;
    const end = this._extentIndex ?? this._anchorIndex;
    const lo = Math.min(this._anchorIndex, end);
    const hi = Math.max(this._anchorIndex, end);
    return index >= lo && index <= hi;
  }

  isAnchor(index: number): boolean {
    return this._anchorIndex === index;
  }

  isExtent(index: number): boolean {
    return this._extentIndex === index;
  }

  setRange(anchorIndex: number | null, extentIndex: number | null): void {
    this._anchorIndex = anchorIndex;
    this._extentIndex = extentIndex;
    this._host.requestUpdate();
  }

  private _handleActivation = (e: KeyboardEvent): void => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const target = e.composedPath().find(
      (el) => el instanceof HTMLElement && el.getAttribute('role') === 'listitem'
    ) as HTMLElement | undefined;
    if (!target) return;
    const listItems = Array.from(
      this._host.shadowRoot!.querySelectorAll('[role="listitem"]')
    );
    const idx = listItems.indexOf(target);
    if (idx >= 0) {
      e.preventDefault();
      this.handleClick(idx, e.shiftKey);
    }
  };

  private _emitRange(items: StatusStepNode[]): void {
    const anchor = this._anchorIndex!;
    const extent = this._extentIndex ?? anchor;
    const lo = Math.min(anchor, extent);
    const hi = Math.max(anchor, extent);
    const payload: StatusStepRangePayload = {
      startId: items[lo]!.id,
      endId: items[hi]!.id,
      startIndex: lo,
      endIndex: hi,
    };
    emitPagesEvent(this._host, 'status-step:range-changed', payload);
  }
}
