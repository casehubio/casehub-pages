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
