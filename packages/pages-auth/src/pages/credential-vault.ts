import { LitElement, html, css, nothing, type PropertyValues } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { emitPagesEvent } from '@casehubio/pages-data';
import type { CredentialRecord, CreatedCredentialDetail, CredentialType } from '../types/credential-record.js';
import { AuthTopics } from '../topics.js';
import '../primitives/credential-row.js';

@customElement('pages-credential-vault')
export class PagesCredentialVault extends LitElement {
  @property({ attribute: false }) credentials: readonly CredentialRecord[] = [];

  set staticCredentials(value: readonly CredentialRecord[]) {
    this.credentials = value;
  }
  @property({ attribute: false }) createdSecret: CreatedCredentialDetail | null = null;

  private _pendingNewCred: CredentialRecord | null = null;

  set newCredential(value: CredentialRecord | null) {
    this._pendingNewCred = value;
  }

  set newCredentialSecret(value: string | null) {
    if (value != null && this._pendingNewCred != null) {
      this.createdSecret = { credential: this._pendingNewCred, secret: value };
    } else if (value == null) {
      this.createdSecret = null;
    }
    this._pendingNewCred = null;
  }
  @property({ attribute: false }) loadingCredentialIds: ReadonlySet<string> = new Set();
  @property({ attribute: false }) errorsByCredentialId: ReadonlyMap<string, string> = new Map();
  @property({ type: Boolean }) loading = false;
  @property() error: string | null = null;

  @state() private _showForm = false;
  @state() private _newName = '';
  @state() private _newType: CredentialType = 'API_KEY';
  @state() private _newExpiry = '';
  @state() private _secretDismissed = false;

  static override styles = css`
    :host { display: block; font-family: var(--pages-font-family, system-ui); color: var(--pages-neutral-12, inherit); }
    h2 { font-size: 1.1rem; font-weight: 600; margin: 0 0 0.75rem; }
    .header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.75rem; }
    .list { display: flex; flex-direction: column; }
    .empty {
      padding: 1rem; text-align: center; color: var(--pages-neutral-9, #888);
      border: 1px dashed var(--pages-neutral-6, #dee2e6);
      border-radius: var(--pages-radius-2, 6px); font-size: 0.875rem;
    }
    .new-credential-btn {
      background: var(--pages-accent-9, #0d6efd); color: #fff;
      border: none; border-radius: var(--pages-radius-1, 4px);
      padding: 0.375rem 0.75rem; cursor: pointer; font-size: 0.875rem; font-family: inherit;
    }
    .new-credential-btn:hover { background: var(--pages-accent-10, #0b5ed7); }
    .create-form {
      display: flex; flex-direction: column; gap: 0.5rem;
      padding: 0.75rem; margin-bottom: 0.75rem;
      border: 1px solid var(--pages-neutral-6, rgba(0,0,0,0.15));
      border-radius: var(--pages-radius-2, 6px);
      background: var(--pages-neutral-2, rgba(0,0,0,0.02));
    }
    .form-row { display: flex; align-items: center; gap: 0.5rem; }
    .form-label { font-size: 0.8rem; color: var(--pages-neutral-9, #888); min-width: 60px; }
    .name-input, .type-select, .expiry-input {
      flex: 1; padding: 0.3rem 0.5rem; font-size: 0.875rem; font-family: inherit;
      border: 1px solid var(--pages-neutral-6, rgba(0,0,0,0.15));
      border-radius: var(--pages-radius-1, 4px);
      background: var(--pages-neutral-1, #fff); color: var(--pages-neutral-12, inherit);
    }
    .form-actions { display: flex; gap: 0.5rem; margin-top: 0.25rem; }
    .submit-btn {
      background: var(--pages-accent-9, #0d6efd); color: #fff;
      border: none; border-radius: var(--pages-radius-1, 4px);
      padding: 0.3rem 0.75rem; cursor: pointer; font-size: 0.875rem; font-family: inherit;
    }
    .submit-btn:disabled { opacity: 0.5; cursor: not-allowed; }
    .cancel-btn {
      background: none; border: 1px solid var(--pages-neutral-6, rgba(0,0,0,0.15));
      border-radius: var(--pages-radius-1, 4px);
      padding: 0.3rem 0.75rem; cursor: pointer; font-size: 0.875rem; font-family: inherit;
      color: var(--pages-neutral-11, inherit);
    }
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
    .copy-secret-btn {
      border: 1px solid var(--pages-neutral-6, rgba(0,0,0,0.15));
      color: var(--pages-neutral-11, inherit);
    }
    .dismiss-secret-btn {
      border: 1px solid var(--pages-success-7, rgba(40,167,69,0.3));
      color: var(--pages-success-11, #155724);
    }
    .error-msg { color: var(--pages-danger-11, #c62828); font-size: 0.875rem; padding: 0.5rem 0; }
    .loading-row { padding: 0.5rem; color: var(--pages-neutral-9, #888); font-size: 0.875rem; }
  `;

  override willUpdate(changed: PropertyValues): void {
    if (changed.has('createdSecret') && this.createdSecret) {
      this._secretDismissed = false;
    }
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this.setAttribute('role', 'region');
    this.setAttribute('aria-label', 'Credential Vault');
  }

  override render() {
    const showSecret = this.createdSecret && !this._secretDismissed;

    return html`
      <div class="header">
        <h2>Credentials</h2>
        ${!this._showForm
          ? html`<button class="new-credential-btn" @click=${this.openForm}>New credential</button>`
          : nothing}
      </div>

      ${this.error ? html`<div class="error-msg" role="alert">${this.error}</div>` : nothing}
      ${this.loading ? html`<div class="loading-row" aria-busy="true">Loading…</div>` : nothing}

      ${showSecret ? this.renderSecretPanel(this.createdSecret!) : nothing}
      ${this._showForm ? this.renderCreateForm() : nothing}

      ${this.credentials.length > 0
        ? html`
          <div class="list" role="list" aria-label="Credentials">
            ${this.credentials.map(c => html`<pages-credential-row
              .credential=${c}
              .loading=${this.loadingCredentialIds.has(c.credentialId)}
              .error=${this.errorsByCredentialId.get(c.credentialId) ?? null}
            ></pages-credential-row>`)}
          </div>`
        : !this.loading ? html`<div class="empty">No credentials yet.</div>` : nothing}
    `;
  }

  private renderCreateForm() {
    return html`
      <div class="create-form">
        <div class="form-row">
          <label class="form-label" for="cv-name-input">Name</label>
          <input id="cv-name-input" class="name-input" type="text" placeholder="e.g. CI Pipeline Key"
            .value=${this._newName} @input=${this.onNameInput} />
        </div>
        <div class="form-row">
          <label class="form-label" for="cv-type-select">Type</label>
          <select id="cv-type-select" class="type-select" @change=${this.onTypeChange}>
            <option value="API_KEY">API_KEY</option>
            <option value="BOT_TOKEN">BOT_TOKEN</option>
            <option value="PAT">PAT</option>
          </select>
        </div>
        <div class="form-row">
          <label class="form-label" for="cv-expiry-input">Expires</label>
          <input id="cv-expiry-input" class="expiry-input" type="date"
            .value=${this._newExpiry} @input=${this.onExpiryInput} />
        </div>
        <div class="form-actions">
          <button class="submit-btn" ?disabled=${!this._newName.trim()} @click=${this.handleSubmit}>Create</button>
          <button class="cancel-btn" @click=${this.closeForm}>Cancel</button>
        </div>
      </div>
    `;
  }

  private renderSecretPanel(detail: CreatedCredentialDetail) {
    return html`
      <div class="secret-panel">
        <span class="secret-title">Credential created: ${detail.credential.name}</span>
        <span class="secret-warning">Copy this value now — it will not be shown again.</span>
        <div class="secret-value">${detail.secret}</div>
        <div class="secret-actions">
          <button class="copy-secret-btn" @click=${() => this.copySecret(detail.secret)}>Copy</button>
          <button class="dismiss-secret-btn" @click=${this.dismissSecret}>Done</button>
        </div>
      </div>
    `;
  }

  private openForm(): void {
    this._showForm = true;
    this._newName = '';
    this._newType = 'API_KEY';
    this._newExpiry = '';
  }

  private closeForm(): void {
    this._showForm = false;
  }

  private onNameInput(e: Event): void {
    this._newName = (e.target as HTMLInputElement).value;
  }

  private onTypeChange(e: Event): void {
    this._newType = (e.target as HTMLSelectElement).value as CredentialType;
  }

  private onExpiryInput(e: Event): void {
    this._newExpiry = (e.target as HTMLInputElement).value;
  }

  private handleSubmit(): void {
    if (!this._newName.trim()) return;
    emitPagesEvent(this, AuthTopics.CREDENTIAL_CREATE_REQUEST, {
      name: this._newName.trim(),
      credentialType: this._newType,
      expiresAt: this._newExpiry || null,
    });
    this.closeForm();
  }

  private copySecret(secret: string): void {
    navigator.clipboard?.writeText(secret).catch(() => undefined);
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
