import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import type { UserProfile } from '../types/user-profile.js';
import type { ServiceConnection } from '../types/connection.js';
import type { WebAuthnCredential } from '../types/credential.js';
import type { StaticCredential } from '../types/static-credential.js';
import '../primitives/provider-status-row.js';
import '../primitives/passkey-row.js';
import '../primitives/passkey-register-button.js';
import '../primitives/static-credential-row.js';

const STATUS_BADGE_STYLES: Record<string, { bg: string; fg: string }> = {
  ACTIVE: { bg: 'var(--pages-success-3, rgba(40,167,69,0.15))', fg: 'var(--pages-success-11, #155724)' },
  SUSPENDED: { bg: 'var(--pages-danger-3, rgba(198,40,40,0.1))', fg: 'var(--pages-danger-11, #c62828)' },
  PENDING: { bg: 'var(--pages-warning-3, rgba(255,193,7,0.15))', fg: 'var(--pages-warning-11, #856404)' },
};

@customElement('pages-identity-profile')
export class PagesIdentityProfile extends LitElement {
  @property({ attribute: false }) profile: UserProfile | null = null;
  @property({ attribute: false }) connections: readonly ServiceConnection[] = [];
  @property({ attribute: false }) credentials: readonly WebAuthnCredential[] = [];
  @property({ attribute: false }) staticCredentials: readonly StaticCredential[] = [];

  static override styles = css`
    :host { display: block; font-family: var(--pages-font-family, system-ui); color: var(--pages-neutral-12, inherit); }
    h2 { font-size: 1.1rem; font-weight: 600; margin: 0 0 0.75rem; color: var(--pages-neutral-12, inherit); }
    .section { margin-bottom: 1.5rem; }
    .list { display: flex; flex-direction: column; gap: 0.5rem; }
    .empty {
      padding: 1rem; text-align: center; color: var(--pages-neutral-9, #888);
      border: 1px dashed var(--pages-neutral-6, #dee2e6);
      border-radius: var(--pages-radius-2, 6px); font-size: 0.875rem;
    }
    .identity-grid {
      display: grid; grid-template-columns: max-content 1fr; gap: 0.375rem 1rem; font-size: 0.875rem;
    }
    .identity-label { color: var(--pages-neutral-9, #888); }
    .identity-value { font-weight: 500; }
    .status-badge {
      display: inline-block; padding: 0.125rem 0.5rem;
      border-radius: var(--pages-radius-1, 4px); font-size: 0.75rem; font-weight: 500;
    }
    .group-pill {
      display: inline-block; padding: 0.125rem 0.5rem; margin: 0.125rem;
      background: var(--pages-neutral-3, rgba(0,0,0,0.05));
      border-radius: var(--pages-radius-1, 4px); font-size: 0.75rem;
    }
    .identity-skeleton { display: grid; grid-template-columns: max-content 1fr; gap: 0.375rem 1rem; }
    .skeleton-line {
      height: 0.875rem; border-radius: 4px;
      background: var(--pages-neutral-3, rgba(0,0,0,0.08));
    }
    .register-row { margin-top: 0.75rem; }
  `;

  override connectedCallback(): void {
    super.connectedCallback();
    this.setAttribute('role', 'region');
    this.setAttribute('aria-label', 'User profile');
  }

  override render() {
    return html`
      ${this.renderIdentitySection()}
      ${this.renderConnectionsSection()}
      ${this.renderPasskeysSection()}
      ${this.renderApiKeysSection()}
    `;
  }

  private renderIdentitySection() {
    if (!this.profile) {
      return html`
        <div class="section">
          <h2>Identity</h2>
          <div class="identity-skeleton">
            ${[80, 120, 60, 100].map(w => html`
              <div class="skeleton-line" style="width:${w}px"></div>
              <div class="skeleton-line"></div>
            `)}
          </div>
        </div>
      `;
    }

    const p = this.profile;
    const statusStyle = STATUS_BADGE_STYLES[p.userStatus];

    return html`
      <div class="section">
        <h2>Identity</h2>
        <div class="identity-grid">
          <span class="identity-label">Display name</span>
          <span class="identity-value">${p.displayName}</span>
          <span class="identity-label">Email</span>
          <span class="identity-value">${p.email ?? '—'}</span>
          <span class="identity-label">Auth method</span>
          <span class="identity-value">${p.authMethod}</span>
          <span class="identity-label">Status</span>
          <span class="identity-value">
            <span class="status-badge" style="background:${statusStyle?.bg};color:${statusStyle?.fg}">
              ${p.userStatus}
            </span>
          </span>
          <span class="identity-label">Groups</span>
          <span class="identity-value">
            ${p.groups.length > 0
              ? p.groups.map(g => html`<span class="group-pill">${g}</span>`)
              : html`<span>—</span>`}
          </span>
          <span class="identity-label">Tenant</span>
          <span class="identity-value">${p.tenancyId}</span>
        </div>
      </div>
    `;
  }

  private renderConnectionsSection() {
    return html`
      <div class="section">
        <h2>Connected Providers</h2>
        ${this.connections.length > 0
          ? html`
            <div class="list" role="list" aria-label="Service connections">
              ${this.connections.map(conn => html`
                <pages-provider-status-row .connection=${conn}></pages-provider-status-row>
              `)}
            </div>`
          : html`<div class="empty">No service connections.</div>`}
      </div>
    `;
  }

  private renderPasskeysSection() {
    return html`
      <div class="section">
        <h2>Passkeys</h2>
        ${this.credentials.length > 0
          ? html`
            <div class="list" role="list" aria-label="Passkeys">
              ${this.credentials.map(cred => html`
                <pages-passkey-row .credential=${cred}></pages-passkey-row>
              `)}
            </div>`
          : html`<div class="empty">No passkeys registered.</div>`}
        <div class="register-row">
          <pages-passkey-register></pages-passkey-register>
        </div>
      </div>
    `;
  }

  private renderApiKeysSection() {
    return html`
      <div class="section">
        <h2>API Keys &amp; Tokens</h2>
        ${this.staticCredentials.length > 0
          ? html`
            <div class="list" role="list" aria-label="API keys and tokens">
              ${this.staticCredentials.map(cred => html`
                <pages-static-credential-row .credential=${cred}></pages-static-credential-row>
              `)}
            </div>`
          : html`<div class="empty">No API keys or tokens.</div>`}
      </div>
    `;
  }
}
