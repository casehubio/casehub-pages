import { LitElement, html, css, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { emitPagesEvent } from '@casehubio/pages-data';
import type { CredentialType } from '../types/credential-record.js';
import { AuthTopics } from '../topics.js';

export interface CredentialProvider {
  readonly key: string;
  readonly label: string;
}

@customElement('pages-credential-paste')
export class PagesCredentialPaste extends LitElement {
  @property({ attribute: false }) providers: readonly CredentialProvider[] = [];
  @property({ type: Boolean }) loading = false;
  @property() error: string | null = null;

  @state() private _providerKey = '';
  @state() private _providerCustom = false;
  @state() private _credentialType: CredentialType = 'API_KEY';
  @state() private _name = '';
  @state() private _secret = '';
  @state() private _expiresAt = '';
  @state() private _secretVisible = false;

  static override styles = css`
    :host { display: block; font-family: var(--pages-font-family, system-ui); color: var(--pages-neutral-12, inherit); }
    h3 { font-size: 1rem; font-weight: 600; margin: 0 0 0.75rem; }
    .form { display: flex; flex-direction: column; gap: 0.5rem; }
    .form-row { display: flex; align-items: center; gap: 0.5rem; }
    .form-label { font-size: 0.8rem; color: var(--pages-neutral-9, #888); min-width: 60px; }
    .provider-input, .provider-select, .type-select, .name-input, .secret-input, .expiry-input {
      flex: 1; padding: 0.3rem 0.5rem; font-size: 0.875rem; font-family: inherit;
      border: 1px solid var(--pages-neutral-6, rgba(0,0,0,0.15));
      border-radius: var(--pages-radius-1, 4px);
      background: var(--pages-neutral-1, #fff); color: var(--pages-neutral-12, inherit);
    }
    .secret-row { display: flex; align-items: center; gap: 0.5rem; }
    .secret-toggle {
      flex-shrink: 0; background: none; border: 1px solid var(--pages-neutral-6, rgba(0,0,0,0.15));
      border-radius: var(--pages-radius-1, 4px); padding: 0.3rem 0.5rem;
      cursor: pointer; font-size: 0.75rem; font-family: inherit; color: var(--pages-neutral-11, inherit);
    }
    .back-btn {
      flex-shrink: 0; background: none; border: none; padding: 0 0.25rem;
      cursor: pointer; font-size: 0.8rem; font-family: inherit;
      color: var(--pages-accent-9, #0d6efd); text-decoration: underline;
    }
    .back-btn:hover { color: var(--pages-accent-10, #0b5ed7); }
    .form-actions { display: flex; gap: 0.5rem; margin-top: 0.25rem; }
    .submit-btn {
      background: var(--pages-accent-9, #0d6efd); color: #fff;
      border: none; border-radius: var(--pages-radius-1, 4px);
      padding: 0.3rem 0.75rem; cursor: pointer; font-size: 0.875rem; font-family: inherit;
    }
    .submit-btn:disabled { opacity: 0.5; cursor: not-allowed; }
    .error-msg { color: var(--pages-danger-11, #c62828); font-size: 0.875rem; padding: 0.5rem 0; }
    .loading-row { padding: 0.5rem; color: var(--pages-neutral-9, #888); font-size: 0.875rem; }
  `;

  override connectedCallback(): void {
    super.connectedCallback();
    this.setAttribute('role', 'region');
    this.setAttribute('aria-label', 'Paste credential');
  }

  override render() {
    const canSubmit = this._secret.trim().length > 0 && this._providerKey.trim().length > 0 && !this.loading;

    return html`
      <h3>Add credential</h3>

      ${this.error ? html`<div class="error-msg" role="alert">${this.error}</div>` : nothing}
      ${this.loading ? html`<div class="loading-row" aria-busy="true">Saving…</div>` : nothing}

      <div class="form">
        <div class="form-row">
          <label class="form-label" for="cp-provider">Provider</label>
          ${this._renderProviderField()}
        </div>

        <div class="form-row">
          <label class="form-label" for="cp-type">Type</label>
          <select id="cp-type" class="type-select" @change=${this._onTypeChange}>
            <option value="API_KEY">API_KEY</option>
            <option value="BOT_TOKEN">BOT_TOKEN</option>
            <option value="PAT">PAT</option>
          </select>
        </div>

        <div class="form-row">
          <label class="form-label" for="cp-name">Name</label>
          <input id="cp-name" class="name-input" type="text" placeholder="e.g. CI Pipeline Key"
            .value=${this._name} @input=${this._onNameInput} />
        </div>

        <div class="form-row">
          <label class="form-label" for="cp-secret">Secret</label>
          <div class="secret-row">
            <input id="cp-secret" class="secret-input"
              type=${this._secretVisible ? 'text' : 'password'}
              placeholder="Paste your key here"
              autocomplete="new-password"
              .value=${this._secret} @input=${this._onSecretInput} />
            <button class="secret-toggle" type="button" @click=${this._toggleSecret}
              aria-label=${this._secretVisible ? 'Hide secret' : 'Show secret'}>
              ${this._secretVisible ? 'Hide' : 'Show'}
            </button>
          </div>
        </div>

        <div class="form-row">
          <label class="form-label" for="cp-expiry">Expires</label>
          <input id="cp-expiry" class="expiry-input" type="date"
            .value=${this._expiresAt} @input=${this._onExpiryInput} />
        </div>

        <div class="form-actions">
          <button class="submit-btn" ?disabled=${!canSubmit} @click=${this._handleSubmit}>
            ${this.loading ? 'Saving…' : 'Save credential'}
          </button>
        </div>
      </div>
    `;
  }

  private _renderProviderField() {
    if (this.providers.length > 0 && !this._providerCustom) {
      return html`
        <select id="cp-provider" class="provider-select" @change=${this._onProviderSelect}>
          <option value="">— select —</option>
          ${this.providers.map(p => html`<option value=${p.key}>${p.label}</option>`)}
          <option value="__other__">Other…</option>
        </select>
      `;
    }
    return html`
      <input id="cp-provider" class="provider-input" type="text" placeholder="e.g. github"
        .value=${this._providerKey} @input=${this._onProviderInput} />
      ${this.providers.length > 0
        ? html`<button class="back-btn" type="button" @click=${this._backToSelect}>← Back</button>`
        : nothing}
    `;
  }

  private _onProviderSelect(e: Event): void {
    const val = (e.target as HTMLSelectElement).value;
    if (val === '__other__') {
      this._providerCustom = true;
      this._providerKey = '';
      this._name = '';
      return;
    }
    this._providerKey = val;
    const provider = this.providers.find(p => p.key === val);
    if (provider) {
      this._name = provider.label;
    }
  }

  private _onProviderInput(e: Event): void {
    this._providerKey = (e.target as HTMLInputElement).value;
  }

  private _backToSelect(): void {
    this._providerCustom = false;
    this._providerKey = '';
    this._name = '';
    void this.updateComplete.then(() =>
      this.shadowRoot?.querySelector<HTMLSelectElement>('.provider-select')?.focus()
    );
  }

  private _onTypeChange(e: Event): void {
    this._credentialType = (e.target as HTMLSelectElement).value as CredentialType;
  }

  private _onNameInput(e: Event): void {
    this._name = (e.target as HTMLInputElement).value;
  }

  private _onSecretInput(e: Event): void {
    this._secret = (e.target as HTMLInputElement).value;
  }

  private _onExpiryInput(e: Event): void {
    this._expiresAt = (e.target as HTMLInputElement).value;
  }

  private _toggleSecret(): void {
    this._secretVisible = !this._secretVisible;
  }

  private _handleSubmit(): void {
    if (!this._secret.trim() || !this._providerKey.trim()) return;
    emitPagesEvent(this, AuthTopics.CREDENTIAL_PASTE_REQUEST, {
      providerKey: this._providerKey.trim(),
      name: this._name.trim(),
      credentialType: this._credentialType,
      secret: this._secret,
      expiresAt: this._expiresAt || null,
    });
    this._secret = '';
    this._secretVisible = false;
    this._name = '';
    this._expiresAt = '';
  }
}
