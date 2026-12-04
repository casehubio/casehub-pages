import type { ReactiveController, ReactiveControllerHost } from 'lit';
import { emitPagesEvent } from '@casehubio/pages-data';
import type { StatusStepNode } from './types.js';

export class SingleSelectController implements ReactiveController {
  private _host: ReactiveControllerHost & HTMLElement;
  private _getItems: () => StatusStepNode[];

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

  handleClick(index: number): void {
    this._selectItem(index);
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
    const index = listItems.indexOf(target);
    if (index >= 0) {
      e.preventDefault();
      this._selectItem(index);
    }
  };

  private _selectItem(index: number): void {
    const items = this._getItems();
    const node = items[index];
    if (!node || node.disabled) return;
    emitPagesEvent(this._host, 'status-step:select', { id: node.id, node });
  }
}
