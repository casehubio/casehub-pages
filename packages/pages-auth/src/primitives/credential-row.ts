import { LitElement, html, css, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { emitPagesEvent } from '@casehubio/pages-data';
import type { CredentialRecord, CredentialType, CredentialState } from '../types/credential-record.js';
import type { ProviderCredential } from '../types/provider-credential.js';
import type { ServiceConnection } from '../types/connection.js';
import { AuthTopics } from '../topics.js';

const TYPE_LABELS: Record<CredentialType, string> = {
  API_KEY: 'API_KEY',
  BOT_TOKEN: 'BOT_TOKEN',
  PAT: 'PAT',
};

const STATE_STYLES: Record<CredentialState, { bg: string; fg: string }> = {
  ACTIVE: { bg: 'var(--pages-success-3, rgba(40,167,69,0.15))', fg: 'var(--pages-success-11, #155724)' },
  GRACE_PERIOD: { bg: 'var(--pages-warning-3, rgba(255,193,7,0.15))', fg: 'var(--pages-warning-11, #856404)' },
  REVOKED: { bg: 'var(--pages-danger-3, rgba(198,40,40,0.1))', fg: 'var(--pages-danger-11, #c62828)' },
};

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString();
}

@customElement('pages-credential-row')
export class PagesCredentialRow extends LitElement {
  @property({ attribute: false }) credential: CredentialRecord | null = null;
  @property({ attribute: false }) entry: ProviderCredential | null = null;
  @property({ type: Boolean }) loading = false;
  @property() error: string | null = null;

  static override styles = css`
    :host {
      display: flex; align-items: center; gap: 0.75rem;
      padding: 0.5rem 0.75rem;
      font-family: var(--pages-font-family, system-ui); font-size: 0.875rem;
      border-bottom: 1px solid var(--pages-neutral-4, rgba(0,0,0,0.1));
    }
    .name { font-weight: 500; flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .prefix, .date { color: var(--pages-neutral-9, #888); font-size: 0.8rem; white-space: nowrap; }
    .badge {
      display: inline-block; padding: 0.125rem 0.4rem;
      border-radius: var(--pages-radius-1, 4px); font-size: 0.72rem; font-weight: 600;
      white-space: nowrap; letter-spacing: 0.02em;
    }
    .grace-note { color: var(--pages-warning-11, #856404); font-size: 0.75rem; white-space: nowrap; }
    .rotate-btn, .revoke-btn {
      background: none; border-radius: var(--pages-radius-1, 4px);
      padding: 0.25rem 0.5rem; cursor: pointer; font-size: 0.8rem;
      font-family: inherit; white-space: nowrap;
    }
    .rotate-btn {
      border: 1px solid var(--pages-neutral-6, rgba(0,0,0,0.15));
      color: var(--pages-neutral-11, inherit);
    }
    .rotate-btn:hover:not(:disabled) { background: var(--pages-neutral-3, rgba(0,0,0,0.05)); }
    .revoke-btn {
      border: 1px solid var(--pages-danger-7, #e57373);
      color: var(--pages-danger-11, #c62828);
    }
    .revoke-btn:hover:not(:disabled) { background: var(--pages-danger-3, rgba(198,40,40,0.1)); }
    .rotate-btn:disabled, .revoke-btn:disabled, .delete-btn:disabled { opacity: 0.5; cursor: not-allowed; }
    .delete-btn {
      background: none; border-radius: var(--pages-radius-1, 4px);
      padding: 0.25rem 0.5rem; cursor: pointer; font-size: 0.8rem;
      font-family: inherit; white-space: nowrap;
      border: 1px solid var(--pages-neutral-6, rgba(0,0,0,0.15));
      color: var(--pages-neutral-9, #888);
    }
    .delete-btn:hover:not(:disabled) { border-color: var(--pages-danger-7, #e57373); color: var(--pages-danger-11, #c62828); }
    .error { color: var(--pages-danger-11, #c62828); font-size: 0.75rem; }
    .action-btn {
      padding: 0.375rem 0.75rem;
      border: 1px solid var(--pages-neutral-6, rgba(0,0,0,0.15));
      border-radius: var(--pages-radius-2, 6px);
      background: var(--pages-neutral-1, rgba(255,255,255,0.9));
      color: inherit; cursor: pointer;
      font-size: 0.8125rem; font-family: inherit; flex-shrink: 0;
    }
    .action-btn:hover:not(:disabled) { background: var(--pages-neutral-3, rgba(0,0,0,0.05)); }
    .action-btn:disabled { opacity: 0.6; cursor: not-allowed; }
  `;

  override connectedCallback(): void {
    super.connectedCallback();
    this.setAttribute('role', 'listitem');
    this.updateAriaLabel();
  }

  override updated(): void {
    this.updateAriaLabel();
  }

  private updateAriaLabel(): void {
    if (this.entry) {
      if (this.entry.kind === 'oauth') {
        const oauthName = !this.entry.connection.name || this.entry.connection.name === 'default'
          ? this.entry.providerId
          : this.entry.connection.name;
        this.setAttribute('aria-label', `OAuth: ${oauthName}`);
      } else {
        this.setAttribute('aria-label', `${TYPE_LABELS[this.entry.credential.credentialType]}: ${this.entry.credential.name}`);
      }
    } else if (this.credential) {
      this.setAttribute('aria-label', `${TYPE_LABELS[this.credential.credentialType]}: ${this.credential.name}`);
    } else {
      this.removeAttribute('aria-label');
    }
  }

  override render() {
    if (this.entry) return this.renderEntry(this.entry);
    if (this.credential) return this.renderGenerated(this.credential);
    return nothing;
  }

  private renderEntry(entry: ProviderCredential) {
    switch (entry.kind) {
      case 'oauth': return this.renderOAuth(entry.connection);
      case 'generated': return this.renderGenerated(entry.credential);
    }
  }

  private renderOAuth(conn: ServiceConnection) {
    const providerId = this.entry?.kind === 'oauth' ? this.entry.providerId : conn.provider;
    const displayName = !conn.name || conn.name === 'default' ? providerId : conn.name;
    const statusLabel = { CONNECTED: 'Connected', PARTIAL: 'Partial', DISCONNECTED: 'Disconnected' }[conn.status];
    const actionLabel = { CONNECTED: 'Disconnect', PARTIAL: 'Grant Access', DISCONNECTED: 'Connect' }[conn.status];
    const badgeStyle = {
      CONNECTED: { bg: 'var(--pages-success-3, rgba(40,167,69,0.15))', fg: 'var(--pages-success-11, #155724)' },
      PARTIAL: { bg: 'var(--pages-warning-3, rgba(255,193,7,0.15))', fg: 'var(--pages-warning-11, #856404)' },
      DISCONNECTED: { bg: 'var(--pages-neutral-3, rgba(108,117,125,0.15))', fg: 'var(--pages-neutral-11, #495057)' },
    }[conn.status];

    return html`
      <span class="name">${displayName}</span>
      <span class="badge" style="background:${badgeStyle?.bg};color:${badgeStyle?.fg}">${statusLabel}</span>
      ${conn.connectedAt ? html`<span class="date">${formatDate(conn.connectedAt)}</span>` : nothing}
      <button class="action-btn" ?disabled=${this.loading} @click=${() => this.handleOAuthAction(conn)}>
        ${actionLabel}
      </button>
      <button class="delete-btn" ?disabled=${this.loading} aria-label="Delete OAuth credential" @click=${() => this.handleDeleteOAuth(conn)}>Delete</button>
      ${this.error ? html`<span class="error" role="alert">${this.error}</span>` : nothing}
    `;
  }

  private renderGenerated(c: CredentialRecord) {
    const stateStyle = STATE_STYLES[c.credentialState];
    const isActive = c.credentialState === 'ACTIVE';
    const isGrace = c.credentialState === 'GRACE_PERIOD';

    return html`
      <span class="name">${c.name}</span>
      <span class="prefix">${c.prefix}</span>
      <span class="badge" style="background:var(--pages-neutral-3,rgba(0,0,0,0.05));color:var(--pages-neutral-11,inherit)">
        ${TYPE_LABELS[c.credentialType]}
      </span>
      <span class="badge" style="background:${stateStyle.bg};color:${stateStyle.fg}">
        ${c.credentialState}
      </span>
      <span class="date">${formatDate(c.createdAt)}</span>
      ${c.expiresAt ? html`<span class="date">Exp ${formatDate(c.expiresAt)}</span>` : nothing}
      ${isGrace && c.graceExpiresAt
        ? html`<span class="grace-note">Grace until ${formatDate(c.graceExpiresAt)}</span>`
        : nothing}
      ${isActive ? html`<button class="rotate-btn" ?disabled=${this.loading} aria-label="Rotate ${c.name}" @click=${this.handleRotate}>Rotate</button>` : nothing}
      ${(isActive || isGrace) ? html`<button class="revoke-btn" ?disabled=${this.loading} aria-label="Revoke ${c.name}" @click=${this.handleRevoke}>Revoke</button>` : nothing}
      <button class="delete-btn" ?disabled=${this.loading} aria-label="Delete ${c.name}" @click=${this.handleDelete}>Delete</button>
      ${this.error ? html`<span class="error" role="alert">${this.error}</span>` : nothing}
    `;
  }

  private handleOAuthAction(conn: ServiceConnection): void {
    const { status, provider, name: connectionName } = conn;
    switch (status) {
      case 'CONNECTED':
        emitPagesEvent(this, AuthTopics.DISCONNECT, { provider, connectionName });
        break;
      case 'PARTIAL':
        emitPagesEvent(this, AuthTopics.CONSENT, { provider, connectionName, missingScopes: [...conn.missingScopes] });
        break;
      case 'DISCONNECTED':
        emitPagesEvent(this, AuthTopics.CONNECT, { provider, connectionName });
        break;
    }
  }

  private resolveGenerated(): CredentialRecord | null {
    if (this.entry?.kind === 'generated') return this.entry.credential;
    return this.credential;
  }

  private handleRotate(): void {
    const c = this.resolveGenerated();
    if (c) emitPagesEvent(this, AuthTopics.CREDENTIAL_ROTATE, { credentialId: c.credentialId });
  }

  private handleRevoke(): void {
    const c = this.resolveGenerated();
    if (c) emitPagesEvent(this, AuthTopics.CREDENTIAL_REVOKE, { credentialId: c.credentialId });
  }

  private handleDelete(): void {
    const c = this.resolveGenerated();
    if (c) emitPagesEvent(this, AuthTopics.CREDENTIAL_DELETE, { credentialId: c.credentialId });
  }

  private handleDeleteOAuth(conn: ServiceConnection): void {
    emitPagesEvent(this, AuthTopics.CREDENTIAL_DELETE, { provider: conn.provider, kind: 'oauth', connectionName: conn.name });
  }
}
