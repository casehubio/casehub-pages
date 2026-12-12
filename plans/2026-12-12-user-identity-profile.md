# User Identity Profile Components — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use
> subagent-driven-development (recommended) or executing-plans to
> implement this plan task-by-task. Each task follows TDD
> (test-driven-development) and uses ide-tooling for structural
> editing. Steps use checkbox (`- [ ]`) syntax for tracking.

**Spec:** `docs/specs/issue-795-user-identity-profile/2026-12-12-user-identity-profile-design.md`
**Focal issue:** #795 — feat: user identity profile component
**Issue group:** #795

**Goal:** Add `pages-identity-badge` (navbar badge with popover) and `pages-identity-profile` (full settings page) to `packages/pages-auth`, reusing existing primitives and adding a new `pages-static-credential-row` for API key management.

**Architecture:** Pure-view Lit components following established `pages-auth` patterns. Types (`UserProfile`, `StaticCredential`) live in `src/types/`. Two new primitives (`identity-badge`, `static-credential-row`) join `src/primitives/`. One new page component (`identity-profile`) joins `src/pages/`. `AuthTopics` gains three new events.

**Tech Stack:** Lit 3.x, TypeScript, Vitest, `emitPagesEvent` for event dispatch.

## Global Constraints

- All Lit components use `@customElement`, `@property({ attribute: false })` for object props
- Styles use OKLCH CSS custom properties: `--pages-neutral-*`, `--pages-primary`, `--pages-danger-*`, `--pages-success-*`, `--pages-warning-*`, `--pages-font-family`, `--pages-radius-*`, `--pages-space-*`
- Events dispatched via `emitPagesEvent(this, AuthTopics.X, payload)` from `@casehubio/pages-data`
- Tests: Vitest, `document.createElement` + shadow DOM queries, event listener on `'pages-event'` custom event
- Run tests from package root: `yarn test` (or `yarn vitest run`)
- All new `.ts` files in `packages/pages-auth/src/`
- Pure-view: data in via `@property`, actions out via events — no internal data fetching

---

## Batch 1: Foundation — Types and Topics

### Task 1: Add UserProfile, StaticCredential types and extend AuthTopics

**Files:**
- Create: `packages/pages-auth/src/types/user-profile.ts`
- Create: `packages/pages-auth/src/types/static-credential.ts`
- Modify: `packages/pages-auth/src/types/index.ts`
- Modify: `packages/pages-auth/src/topics.ts`

**Interfaces:**
- Produces: `UserProfile`, `UserStatus`, `StaticCredential` (used by all subsequent tasks)
- Produces: `AuthTopics.LOGOUT = 'identity.logout'`, `AuthTopics.CREDENTIAL_ROTATE = 'credential.rotate'`, `AuthTopics.CREDENTIAL_REVOKE = 'credential.revoke'`

- [ ] **Step 1: Create `user-profile.ts`**

```typescript
// packages/pages-auth/src/types/user-profile.ts
export type UserStatus = 'ACTIVE' | 'SUSPENDED' | 'PENDING';

export interface UserProfile {
  readonly actorId: string;
  readonly displayName: string;
  readonly email: string | null;
  readonly groups: readonly string[];
  readonly tenancyId: string;
  readonly authMethod: string;
  readonly userStatus: UserStatus;
  readonly connectedProviders: readonly string[];
  readonly passkeyCount: number;
  readonly staticCredentialCount: number;
}
```

- [ ] **Step 2: Create `static-credential.ts`**

```typescript
// packages/pages-auth/src/types/static-credential.ts
export interface StaticCredential {
  readonly credentialId: string;
  readonly name: string;
  readonly prefix: string;
  readonly createdAt: string;
  readonly lastUsedAt: string | null;
  readonly expiresAt: string | null;
}
```

- [ ] **Step 3: Update `src/types/index.ts` — add new exports**

```typescript
export type { ServiceConnectionStatus, ServiceConnection, ConsentRequest } from './connection.js';
export type { AuthenticatorTransport, WebAuthnCredential } from './credential.js';
export type { ProviderBrand } from './brand.js';
export type { UserStatus, UserProfile } from './user-profile.js';
export type { StaticCredential } from './static-credential.js';
```

- [ ] **Step 4: Extend `src/topics.ts` — add three new events**

```typescript
export const AuthTopics = {
  CONNECT: 'connection.connect',
  DISCONNECT: 'connection.disconnect',
  CONSENT: 'connection.consent',
  OAUTH_COMPLETE: 'oauth.complete',
  OAUTH_ERROR: 'oauth.error',
  PASSKEY_REGISTER_REQUEST: 'passkey.register-request',
  PASSKEY_REGISTERED: 'passkey.registered',
  PASSKEY_REGISTER_ERROR: 'passkey.register-error',
  PASSKEY_AUTHENTICATE_REQUEST: 'passkey.authenticate-request',
  PASSKEY_AUTHENTICATED: 'passkey.authenticated',
  PASSKEY_AUTHENTICATE_ERROR: 'passkey.authenticate-error',
  PASSKEY_REVOKE: 'passkey.revoke',
  LOGOUT: 'identity.logout',
  CREDENTIAL_ROTATE: 'credential.rotate',
  CREDENTIAL_REVOKE: 'credential.revoke',
} as const;
```

- [ ] **Step 5: Verify TypeScript compiles**

```bash
yarn --cwd packages/pages-auth tsc --noEmit
```

Expected: no errors.

- [ ] **Step 6: Commit**

```bash
git add packages/pages-auth/src/types/user-profile.ts
git add packages/pages-auth/src/types/static-credential.ts
git add packages/pages-auth/src/types/index.ts
git add packages/pages-auth/src/topics.ts
git commit -m "feat(auth): add UserProfile, StaticCredential types and extend AuthTopics  Refs #795"
```

---

## Batch 2: Primitives — static-credential-row and identity-badge

### Task 2: pages-static-credential-row

**Files:**
- Create: `packages/pages-auth/src/primitives/static-credential-row.ts`
- Create: `packages/pages-auth/src/primitives/static-credential-row.test.ts`

**Interfaces:**
- Consumes: `StaticCredential` from `../types/static-credential.js`, `AuthTopics` from `../topics.js`
- Produces: `PagesStaticCredentialRow` custom element `pages-static-credential-row`
- Events emitted: `AuthTopics.CREDENTIAL_ROTATE` with `{ credentialId }`, `AuthTopics.CREDENTIAL_REVOKE` with `{ credentialId }`

- [ ] **Step 1: Write failing tests**

```typescript
// packages/pages-auth/src/primitives/static-credential-row.test.ts
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import type { StaticCredential } from '../types/static-credential.js';
import './static-credential-row.js';

type RowEl = HTMLElement & {
  credential: StaticCredential | null;
  loading: boolean;
  error: string | null;
  updateComplete: Promise<boolean>;
};

const CRED: StaticCredential = {
  credentialId: 'key-abc',
  name: 'CI Pipeline Token',
  prefix: 'sk-abc...',
  createdAt: '2026-01-01T00:00:00Z',
  lastUsedAt: '2026-11-01T00:00:00Z',
  expiresAt: null,
};

describe('pages-static-credential-row', () => {
  let el: RowEl;

  beforeEach(async () => {
    el = document.createElement('pages-static-credential-row') as RowEl;
    el.credential = CRED;
    document.body.appendChild(el);
    await el.updateComplete;
  });

  afterEach(() => { el.remove(); });

  it('renders name and prefix', () => {
    const text = el.shadowRoot!.textContent!;
    expect(text).toContain('CI Pipeline Token');
    expect(text).toContain('sk-abc...');
  });

  it('renders "Never" for null lastUsedAt', async () => {
    el.credential = { ...CRED, lastUsedAt: null };
    await el.updateComplete;
    expect(el.shadowRoot!.textContent).toContain('Never');
  });

  it('renders "No expiry" when expiresAt is null', () => {
    expect(el.shadowRoot!.textContent).toContain('No expiry');
  });

  it('emits credential.rotate on Rotate click', () => {
    const handler = vi.fn();
    el.addEventListener('pages-event', handler);
    el.shadowRoot!.querySelector<HTMLButtonElement>('.rotate-btn')!.click();
    expect(handler).toHaveBeenCalledOnce();
    const detail = (handler.mock.calls[0]![0] as CustomEvent).detail;
    expect(detail.topic).toBe('credential.rotate');
    expect(detail.payload.credentialId).toBe('key-abc');
  });

  it('emits credential.revoke on Revoke click', () => {
    const handler = vi.fn();
    el.addEventListener('pages-event', handler);
    el.shadowRoot!.querySelector<HTMLButtonElement>('.revoke-btn')!.click();
    expect(handler).toHaveBeenCalledOnce();
    const detail = (handler.mock.calls[0]![0] as CustomEvent).detail;
    expect(detail.topic).toBe('credential.revoke');
    expect(detail.payload.credentialId).toBe('key-abc');
  });

  it('disables both buttons when loading', async () => {
    el.loading = true;
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector<HTMLButtonElement>('.rotate-btn')!.disabled).toBe(true);
    expect(el.shadowRoot!.querySelector<HTMLButtonElement>('.revoke-btn')!.disabled).toBe(true);
  });

  it('shows error with role="alert" when error is set', async () => {
    el.error = 'Revoke failed';
    await el.updateComplete;
    const alert = el.shadowRoot!.querySelector('[role="alert"]');
    expect(alert?.textContent).toContain('Revoke failed');
  });

  it('renders nothing when credential is null', async () => {
    el.credential = null;
    await el.updateComplete;
    expect(el.shadowRoot!.textContent!.trim()).toBe('');
  });
});
```

- [ ] **Step 2: Run tests to verify they fail**

```bash
yarn --cwd packages/pages-auth vitest run src/primitives/static-credential-row.test.ts
```

Expected: FAIL — element not defined.

- [ ] **Step 3: Implement `static-credential-row.ts`**

```typescript
// packages/pages-auth/src/primitives/static-credential-row.ts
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
```

- [ ] **Step 4: Run tests to verify they pass**

```bash
yarn --cwd packages/pages-auth vitest run src/primitives/static-credential-row.test.ts
```

Expected: all 7 tests PASS.

- [ ] **Step 5: Commit**

```bash
git add packages/pages-auth/src/primitives/static-credential-row.ts
git add packages/pages-auth/src/primitives/static-credential-row.test.ts
git commit -m "feat(auth): add pages-static-credential-row primitive  Refs #795"
```

---

### Task 3: pages-identity-badge

**Files:**
- Create: `packages/pages-auth/src/primitives/identity-badge.ts`
- Create: `packages/pages-auth/src/primitives/identity-badge.test.ts`

**Interfaces:**
- Consumes: `UserProfile` from `../types/user-profile.js`, `AuthTopics` from `../topics.js`
- Produces: `PagesIdentityBadge` custom element `pages-identity-badge`
- Events emitted: `AuthTopics.LOGOUT` with `{}`
- Internal state: `private open = false` (Lit `@state()` property)

- [ ] **Step 1: Write failing tests**

```typescript
// packages/pages-auth/src/primitives/identity-badge.test.ts
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import type { UserProfile } from '../types/user-profile.js';
import './identity-badge.js';

type BadgeEl = HTMLElement & {
  profile: UserProfile | null;
  loading: boolean;
  updateComplete: Promise<boolean>;
};

const PROFILE: UserProfile = {
  actorId: 'human:abc',
  displayName: 'Mark Proctor',
  email: 'mark@example.com',
  groups: ['admin'],
  tenancyId: 'tenant-1',
  authMethod: 'google',
  userStatus: 'ACTIVE',
  connectedProviders: ['google', 'github'],
  passkeyCount: 1,
  staticCredentialCount: 0,
};

describe('pages-identity-badge', () => {
  let el: BadgeEl;

  beforeEach(async () => {
    el = document.createElement('pages-identity-badge') as BadgeEl;
    el.profile = PROFILE;
    document.body.appendChild(el);
    await el.updateComplete;
  });

  afterEach(() => { el.remove(); });

  it('renders trigger button with aria-expanded=false initially', () => {
    const btn = el.shadowRoot!.querySelector<HTMLButtonElement>('.badge-trigger');
    expect(btn).not.toBeNull();
    expect(btn!.getAttribute('aria-expanded')).toBe('false');
  });

  it('shows user initials in closed state', () => {
    expect(el.shadowRoot!.textContent).toContain('M');
  });

  it('opens popover on trigger click', async () => {
    el.shadowRoot!.querySelector<HTMLButtonElement>('.badge-trigger')!.click();
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.popover')).not.toBeNull();
  });

  it('shows display name and email in open popover', async () => {
    el.shadowRoot!.querySelector<HTMLButtonElement>('.badge-trigger')!.click();
    await el.updateComplete;
    const text = el.shadowRoot!.textContent!;
    expect(text).toContain('Mark Proctor');
    expect(text).toContain('mark@example.com');
  });

  it('shows connected provider pills in popover', async () => {
    el.shadowRoot!.querySelector<HTMLButtonElement>('.badge-trigger')!.click();
    await el.updateComplete;
    const pills = el.shadowRoot!.querySelectorAll('.provider-pill');
    expect(pills.length).toBe(2);
    expect(pills[0]!.textContent).toContain('google');
    expect(pills[1]!.textContent).toContain('github');
  });

  it('emits identity.logout when logout button clicked', async () => {
    el.shadowRoot!.querySelector<HTMLButtonElement>('.badge-trigger')!.click();
    await el.updateComplete;
    const handler = vi.fn();
    el.addEventListener('pages-event', handler);
    el.shadowRoot!.querySelector<HTMLButtonElement>('.logout-btn')!.click();
    expect(handler).toHaveBeenCalledOnce();
    const detail = (handler.mock.calls[0]![0] as CustomEvent).detail;
    expect(detail.topic).toBe('identity.logout');
  });

  it('closes popover when profile becomes null', async () => {
    el.shadowRoot!.querySelector<HTMLButtonElement>('.badge-trigger')!.click();
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.popover')).not.toBeNull();
    el.profile = null;
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.popover')).toBeNull();
  });

  it('shows placeholder when profile is null', async () => {
    el.profile = null;
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.badge-trigger')).toBeNull();
    expect(el.shadowRoot!.querySelector('.placeholder')).not.toBeNull();
  });
});
```

- [ ] **Step 2: Run tests to verify they fail**

```bash
yarn --cwd packages/pages-auth vitest run src/primitives/identity-badge.test.ts
```

Expected: FAIL — element not defined.

- [ ] **Step 3: Implement `identity-badge.ts`**

```typescript
// packages/pages-auth/src/primitives/identity-badge.ts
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
  @property({ type: Boolean }) loading = false;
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
      position: fixed;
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

  override updated(changed: PropertyValues): void {
    if (changed.has('profile') && !this.profile && this.open) {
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
      <div class="popover" role="dialog" aria-label="User profile">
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
```

- [ ] **Step 4: Run tests to verify they pass**

```bash
yarn --cwd packages/pages-auth vitest run src/primitives/identity-badge.test.ts
```

Expected: all 7 tests PASS.

- [ ] **Step 5: Commit**

```bash
git add packages/pages-auth/src/primitives/identity-badge.ts
git add packages/pages-auth/src/primitives/identity-badge.test.ts
git commit -m "feat(auth): add pages-identity-badge with popover  Refs #795"
```

---

## Batch 3: Full Profile + Exports

### Task 4: pages-identity-profile

**Files:**
- Create: `packages/pages-auth/src/pages/identity-profile.ts`
- Create: `packages/pages-auth/src/pages/identity-profile.test.ts`

**Interfaces:**
- Consumes: `UserProfile`, `StaticCredential`, `ServiceConnection`, `WebAuthnCredential` (all from local types)
- Consumes: `pages-provider-status-row`, `pages-passkey-row`, `pages-passkey-register`, `pages-static-credential-row` (auto-registered via imports)
- Produces: `PagesIdentityProfile` custom element `pages-identity-profile`

- [ ] **Step 1: Write failing tests**

```typescript
// packages/pages-auth/src/pages/identity-profile.test.ts
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import type { UserProfile } from '../types/user-profile.js';
import type { ServiceConnection } from '../types/connection.js';
import type { WebAuthnCredential } from '../types/credential.js';
import type { StaticCredential } from '../types/static-credential.js';
import './identity-profile.js';

type ProfileEl = HTMLElement & {
  profile: UserProfile | null;
  connections: readonly ServiceConnection[];
  credentials: readonly WebAuthnCredential[];
  staticCredentials: readonly StaticCredential[];
  updateComplete: Promise<boolean>;
};

const PROFILE: UserProfile = {
  actorId: 'human:abc',
  displayName: 'Mark Proctor',
  email: 'mark@example.com',
  groups: ['admin', 'developers'],
  tenancyId: 'tenant-1',
  authMethod: 'google',
  userStatus: 'ACTIVE',
  connectedProviders: ['google'],
  passkeyCount: 1,
  staticCredentialCount: 1,
};

const CONNECTIONS: ServiceConnection[] = [
  { provider: 'google', status: 'CONNECTED', grantedScopes: ['email'], missingScopes: [], connectedAt: '2026-01-01T00:00:00Z' },
];

const CREDENTIALS: WebAuthnCredential[] = [
  { credentialId: 'c1', displayName: 'MacBook Touch ID', transports: ['internal'], discoverable: true, createdAt: '2026-01-01T00:00:00Z', lastUsedAt: null },
];

const STATIC_CREDS: StaticCredential[] = [
  { credentialId: 'key-1', name: 'CI Token', prefix: 'sk-ci...', createdAt: '2026-01-01T00:00:00Z', lastUsedAt: null, expiresAt: null },
];

describe('pages-identity-profile', () => {
  let el: ProfileEl;

  beforeEach(async () => {
    el = document.createElement('pages-identity-profile') as ProfileEl;
    el.profile = PROFILE;
    el.connections = CONNECTIONS;
    el.credentials = CREDENTIALS;
    el.staticCredentials = STATIC_CREDS;
    document.body.appendChild(el);
    await el.updateComplete;
  });

  afterEach(() => { el.remove(); });

  it('has role="region" and aria-label', () => {
    expect(el.getAttribute('role')).toBe('region');
    expect(el.getAttribute('aria-label')).toBe('User profile');
  });

  it('renders identity section with display name and email', () => {
    const text = el.shadowRoot!.textContent!;
    expect(text).toContain('Mark Proctor');
    expect(text).toContain('mark@example.com');
  });

  it('renders group pills for each group', () => {
    const pills = el.shadowRoot!.querySelectorAll('.group-pill');
    expect(pills.length).toBe(2);
    expect(pills[0]!.textContent).toContain('admin');
  });

  it('renders provider-status-row for each connection', () => {
    const rows = el.shadowRoot!.querySelectorAll('pages-provider-status-row');
    expect(rows.length).toBe(1);
  });

  it('renders passkey-row for each credential', () => {
    const rows = el.shadowRoot!.querySelectorAll('pages-passkey-row');
    expect(rows.length).toBe(1);
  });

  it('renders static-credential-row for each static credential', () => {
    const rows = el.shadowRoot!.querySelectorAll('pages-static-credential-row');
    expect(rows.length).toBe(1);
  });

  it('shows empty state for connections when list is empty', async () => {
    el.connections = [];
    await el.updateComplete;
    expect(el.shadowRoot!.textContent).toContain('No service connections');
  });

  it('shows empty state for passkeys when list is empty', async () => {
    el.credentials = [];
    await el.updateComplete;
    expect(el.shadowRoot!.textContent).toContain('No passkeys registered');
  });

  it('shows empty state for api keys when list is empty', async () => {
    el.staticCredentials = [];
    await el.updateComplete;
    expect(el.shadowRoot!.textContent).toContain('No API keys');
  });

  it('renders skeleton identity section when profile is null', async () => {
    el.profile = null;
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.identity-skeleton')).not.toBeNull();
  });
});
```

- [ ] **Step 2: Run tests to verify they fail**

```bash
yarn --cwd packages/pages-auth vitest run src/pages/identity-profile.test.ts
```

Expected: FAIL — element not defined.

- [ ] **Step 3: Implement `identity-profile.ts`**

```typescript
// packages/pages-auth/src/pages/identity-profile.ts
import { LitElement, html, css, nothing } from 'lit';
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
    .identity-grid { display: grid; grid-template-columns: max-content 1fr; gap: 0.375rem 1rem; font-size: 0.875rem; }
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
```

- [ ] **Step 4: Run tests to verify they pass**

```bash
yarn --cwd packages/pages-auth vitest run src/pages/identity-profile.test.ts
```

Expected: all 10 tests PASS.

- [ ] **Step 5: Commit**

```bash
git add packages/pages-auth/src/pages/identity-profile.ts
git add packages/pages-auth/src/pages/identity-profile.test.ts
git commit -m "feat(auth): add pages-identity-profile full settings page  Refs #795"
```

---

### Task 5: Wire exports and verify full build

**Files:**
- Modify: `packages/pages-auth/src/index.ts`

**Interfaces:**
- Produces: public API — all new types and components exported from the package barrel

- [ ] **Step 1: Update `src/index.ts` — add new exports**

```typescript
// packages/pages-auth/src/index.ts  (full file replacement)
export { AuthTopics } from './topics.js';

export type { ServiceConnectionStatus, ServiceConnection, ConsentRequest } from './types/connection.js';
export type { AuthenticatorTransport, WebAuthnCredential } from './types/credential.js';
export type { ProviderBrand } from './types/brand.js';
export type { UserStatus, UserProfile } from './types/user-profile.js';
export type { StaticCredential } from './types/static-credential.js';

export { ProviderBrandRegistry, defaultBrandRegistry } from './controllers/provider-brand-registry.js';
export { OAuthFlowController } from './controllers/oauth-flow-controller.js';
export type { OAuthFlowOptions, OAuthFlowResult } from './controllers/oauth-flow-controller.js';
export { AuthController } from './controllers/auth-controller.js';
export type { AuthControllerOptions, AuthSessionCreatedDetail } from './controllers/auth-controller.js';
export { SessionBridge } from './session/session-bridge.js';
export type { SessionBridgeOptions } from './session/session-bridge.js';

export { PagesScopeList } from './primitives/scope-list.js';
export { PagesConnectButton } from './primitives/connect-button.js';
export { PagesProviderStatusRow } from './primitives/provider-status-row.js';
export { PagesPasskeyRow } from './primitives/passkey-row.js';
export { PagesPasskeyRegister } from './primitives/passkey-register-button.js';
export { PagesPasskeyAuthenticate } from './primitives/passkey-authenticate-button.js';
export { PagesStaticCredentialRow } from './primitives/static-credential-row.js';
export { PagesIdentityBadge } from './primitives/identity-badge.js';

export { PagesConnectionManagement } from './pages/connection-management.js';
export { PagesLoginPage } from './pages/login-page.js';
export { PagesIdentityProfile } from './pages/identity-profile.js';
```

- [ ] **Step 2: Run full test suite**

```bash
yarn --cwd packages/pages-auth vitest run
```

Expected: all tests PASS (existing + new).

- [ ] **Step 3: Run full TypeScript build**

```bash
yarn --cwd packages/pages-auth tsc --noEmit
```

Expected: no errors.

- [ ] **Step 4: Run monorepo build**

```bash
yarn build
```

Expected: builds without errors.

- [ ] **Step 5: Commit**

```bash
git add packages/pages-auth/src/index.ts
git commit -m "feat(auth): export identity badge, profile, static-credential-row  Refs #795"
```

---

## References

- `docs/specs/issue-795-user-identity-profile/2026-12-12-user-identity-profile-design.md` — design spec
- `packages/pages-auth/src/primitives/passkey-row.ts` — primitive pattern
- `packages/pages-auth/src/primitives/passkey-row.test.ts` — test pattern
- `packages/pages-auth/src/pages/connection-management.ts` — multi-section page pattern
- `packages/pages-auth/src/pages/connection-management.test.ts` — page test pattern
- `packages/pages-auth/src/topics.ts` — events enum
- `packages/pages-auth/src/index.ts` — package barrel
- casehubio/platform#1103 — `/api/identity/me` response shape
- casehubio/casehub-pages#796 — credential vault (downstream of `StaticCredential` type)
