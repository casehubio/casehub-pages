import { LitElement, html, css, nothing, type PropertyValues } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { repeat } from 'lit/directives/repeat.js';
import { emitPagesEvent } from '@casehubio/pages-data';
import type { ProviderRow, ProviderCredential } from '../types/provider-credential.js';
import type { CreatedCredentialDetail } from '../types/credential-record.js';
import { AuthTopics } from '../topics.js';
import '../primitives/provider-status-row.js';
import '../primitives/credential-row.js';

@customElement('pages-credential-management')
export class PagesCredentialManagement extends LitElement {
  @property({ attribute: false }) providerRows: readonly ProviderRow[] = [];
  @property({ attribute: false }) platformCredentials: readonly ProviderCredential[] = [];
  @property({ attribute: false }) createdSecret: CreatedCredentialDetail | null = null;
  @property() credentialLoadError: string | null = null;

  @state() private _secretDismissed = false;

  static override styles = css`
    :host { display: block; font-family: var(--pages-font-family, system-ui); color: var(--pages-neutral-12, inherit); }
    h2 { font-size: 1.1rem; font-weight: 600; margin: 0 0 0.75rem; }
    .section { margin-bottom: 1.5rem; }
    .list { display: flex; flex-direction: column; gap: 0.5rem; }
    .empty {
      padding: 1rem; text-align: center; color: var(--pages-neutral-9, #888);
      border: 1px dashed var(--pages-neutral-6, #dee2e6);
      border-radius: var(--pages-radius-2, 6px); font-size: 0.875rem;
    }
    .error-msg { color: var(--pages-danger-11, #c62828); font-size: 0.875rem; padding: 0.5rem 0; }
    .secret-panel {
      display: flex; flex-direction: column; gap: 0.5rem;
      padding: 0.75rem; margin-bottom: 0.75rem;
      background: var(--pages-success-3, rgba(40,167,69,0.1));
      border: 1px solid var(--pages-success-7, rgba(40,167,69,0.3));
      border-radius: var(--pages-radius-2, 6px);
    }
    .secret-title { font-size: 0.875rem; font-weight: 600; color: var(--pages-success-11, #155724); }
    .secret-warning { font-size: 0.8rem; color: var(--pages-warning-11, #856404); }
    .secret-value {
      font-family: monospace; font-size: 0.85rem; word-break: break-all;
      background: var(--pages-neutral-1, #fff); padding: 0.5rem;
      border-radius: var(--pages-radius-1, 4px);
      border: 1px solid var(--pages-neutral-5, rgba(0,0,0,0.12));
    }
    .secret-actions { display: flex; gap: 0.5rem; }
    .copy-secret-btn, .dismiss-secret-btn {
      background: none; border-radius: var(--pages-radius-1, 4px);
      padding: 0.25rem 0.5rem; cursor: pointer; font-size: 0.8rem; font-family: inherit;
    }
    .copy-secret-btn { border: 1px solid var(--pages-neutral-6, rgba(0,0,0,0.15)); color: var(--pages-neutral-11, inherit); }
    .dismiss-secret-btn { border: 1px solid var(--pages-success-7, rgba(40,167,69,0.3)); color: var(--pages-success-11, #155724); }
  `;

  override willUpdate(changed: PropertyValues): void {
    if (changed.has('createdSecret') && this.createdSecret) this._secretDismissed = false;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this.setAttribute('role', 'region');
    this.setAttribute('aria-label', 'Credential management');
  }

  override render() {
    const showSecret = this.createdSecret && !this._secretDismissed;
    const hasContent = this.providerRows.length > 0 || this.platformCredentials.length > 0;

    return html`
      ${showSecret ? this.renderSecretPanel(this.createdSecret!) : nothing}
      ${this.credentialLoadError ? html`<div class="error-msg" role="alert">${this.credentialLoadError}</div>` : nothing}

      ${hasContent ? html`
        <div class="section">
          <h2>Credentials</h2>
          <div class="list" role="list" aria-label="Provider credentials">
            ${repeat(this.providerRows, r => r.providerId, r => html`
              <pages-provider-status-row .providerRow=${r}></pages-provider-status-row>
            `)}
          </div>
        </div>

        ${this.platformCredentials.length > 0 ? html`
          <div class="section platform-section">
            <h2>Platform Credentials</h2>
            <div class="list" role="list" aria-label="Platform credentials">
              ${this.platformCredentials.map(c => html`
                <pages-credential-row .entry=${c}></pages-credential-row>
              `)}
            </div>
          </div>
        ` : nothing}
      ` : html`<div class="empty">No credentials configured.</div>`}
    `;
  }

  private renderSecretPanel(detail: CreatedCredentialDetail) {
    return html`
      <div class="secret-panel">
        <span class="secret-title">Credential created: ${detail.credential.name}</span>
        <span class="secret-warning">Copy this value now — it will not be shown again.</span>
        <div class="secret-value">${detail.secret}</div>
        <div class="secret-actions">
          <button class="copy-secret-btn" @click=${() => navigator.clipboard?.writeText(detail.secret).catch(() => undefined)}>Copy</button>
          <button class="dismiss-secret-btn" @click=${this.dismissSecret}>Done</button>
        </div>
      </div>
    `;
  }

  private dismissSecret(): void {
    this._secretDismissed = true;
    if (this.createdSecret) {
      emitPagesEvent(this, AuthTopics.CREDENTIAL_SECRET_DISMISSED, {
        credentialId: this.createdSecret.credential.credentialId,
      });
    }
  }
}
