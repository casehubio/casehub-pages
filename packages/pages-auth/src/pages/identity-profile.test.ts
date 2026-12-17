import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import type { UserProfile } from '../types/user-profile.js';
import type { WebAuthnCredential } from '../types/credential.js';
import './identity-profile.js';

type ProfileEl = HTMLElement & {
  profile: UserProfile | null;
  credentials: readonly WebAuthnCredential[];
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

const CREDENTIALS: WebAuthnCredential[] = [
  { credentialId: 'c1', displayName: 'MacBook Touch ID', transports: ['internal'], discoverable: true, createdAt: '2026-01-01T00:00:00Z', lastUsedAt: null },
];

describe('pages-identity-profile', () => {
  let el: ProfileEl;

  beforeEach(async () => {
    el = document.createElement('pages-identity-profile') as ProfileEl;
    el.profile = PROFILE;
    el.credentials = CREDENTIALS;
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

  it('renders passkey-row for each credential', () => {
    const rows = el.shadowRoot!.querySelectorAll('pages-passkey-row');
    expect(rows.length).toBe(1);
  });

  it('shows empty state for passkeys when list is empty', async () => {
    el.credentials = [];
    await el.updateComplete;
    expect(el.shadowRoot!.textContent).toContain('No passkeys registered');
  });

  it('renders skeleton identity section when profile is null', async () => {
    el.profile = null;
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.identity-skeleton')).not.toBeNull();
  });
});
