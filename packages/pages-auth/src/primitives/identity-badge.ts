import { LitElement, html, css, nothing, type PropertyValues } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { emitPagesEvent } from '@casehubio/pages-data';
import type { UserProfile } from '../types/user-profile.js';
import { AuthTopics } from '../topics.js';

function initials(name: string): string {
  return name.trim().charAt(0).toUpperCase();
}

@customElement('pages-identity-badge')
export class PagesIdentityBadge extends LitElement {
  @property({ attribute: false }) profile: UserProfile | null = null;
  @state() private open = false;

  private _outsideClickListener: ((e: MouseEvent) => void) | null = null;

  static override styles = css`
    :host { display: inline-block; position: relative; font-family: var(--pages-font-family, system-ui); }
    .badge-trigger {
      display: flex; align-items: center; gap: 0.5rem;
      padding: 0.375rem 0.75rem;
      background: var(--pages-neutral-2, rgba(0,0,0,0.05));
      border: 1px solid var(--pages-neutral-4, rgba(0,0,0,0.1));
      border-radius: var(--pages-radius-2, 6px);
      cursor: pointer; font-family: inherit; font-size: 0.875rem;
      color: var(--pages-neutral-12, inherit);
    }
    .badge-trigger:hover { background: var(--pages-neutral-3, rgba(0,0,0,0.08)); }
    .avatar {
      width: 1.5rem; height: 1.5rem; border-radius: 50%;
      background: var(--pages-primary, #3b82f6); color: white;
      display: flex; align-items: center; justify-content: center;
      font-size: 0.75rem; font-weight: 600; flex-shrink: 0;
    }
    .display-name { font-weight: 500; }
    .auth-method {
      font-size: 0.75rem; color: var(--pages-neutral-9, #888);
      padding: 0.125rem 0.375rem;
      background: var(--pages-neutral-3, rgba(0,0,0,0.05));
      border-radius: var(--pages-radius-1, 4px);
    }
    .placeholder {
      display: inline-block; width: 2rem; height: 2rem; border-radius: 50%;
      background: var(--pages-neutral-4, rgba(0,0,0,0.1));
    }
    .popover {
      position: absolute;
      top: 100%;
      right: 0;
      background: var(--pages-neutral-1, #fff);
      border: 1px solid var(--pages-neutral-4, rgba(0,0,0,0.1));
      border-radius: var(--pages-radius-2, 6px);
      box-shadow: 0 4px 16px rgba(0,0,0,0.12);
      padding: 1rem;
      min-width: 240px;
      z-index: 9999;
    }
    .popover-name { font-weight: 600; font-size: 1rem; margin-bottom: 0.125rem; }
    .popover-email { color: var(--pages-neutral-9, #888); font-size: 0.8125rem; margin-bottom: 0.5rem; }
    .popover-meta { font-size: 0.8125rem; color: var(--pages-neutral-9, #888); margin-bottom: 0.75rem; }
    .providers { display: flex; flex-wrap: wrap; gap: 0.375rem; margin-bottom: 0.75rem; }
    .provider-pill {
      font-size: 0.75rem; padding: 0.125rem 0.5rem;
      background: var(--pages-neutral-3, rgba(0,0,0,0.05));
      border-radius: var(--pages-radius-1, 4px);
      color: var(--pages-neutral-11, inherit);
    }
    .logout-btn {
      width: 100%; padding: 0.5rem;
      border: 1px solid var(--pages-neutral-6, rgba(0,0,0,0.15));
      border-radius: var(--pages-radius-2, 6px);
      background: var(--pages-neutral-1, #fff);
      color: var(--pages-neutral-12, inherit);
      cursor: pointer; font-family: inherit; font-size: 0.875rem;
    }
    .logout-btn:hover { background: var(--pages-neutral-3, rgba(0,0,0,0.05)); }
  `;

  override connectedCallback(): void {
    super.connectedCallback();
    this._outsideClickListener = (e: MouseEvent) => {
      if (this.open && !e.composedPath().includes(this)) {
        this.open = false;
      }
    };
    document.addEventListener('click', this._outsideClickListener);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    if (this._outsideClickListener) {
      document.removeEventListener('click', this._outsideClickListener);
      this._outsideClickListener = null;
    }
  }

  override willUpdate(changed: PropertyValues): void {
    if (changed.has('profile') && !this.profile) {
      this.open = false;
    }
  }

  override render() {
    if (!this.profile) {
      return html`<span class="placeholder"></span>`;
    }

    return html`
      <button
        class="badge-trigger"
        aria-expanded="${this.open}"
        aria-haspopup="dialog"
        @click=${this.toggle}
        @keydown=${this.handleKeydown}
      >
        <span class="avatar">${initials(this.profile.displayName)}</span>
        <span class="display-name">${this.profile.displayName}</span>
        <span class="auth-method">${this.profile.authMethod}</span>
      </button>
      ${this.open ? this.renderPopover() : nothing}
    `;
  }

  private renderPopover() {
    const p = this.profile!;
    return html`
      <div class="popover" role="dialog" aria-label="User profile" @keydown=${this.handleKeydown}>
        <div class="popover-name">${p.displayName}</div>
        ${p.email ? html`<div class="popover-email">${p.email}</div>` : nothing}
        <div class="popover-meta">via ${p.authMethod} · ${p.userStatus}</div>
        ${p.connectedProviders.length > 0 ? html`
          <div class="providers">
            ${p.connectedProviders.map(name => html`
              <span class="provider-pill">${name}</span>
            `)}
          </div>
        ` : nothing}
        <button class="logout-btn" @click=${this.handleLogout}>Log out</button>
      </div>
    `;
  }

  private toggle(): void {
    this.open = !this.open;
  }

  private handleKeydown(e: KeyboardEvent): void {
    if (e.key === 'Escape' && this.open) {
      this.open = false;
      e.stopPropagation();
    }
  }

  private handleLogout(): void {
    emitPagesEvent(this, AuthTopics.LOGOUT, {});
    this.open = false;
  }
}
