import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import type { InstanceSummary } from '../types/setup-graph.js';

@customElement('pages-setup-instance-list')
export class PagesSetupInstanceList extends LitElement {
  @property({ attribute: false }) instances: InstanceSummary[] = [];
  @property() nameFieldLabel = 'Instance';

  static override styles = css`
    :host { display: block; }
    .header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; }
    .title { font-size: 0.875rem; font-weight: 600; color: var(--pages-neutral-12, #374151); }
    .add-btn {
      padding: 0.25rem 0.75rem; background: var(--pages-accent-9, #2563eb); color: #fff;
      border: none; border-radius: var(--pages-radius-2, 6px); font-size: 0.75rem;
      cursor: pointer; font-family: inherit;
    }
    .add-btn:hover { opacity: 0.9; }
    .instance-row {
      display: flex; align-items: center; gap: 0.625rem; padding: 0.625rem 0.75rem;
      border: 1px solid var(--pages-neutral-5, #e5e7eb); border-radius: var(--pages-radius-2, 6px);
      margin-bottom: 0.375rem;
    }
    .instance-name { flex: 1; font-size: 0.875rem; font-weight: 500; }
    .status-badge {
      font-size: 0.6875rem; padding: 0.125rem 0.5rem; border-radius: 10px; font-weight: 500;
    }
    .status-badge--READY { background: var(--pages-success-3, #f0fdf4); color: var(--pages-success-9, #16a34a); }
    .status-badge--UNCONFIGURED { background: var(--pages-warning-3, #fffbeb); color: var(--pages-warning-9, #d97706); }
    .status-badge--ERROR { background: var(--pages-danger-3, #fef2f2); color: var(--pages-danger-9, #dc2626); }
    .remove-btn {
      padding: 0.125rem 0.5rem; background: none;
      border: 1px solid var(--pages-neutral-7, #d1d5db);
      border-radius: var(--pages-radius-1, 4px); font-size: 0.6875rem;
      cursor: pointer; color: var(--pages-neutral-9, #666); font-family: inherit;
    }
    .remove-btn:hover {
      background: var(--pages-danger-3, #fef2f2); color: var(--pages-danger-9, #dc2626);
      border-color: var(--pages-danger-9, #dc2626);
    }
    .empty { font-size: 0.8125rem; color: var(--pages-neutral-9, #666); padding: 0.75rem 0; }
  `;

  private _handleAdd() {
    this.dispatchEvent(new CustomEvent('instance-add', { bubbles: true, composed: true }));
  }

  private _handleRemove(name: string) {
    this.dispatchEvent(new CustomEvent('instance-remove', {
      bubbles: true, composed: true,
      detail: { instanceName: name },
    }));
  }

  override render() {
    return html`
      <div class="header">
        <span class="title">${this.nameFieldLabel}s</span>
        <button class="add-btn" @click=${this._handleAdd}>+ Add another</button>
      </div>
      ${this.instances.length === 0
        ? html`<div class="empty">No instances configured yet.</div>`
        : this.instances.map(inst => html`
          <div class="instance-row">
            <span class="instance-name">${inst.name}</span>
            <span class="status-badge status-badge--${inst.status}">${inst.status}</span>
            <button class="remove-btn" @click=${() => this._handleRemove(inst.name)}>Remove</button>
          </div>
        `)}
    `;
  }
}
