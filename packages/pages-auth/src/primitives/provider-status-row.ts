import { LitElement, html, css, nothing, type PropertyValues } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';
import { emitPagesEvent } from '@casehubio/pages-data';
import type { ServiceConnection } from '../types/connection.js';
import type { ProviderBrand } from '../types/brand.js';
import type { ProviderConfig } from '../types/provider.js';
import type { ProviderRow } from '../types/provider-credential.js';
import { defaultBrandRegistry } from '../controllers/provider-brand-registry.js';
import { AuthTopics } from '../topics.js';
import { repeat } from 'lit/directives/repeat.js';
import './scope-list.js';
import './credential-row.js';

const STATUS_LABELS: Record<string, string> = {
  CONNECTED: 'Connected',
  PARTIAL: 'Partial',
  DISCONNECTED: 'Disconnected',
};

const STATUS_BADGE_STYLES: Record<string, { bg: string; fg: string }> = {
  CONNECTED: { bg: 'var(--pages-success-3, rgba(40,167,69,0.15))', fg: 'var(--pages-success-11, #155724)' },
  PARTIAL: { bg: 'var(--pages-warning-3, rgba(255,193,7,0.15))', fg: 'var(--pages-warning-11, #856404)' },
  DISCONNECTED: { bg: 'var(--pages-neutral-3, rgba(108,117,125,0.15))', fg: 'var(--pages-neutral-11, #495057)' },
};

const ACTION_LABELS: Record<string, string> = {
  CONNECTED: 'Disconnect',
  PARTIAL: 'Grant Access',
  DISCONNECTED: 'Connect',
};

@customElement('pages-provider-status-row')
export class PagesProviderStatusRow extends LitElement {
  @property({ attribute: false }) connection!: ServiceConnection;
  @property({ attribute: false }) brand: ProviderBrand | null = null;
  @property({ attribute: false }) providerConfig: ProviderConfig | null = null;
  @property({ attribute: false }) providerRow: ProviderRow | null = null;
  @property({ type: Boolean }) loading = false;
  @property() error: string | null = null;
  @property({ type: Boolean }) showSetup = false;

  @state() private _showAddPanel = false;
  @state() private _addMethod: 'oauth' | 'paste' | null = null;
  @state() private _showOAuthNameInput = false;
  @state() private _oauthName = '';
  @state() private _pasteName = '';
  @state() private _pasteSecret = '';
  @state() private _pasteType: 'API_KEY' | 'BOT_TOKEN' | 'PAT' = 'API_KEY';
  @state() private _pasteExpiry = '';

  private get resolvedBrand(): ProviderBrand | null {
    return this.brand ?? (this.connection ? defaultBrandRegistry.get(this.connection.provider) : null);
  }

  static override styles = css`
    :host {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.75rem;
      padding: 0.75rem 1rem;
      border: 1px solid var(--pages-neutral-4, rgba(0,0,0,0.1));
      border-radius: var(--pages-radius-2, 6px);
      font-family: var(--pages-font-family, system-ui);
      font-size: 0.875rem;
      position: relative;
    }
    .icon { display: flex; align-items: center; flex-shrink: 0; }
    .info { flex: 1; min-width: 0; }
    .provider-name { font-weight: 600; }
    .status-badge {
      display: inline-block;
      padding: 0.125rem 0.5rem;
      border-radius: var(--pages-radius-1, 4px);
      font-size: 0.75rem;
      font-weight: 500;
      margin-left: 0.5rem;
    }
    .scopes { margin-top: 0.25rem; }
    .action-btn {
      padding: 0.375rem 0.75rem;
      border: 1px solid var(--pages-neutral-6, rgba(0,0,0,0.15));
      border-radius: var(--pages-radius-2, 6px);
      background: var(--pages-neutral-1, rgba(255,255,255,0.9));
      color: inherit;
      cursor: pointer;
      font-size: 0.8125rem;
      font-family: inherit;
      flex-shrink: 0;
    }
    .action-btn:hover:not(:disabled) { background: var(--pages-neutral-3, rgba(0,0,0,0.05)); }
    .action-btn:disabled { opacity: 0.6; cursor: not-allowed; }
    .loading-overlay {
      position: absolute; inset: 0;
      display: flex; align-items: center; justify-content: center;
      background: color-mix(in srgb, var(--pages-neutral-1, #fff) 60%, transparent);
      border-radius: inherit;
    }
    .spinner {
      width: 20px; height: 20px;
      border: 2px solid var(--pages-neutral-6, #ccc);
      border-top-color: var(--pages-primary, #3b82f6);
      border-radius: 50%;
      animation: spin 0.6s linear infinite;
    }
    @keyframes spin { to { transform: rotate(360deg); } }
    .error-msg { color: var(--pages-danger-11, #721c24); font-size: 0.75rem; margin-top: 0.25rem; }
    .setup-panel {
      flex-basis: 100%;
      padding: 0.75rem;
      margin-top: 0.25rem;
      border-top: 1px solid var(--pages-neutral-4, rgba(0,0,0,0.1));
      font-size: 0.8125rem;
    }
    .setup-panel p { margin: 0 0 0.5rem; color: var(--pages-neutral-10, #666); }
    .setup-panel a { color: var(--pages-primary, #3b82f6); }
    .setup-panel label { display: block; margin-bottom: 0.25rem; font-weight: 500; font-size: 0.75rem; color: var(--pages-neutral-9, #888); }
    .setup-panel input {
      width: 100%; box-sizing: border-box;
      padding: 0.375rem 0.5rem; margin-bottom: 0.5rem;
      border: 1px solid var(--pages-neutral-5, rgba(0,0,0,0.12));
      border-radius: var(--pages-radius-1, 4px);
      font-family: inherit; font-size: 0.8125rem;
      background: var(--pages-neutral-1, rgba(255,255,255,0.9));
      color: inherit;
    }
    .setup-panel .redirect-uri {
      padding: 0.375rem 0.5rem; margin-bottom: 0.5rem;
      background: var(--pages-neutral-2, rgba(0,0,0,0.03));
      border-radius: var(--pages-radius-1, 4px);
      font-family: monospace; font-size: 0.75rem;
      word-break: break-all; cursor: pointer;
    }
    .setup-panel .redirect-uri:hover { background: var(--pages-neutral-3, rgba(0,0,0,0.05)); }
    .field-row { display: flex; gap: 0.25rem; margin-bottom: 0.5rem; }
    .field-row input { flex: 1; margin-bottom: 0; }
    .copy-btn {
      padding: 0.375rem 0.5rem; border: 1px solid var(--pages-neutral-5, rgba(0,0,0,0.12));
      border-radius: var(--pages-radius-1, 4px); background: var(--pages-neutral-1, rgba(255,255,255,0.9));
      color: inherit; cursor: pointer; font-size: 0.75rem; flex-shrink: 0;
    }
    .copy-btn:hover { background: var(--pages-neutral-3, rgba(0,0,0,0.05)); }
    .setup-actions { display: flex; gap: 0.5rem; margin-top: 0.5rem; }
    .credential-list { display: flex; flex-direction: column; gap: 0.25rem; flex-basis: 100%; }
    .add-btn {
      padding: 0.25rem 0.5rem;
      border: 1px dashed var(--pages-neutral-6, rgba(0,0,0,0.15));
      border-radius: var(--pages-radius-1, 4px);
      background: none; color: var(--pages-accent-9, #0d6efd);
      cursor: pointer; font-size: 0.8rem; font-family: inherit; flex-shrink: 0;
    }
    .add-btn:hover { background: var(--pages-neutral-3, rgba(0,0,0,0.05)); }
    .method-btn {
      padding: 0.375rem 0.75rem;
      border: 1px solid var(--pages-neutral-6, rgba(0,0,0,0.15));
      border-radius: var(--pages-radius-2, 6px);
      background: var(--pages-neutral-1, rgba(255,255,255,0.9));
      color: inherit; cursor: pointer; font-size: 0.8125rem; font-family: inherit;
    }
    .method-btn:hover { background: var(--pages-neutral-3, rgba(0,0,0,0.05)); }
    .paste-form { display: flex; flex-direction: column; gap: 0.375rem; margin-top: 0.5rem; }
    .paste-form label { font-size: 0.75rem; color: var(--pages-neutral-9, #888); font-weight: 500; }
    .paste-form input, .paste-form select {
      padding: 0.3rem 0.5rem; font-size: 0.8125rem; font-family: inherit;
      border: 1px solid var(--pages-neutral-6, rgba(0,0,0,0.15));
      border-radius: var(--pages-radius-1, 4px);
      background: var(--pages-neutral-1, #fff); color: var(--pages-neutral-12, inherit);
    }
    .paste-actions { display: flex; gap: 0.5rem; margin-top: 0.25rem; }
  `;

  override connectedCallback(): void {
    super.connectedCallback();
    this.updateAriaLabel();
  }

  override updated(changed: PropertyValues): void {
    if (changed.has('connection') || changed.has('providerConfig') || changed.has('providerRow')) {
      this.updateAriaLabel();
    }
  }

  private updateAriaLabel(): void {
    if (this.providerRow) {
      this.setAttribute('aria-label', `${this.providerRow.displayName} credentials`);
      return;
    }
    if (!this.connection) return;
    const brand = this.resolvedBrand;
    const name = this.providerConfig?.displayName ?? brand?.displayName ?? this.connection.provider;
    const status = STATUS_LABELS[this.connection.status] ?? this.connection.status;
    this.setAttribute('aria-label', `${name} — ${status}`);
  }

  private get configured(): boolean {
    return this.providerConfig?.configured !== false;
  }

  private get setupInfo(): { consoleUrl?: string; consoleLabel?: string; redirectUri?: string; instructions?: string } | null {
    return this.providerConfig?.setupInfo ?? null;
  }

  private get credentialHint(): { clientId?: string; clientSecret?: string; redirectUri?: string } | null {
    return this.providerConfig?.credentials ?? null;
  }

  override render() {
    if (this.providerRow) return this.renderUnified(this.providerRow);
    if (!this.connection) return nothing;

    const brand = this.resolvedBrand;
    const name = this.providerConfig?.displayName ?? brand?.displayName ?? this.connection.provider;
    const status = this.connection.status;
    const badgeStyle = STATUS_BADGE_STYLES[status];
    const hasScopes = this.connection.grantedScopes.length > 0 || this.connection.missingScopes.length > 0;
    const needsSetup = !this.configured && status === 'DISCONNECTED';

    return html`
      ${brand?.icon ? html`<span class="icon">${unsafeHTML(brand.icon)}</span>` : nothing}
      <div class="info">
        <span class="provider-name">${name}</span>
        <span class="status-badge" style="background:${badgeStyle?.bg};color:${badgeStyle?.fg}">
          ${needsSetup ? 'Not configured' : STATUS_LABELS[status]}
        </span>
        ${hasScopes ? html`
          <div class="scopes">
            <pages-scope-list
              .grantedScopes=${this.connection.grantedScopes}
              .missingScopes=${this.connection.missingScopes}>
            </pages-scope-list>
          </div>
        ` : nothing}
        ${this.error ? html`<div class="error-msg" role="alert">${this.error}</div>` : nothing}
      </div>
      ${needsSetup
        ? html`<button class="action-btn" @click=${this.toggleSetup}>Configure</button>`
        : html`
          <button class="action-btn" ?disabled=${this.loading} @click=${this.handleAction}>
            ${ACTION_LABELS[status]}
          </button>
          <button class="action-btn" @click=${this.toggleSetup} title="Settings"
                  style="padding:0.375rem 0.5rem;font-size:0.75rem">⚙</button>`
      }
      ${this.showSetup ? this.renderSetupPanel() : nothing}
      ${this.loading ? html`<div class="loading-overlay"><span class="spinner"></span></div>` : nothing}
    `;
  }

  @state() private showSecret = false;

  private renderSetupPanel() {
    const info = this.setupInfo;
    const creds = this.credentialHint;
    return html`
      <div class="setup-panel">
        ${info?.instructions ? html`<p>${info.instructions}</p>` : nothing}
        ${info?.consoleUrl ? html`<p><a href=${info.consoleUrl} target="_blank">${info.consoleLabel ?? 'Developer Console'} ↗</a></p>` : nothing}
        ${info?.redirectUri ? html`
          <label>Redirect URI (copy this)</label>
          <div class="redirect-uri" @click=${this.copyRedirectUri} title="Click to copy">${info.redirectUri}</div>
        ` : nothing}
        <label>Client ID</label>
        <div class="field-row">
          <input type="text" id="client-id" placeholder="Paste client ID"
                 .value=${creds?.clientId ?? ''} />
          ${creds?.clientId ? html`<button class="copy-btn" @click=${() => this.copyField('client-id')} title="Copy">⧉</button>` : nothing}
        </div>
        <label>Client Secret
          ${creds?.clientSecret ? html`<button class="action-btn" @click=${() => { this.showSecret = !this.showSecret; }}
            style="padding:0.125rem 0.375rem;font-size:0.6875rem;margin-left:0.5rem">
            ${this.showSecret ? 'Hide' : 'Show'}</button>` : nothing}
        </label>
        <div class="field-row">
          <input type=${this.showSecret ? 'text' : 'password'} id="client-secret"
                 placeholder=${creds?.clientSecret ? '••••••••  (unchanged if empty)' : 'Paste client secret'}
                 .value=${this.showSecret && creds?.clientSecret ? creds.clientSecret : ''} />
          ${creds?.clientSecret ? html`<button class="copy-btn" @click=${() => this.copyField('client-secret')} title="Copy">⧉</button>` : nothing}
        </div>
        <div class="setup-actions">
          <button class="action-btn" @click=${this.saveConfig}>Save</button>
          <button class="action-btn" @click=${this.toggleSetup}>Cancel</button>
        </div>
      </div>
    `;
  }

  private renderUnified(row: ProviderRow) {
    const brand = defaultBrandRegistry.get(row.providerId);
    const isOAuthProvider = row.config?.type === 'oauth';
    const oauthConfigured = isOAuthProvider && row.config?.configured !== false;
    return html`
      ${brand?.icon ? html`<span class="icon">${unsafeHTML(brand.icon)}</span>` : nothing}
      <div class="info">
        <span class="provider-name">${row.displayName}</span>
      </div>
      ${oauthConfigured ? html`
        <button class="add-btn" @click=${() => this.handleAddOAuth(row)}>+ OAuth</button>
      ` : nothing}
      <button class="add-btn" @click=${() => {
        this._addMethod = 'paste';
        this._showAddPanel = !this._showAddPanel;
      }}>+ Token</button>
      ${this._showOAuthNameInput ? html`
        <div class="paste-form">
          <label>Connection Name</label>
          <input type="text" class="oauth-name-input" placeholder="e.g. Work, Personal"
                 .value=${this._oauthName}
                 @input=${(e: Event) => { this._oauthName = (e.target as HTMLInputElement).value; }} />
          <div class="paste-actions">
            <button class="method-btn oauth-save-btn"
                    ?disabled=${!this._oauthName.trim()}
                    @click=${() => this.submitOAuthWithName(row)}>Connect</button>
            <button class="method-btn"
                    @click=${() => { this._showOAuthNameInput = false; }}>Cancel</button>
          </div>
        </div>
      ` : nothing}
      ${row.credentials.length > 0 ? html`
        <div class="credential-list">
          ${repeat(row.credentials, (c, i) => `${row.providerId}-${i}`, c => html`
            <pages-credential-row .entry=${c}></pages-credential-row>
          `)}
        </div>
      ` : nothing}
      ${this._showAddPanel ? this.renderPasteForm(row) : nothing}
    `;
  }

  private renderPasteForm(row: ProviderRow) {
    const canSave = this._pasteSecret.trim().length > 0;
    return html`
      <div class="paste-form">
        <label>Type</label>
        <select @change=${(e: Event) => { this._pasteType = (e.target as HTMLSelectElement).value as typeof this._pasteType; }}>
          <option value="API_KEY">API_KEY</option>
          <option value="BOT_TOKEN">BOT_TOKEN</option>
          <option value="PAT">PAT</option>
        </select>
        <label>Name</label>
        <input type="text" class="paste-name" placeholder="e.g. CI Pipeline Key"
               .value=${this._pasteName} @input=${(e: Event) => { this._pasteName = (e.target as HTMLInputElement).value; }} />
        <label>Secret</label>
        <input type="password" class="paste-secret" placeholder="Paste your key here" autocomplete="new-password"
               .value=${this._pasteSecret} @input=${(e: Event) => { this._pasteSecret = (e.target as HTMLInputElement).value; }} />
        <label>Expires</label>
        <input type="date" .value=${this._pasteExpiry} @input=${(e: Event) => { this._pasteExpiry = (e.target as HTMLInputElement).value; }} />
        <div class="paste-actions">
          <button class="method-btn" ?disabled=${!canSave} @click=${() => this.submitPaste(row)}>Save</button>
          <button class="method-btn" @click=${() => { this._addMethod = null; this._showAddPanel = false; }}>Cancel</button>
        </div>
      </div>
    `;
  }

  private submitPaste(row: ProviderRow): void {
    if (!this._pasteSecret.trim()) return;
    emitPagesEvent(this, AuthTopics.CREDENTIAL_PASTE_REQUEST, {
      providerId: row.providerId,
      name: this._pasteName.trim(),
      credentialType: this._pasteType,
      secret: this._pasteSecret,
      expiresAt: this._pasteExpiry || null,
    });
    this._showAddPanel = false;
    this._addMethod = null;
    this._pasteName = '';
    this._pasteSecret = '';
    this._pasteExpiry = '';
    this._pasteType = 'API_KEY';
  }

  private handleAddOAuth(row: ProviderRow): void {
    const hasExistingOAuth = row.credentials.some(c => c.kind === 'oauth');
    if (hasExistingOAuth) {
      this._showOAuthNameInput = true;
      this._oauthName = '';
    } else {
      emitPagesEvent(this, AuthTopics.CONNECT, { provider: row.providerId });
    }
  }

  private submitOAuthWithName(row: ProviderRow): void {
    const name = this._oauthName.trim();
    if (!name) return;
    emitPagesEvent(this, AuthTopics.CONNECT, { provider: row.providerId, connectionName: name });
    this._showOAuthNameInput = false;
    this._oauthName = '';
  }

  private toggleSetup(): void {
    this.showSetup = !this.showSetup;
  }

  private copyRedirectUri(): void {
    const uri = this.setupInfo?.redirectUri;
    if (uri) void navigator.clipboard.writeText(uri);
  }

  private copyField(id: string): void {
    const input = this.shadowRoot?.getElementById(id) as HTMLInputElement | null;
    const creds = this.credentialHint;
    const value = id === 'client-secret' && creds?.clientSecret
      ? creds.clientSecret
      : input?.value;
    if (value) void navigator.clipboard.writeText(value);
  }

  private saveConfig(): void {
    const clientId = (this.shadowRoot?.getElementById('client-id') as HTMLInputElement)?.value;
    const clientSecret = (this.shadowRoot?.getElementById('client-secret') as HTMLInputElement)?.value;
    if (!clientId) return;
    this.showSetup = false;
    const fields: Record<string, string> = { 'client-id': clientId };
    if (clientSecret) fields['client-secret'] = clientSecret;
    emitPagesEvent(this, AuthTopics.PROVIDER_CONFIGURE, {
      provider: this.connection.provider, fields,
    });
  }

  private handleAction(): void {
    if (!this.connection) return;
    const { status, provider, missingScopes } = this.connection;
    switch (status) {
      case 'CONNECTED':
        emitPagesEvent(this, AuthTopics.DISCONNECT, { provider });
        break;
      case 'PARTIAL':
        emitPagesEvent(this, AuthTopics.CONSENT, { provider, missingScopes: [...missingScopes] });
        break;
      case 'DISCONNECTED':
        emitPagesEvent(this, AuthTopics.CONNECT, { provider });
        break;
    }
  }
}
