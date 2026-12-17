import { LitElement, html, css, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { emitPagesEvent } from '@casehubio/pages-data';
import type { ProviderConfig } from '../types/provider.js';
import { AuthTopics } from '../topics.js';

@customElement('pages-provider-admin')
export class PagesProviderAdmin extends LitElement {
  @property({ attribute: false }) providers: readonly ProviderConfig[] = [];

  @state() private _expandedProvider: string | null = null;
  @state() private _clientId = '';
  @state() private _clientSecret = '';
  @state() private _showSecret = false;

  static override styles = css`
    :host { display: block; font-family: var(--pages-font-family, system-ui); color: var(--pages-neutral-12, inherit); }
    h2 { font-size: 1.1rem; font-weight: 600; margin: 0 0 0.75rem; }
    .list { display: flex; flex-direction: column; gap: 0.5rem; }
    .admin-row {
      padding: 0.75rem 1rem;
      border: 1px solid var(--pages-neutral-4, rgba(0,0,0,0.1));
      border-radius: var(--pages-radius-2, 6px);
      font-size: 0.875rem;
    }
    .row-header { display: flex; align-items: center; gap: 0.75rem; }
    .provider-name { font-weight: 600; flex: 1; }
    .config-status {
      display: inline-block; padding: 0.125rem 0.5rem;
      border-radius: var(--pages-radius-1, 4px); font-size: 0.75rem; font-weight: 500;
    }
    .config-status.configured {
      background: var(--pages-success-3, rgba(40,167,69,0.15));
      color: var(--pages-success-11, #155724);
    }
    .config-status.not-configured {
      background: var(--pages-neutral-3, rgba(108,117,125,0.15));
      color: var(--pages-neutral-11, #495057);
    }
    .configure-btn {
      padding: 0.375rem 0.75rem;
      border: 1px solid var(--pages-neutral-6, rgba(0,0,0,0.15));
      border-radius: var(--pages-radius-2, 6px);
      background: var(--pages-neutral-1, rgba(255,255,255,0.9));
      color: inherit; cursor: pointer; font-size: 0.8125rem; font-family: inherit;
    }
    .configure-btn:hover { background: var(--pages-neutral-3, rgba(0,0,0,0.05)); }
    .config-form {
      margin-top: 0.75rem; padding-top: 0.75rem;
      border-top: 1px solid var(--pages-neutral-4, rgba(0,0,0,0.1));
    }
    .config-form label {
      display: block; margin-bottom: 0.25rem;
      font-weight: 500; font-size: 0.75rem; color: var(--pages-neutral-9, #888);
    }
    .config-form input {
      width: 100%; box-sizing: border-box;
      padding: 0.375rem 0.5rem; margin-bottom: 0.5rem;
      border: 1px solid var(--pages-neutral-5, rgba(0,0,0,0.12));
      border-radius: var(--pages-radius-1, 4px);
      font-family: inherit; font-size: 0.8125rem;
      background: var(--pages-neutral-1, rgba(255,255,255,0.9)); color: inherit;
    }
    .form-actions { display: flex; gap: 0.5rem; margin-top: 0.5rem; }
    .secret-label { display: flex; align-items: center; gap: 0.5rem; }
    .show-secret-btn {
      padding: 0.125rem 0.375rem; font-size: 0.6875rem;
      border: 1px solid var(--pages-neutral-6, rgba(0,0,0,0.15));
      border-radius: var(--pages-radius-1, 4px);
      background: var(--pages-neutral-1, rgba(255,255,255,0.9));
      color: inherit; cursor: pointer; font-family: inherit;
    }
    .show-secret-btn:hover { background: var(--pages-neutral-3, rgba(0,0,0,0.05)); }
    .save-config-btn, .cancel-config-btn {
      padding: 0.375rem 0.75rem;
      border: 1px solid var(--pages-neutral-6, rgba(0,0,0,0.15));
      border-radius: var(--pages-radius-2, 6px);
      background: var(--pages-neutral-1, rgba(255,255,255,0.9));
      color: inherit; cursor: pointer; font-size: 0.8125rem; font-family: inherit;
    }
    .save-config-btn:hover, .cancel-config-btn:hover { background: var(--pages-neutral-3, rgba(0,0,0,0.05)); }
  `;

  override connectedCallback(): void {
    super.connectedCallback();
    this.setAttribute('role', 'region');
    this.setAttribute('aria-label', 'Provider administration');
  }

  override render() {
    const oauthProviders = this.providers.filter(p => p.type !== 'webauthn');

    return html`
      <h2>Provider Configuration</h2>
      <div class="list">
        ${oauthProviders.map(p => this.renderAdminRow(p))}
      </div>
    `;
  }

  private renderAdminRow(provider: ProviderConfig) {
    const isConfigured = provider.configured !== false;
    const isExpanded = this._expandedProvider === provider.providerId;

    return html`
      <div class="admin-row">
        <div class="row-header">
          <span class="provider-name">${provider.displayName}</span>
          <span class="config-status ${isConfigured ? 'configured' : 'not-configured'}">
            ${isConfigured ? 'Configured' : 'Not configured'}
          </span>
          <button class="configure-btn" @click=${() => this.toggleConfig(provider.providerId)}>
            ${isExpanded ? 'Close' : 'Configure'}
          </button>
        </div>
        ${isExpanded ? this.renderConfigForm(provider) : nothing}
      </div>
    `;
  }

  private renderConfigForm(provider: ProviderConfig) {
    return html`
      <div class="config-form">
        ${provider.setupInfo?.redirectUri ? html`
          <label>Redirect URI</label>
          <input type="text" readonly .value=${provider.setupInfo.redirectUri}
                 @click=${(e: Event) => (e.target as HTMLInputElement).select()} />
        ` : nothing}
        <label for="admin-client-id">Client ID</label>
        <input type="text" id="admin-client-id" placeholder="Paste client ID"
               .value=${this._clientId} @input=${(e: Event) => { this._clientId = (e.target as HTMLInputElement).value; }} />
        <div class="secret-label">
          <label for="admin-client-secret">Client Secret</label>
          ${provider.credentials?.clientSecret ? html`
            <button class="show-secret-btn" @click=${() => { this._showSecret = !this._showSecret; }}>
              ${this._showSecret ? 'Hide' : 'Show'}
            </button>
          ` : nothing}
        </div>
        <input type=${this._showSecret ? 'text' : 'password'} id="admin-client-secret"
               placeholder=${provider.credentials?.clientSecret ? '••••••••  (unchanged if empty)' : 'Paste client secret'}
               .value=${this._showSecret && provider.credentials?.clientSecret ? provider.credentials.clientSecret : this._clientSecret}
               @input=${(e: Event) => { this._clientSecret = (e.target as HTMLInputElement).value; }} />
        <div class="form-actions">
          <button class="save-config-btn" @click=${() => this.saveConfig(provider)}>Save</button>
          <button class="cancel-config-btn" @click=${() => this.toggleConfig(null)}>Cancel</button>
        </div>
      </div>
    `;
  }

  private toggleConfig(providerId: string | null): void {
    if (this._expandedProvider === providerId) {
      this._expandedProvider = null;
    } else {
      this._expandedProvider = providerId;
      const provider = this.providers.find(p => p.providerId === providerId);
      this._clientId = provider?.credentials?.clientId ?? '';
      this._clientSecret = '';
      this._showSecret = false;
    }
  }

  private saveConfig(provider: ProviderConfig): void {
    if (!this._clientId) return;
    emitPagesEvent(this, AuthTopics.PROVIDER_CONFIGURE, {
      provider: provider.providerId,
      clientId: this._clientId,
      clientSecret: this._clientSecret,
    });
    this._expandedProvider = null;
    this._clientId = '';
    this._clientSecret = '';
  }
}
