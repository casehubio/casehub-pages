import { LitElement, html, css, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { emitPagesEvent } from '@casehubio/pages-data';
import type { StaticCredential } from '../types/static-credential.js';
import { AuthTopics } from '../topics.js';

function relativeTime(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const seconds = Math.floor(diff / 1000);
  if (seconds < 60) return 'just now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

@customElement('pages-static-credential-row')
export class PagesStaticCredentialRow extends LitElement {
  @property({ attribute: false }) credential: StaticCredential | null = null;
  @property({ type: Boolean }) loading = false;
  @property() error: string | null = null;

  static override styles = css`
    :host {
      display: flex; align-items: center; gap: 0.75rem;
      padding: 0.5rem 0.75rem;
      font-family: var(--pages-font-family, system-ui); font-size: 0.875rem;
      border-bottom: 1px solid var(--pages-neutral-4, rgba(0,0,0,0.1));
    }
    .name { font-weight: 500; flex: 1; min-width: 0; }
    .prefix, .time, .expiry {
      color: var(--pages-neutral-9, #888); font-size: 0.8rem; white-space: nowrap;
    }
    .rotate-btn, .revoke-btn {
      background: none; border-radius: var(--pages-radius-1, 4px);
      padding: 0.25rem 0.5rem; cursor: pointer; font-size: 0.8rem;
      font-family: inherit;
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
    .rotate-btn:disabled, .revoke-btn:disabled { opacity: 0.5; cursor: not-allowed; }
    .error { color: var(--pages-danger-11, #c62828); font-size: 0.75rem; }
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
    if (this.credential) {
      this.setAttribute('aria-label', `API key: ${this.credential.name}`);
    }
  }

  override render() {
    if (!this.credential) return nothing;
    const c = this.credential;
    const lastUsed = c.lastUsedAt ? relativeTime(c.lastUsedAt) : 'Never';
    const expiry = c.expiresAt ? new Date(c.expiresAt).toLocaleDateString() : 'No expiry';

    return html`
      <span class="name">${c.name}</span>
      <span class="prefix">${c.prefix}</span>
      <span class="time">${lastUsed}</span>
      <span class="expiry">${expiry}</span>
      <button class="rotate-btn" ?disabled=${this.loading} @click=${this.handleRotate}>Rotate</button>
      <button class="revoke-btn" ?disabled=${this.loading} @click=${this.handleRevoke}>Revoke</button>
      ${this.error ? html`<span class="error" role="alert">${this.error}</span>` : nothing}
    `;
  }

  private handleRotate(): void {
    if (this.credential) {
      emitPagesEvent(this, AuthTopics.CREDENTIAL_ROTATE, { credentialId: this.credential.credentialId });
    }
  }

  private handleRevoke(): void {
    if (this.credential) {
      emitPagesEvent(this, AuthTopics.CREDENTIAL_REVOKE, { credentialId: this.credential.credentialId });
    }
  }
}
