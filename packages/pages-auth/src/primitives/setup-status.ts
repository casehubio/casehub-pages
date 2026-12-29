import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('setup-status')
export class SetupStatus extends LitElement {
  @property() type: 'setup' | 'ready' = 'setup';
  @property() message = '';

  static override styles = css`
    :host { display: block; padding: 16px; border-radius: 8px; }
    :host([type="ready"]) { background: var(--pages-success-3, #f0fdf4); color: var(--pages-success-9, #16a34a); }
    :host([type="setup"]) { background: var(--pages-accent-3, #eff6ff); color: var(--pages-accent-9, #2563eb); }
    .icon { font-size: 20px; margin-right: 8px; }
    .content { display: flex; align-items: center; font-size: 14px; }
  `;

  override render() {
    const icon = this.type === 'ready' ? '✓' : '⚙';
    return html`<div class="content"><span class="icon">${icon}</span> ${this.message}</div>`;
  }
}
