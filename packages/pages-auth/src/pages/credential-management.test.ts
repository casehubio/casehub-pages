import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import type { ProviderRow, ProviderCredential } from '../types/provider-credential.js';
import type { CredentialRecord, CreatedCredentialDetail } from '../types/credential-record.js';
import './credential-management.js';

type MgmtEl = HTMLElement & {
  providerRows: readonly ProviderRow[];
  platformCredentials: readonly ProviderCredential[];
  createdSecret: CreatedCredentialDetail | null;
  credentialLoadError: string | null;
  updateComplete: Promise<boolean>;
};

const ACTIVE_CRED: CredentialRecord = {
  credentialId: 'gen-1', name: 'CI Key', prefix: 'ck_',
  credentialType: 'API_KEY', credentialState: 'ACTIVE',
  createdAt: '2026-01-01T00:00:00Z', lastUsedAt: null,
  expiresAt: null, graceExpiresAt: null,
};

const GOOGLE_ROW: ProviderRow = {
  config: { providerId: 'google', displayName: 'Google', type: 'oauth' },
  providerId: 'google',
  displayName: 'Google',
  credentials: [{ kind: 'oauth', providerId: 'google', connection: { provider: 'google', status: 'CONNECTED', grantedScopes: ['email'], missingScopes: [], connectedAt: '2026-01-01T00:00:00Z' } }],
};

const SLACK_ROW: ProviderRow = {
  config: { providerId: 'slack', displayName: 'Slack', type: 'oauth', configured: false },
  providerId: 'slack',
  displayName: 'Slack',
  credentials: [],
};

const DISCORD_ROW: ProviderRow = {
  config: { providerId: 'discord', displayName: 'Discord', type: 'oauth' },
  providerId: 'discord',
  displayName: 'Discord',
  credentials: [{ kind: 'oauth', providerId: 'discord', connection: { provider: 'discord', status: 'CONNECTED', grantedScopes: ['identify', 'guilds'], missingScopes: [], connectedAt: '2026-06-01T00:00:00Z' } }],
};

const PLATFORM_CRED: ProviderCredential = {
  kind: 'generated',
  credential: ACTIVE_CRED,
};

describe('pages-credential-management', () => {
  let el: MgmtEl;

  beforeEach(async () => {
    el = document.createElement('pages-credential-management') as MgmtEl;
    el.providerRows = [GOOGLE_ROW, SLACK_ROW, DISCORD_ROW];
    el.platformCredentials = [PLATFORM_CRED];
    document.body.appendChild(el);
    await el.updateComplete;
  });

  afterEach(() => { el.remove(); });

  it('has role="region" and aria-label', () => {
    expect(el.getAttribute('role')).toBe('region');
    expect(el.getAttribute('aria-label')).toBe('Credential management');
  });

  it('renders provider-status-row for each provider row including Discord', () => {
    const rows = el.shadowRoot!.querySelectorAll('pages-provider-status-row');
    expect(rows.length).toBe(3);
  });

  it('renders platform credentials section', () => {
    const section = el.shadowRoot!.querySelector('.platform-section');
    expect(section).not.toBeNull();
    const rows = section!.querySelectorAll('pages-credential-row');
    expect(rows.length).toBe(1);
  });

  it('shows empty state when no providers and no platform creds', async () => {
    el.providerRows = [];
    el.platformCredentials = [];
    await el.updateComplete;
    expect(el.shadowRoot!.textContent).toContain('No credentials');
  });

  it('shows secret panel when createdSecret is set', async () => {
    el.createdSecret = { credential: ACTIVE_CRED, secret: 'sk-secret-value' };
    await el.updateComplete;
    const panel = el.shadowRoot!.querySelector('.secret-panel');
    expect(panel).not.toBeNull();
    expect(panel!.textContent).toContain('sk-secret-value');
  });

  it('shows credentialLoadError when set', async () => {
    el.credentialLoadError = 'Could not load credentials';
    await el.updateComplete;
    const alert = el.shadowRoot!.querySelector('[role="alert"]');
    expect(alert?.textContent).toContain('Could not load credentials');
  });

  it('dismiss secret emits credential.secret-dismissed', async () => {
    el.createdSecret = { credential: ACTIVE_CRED, secret: 'sk-secret' };
    await el.updateComplete;
    const handler = vi.fn();
    el.addEventListener('pages-event', handler);
    el.shadowRoot!.querySelector<HTMLButtonElement>('.dismiss-secret-btn')!.click();
    await el.updateComplete;
    const detail = (handler.mock.calls[0]![0] as CustomEvent).detail;
    expect(detail.topic).toBe('credential.secret-dismissed');
  });

  it('hides platform section when no platform credentials', async () => {
    el.platformCredentials = [];
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.platform-section')).toBeNull();
  });

  it('renders Discord provider row with its OAuth credential', async () => {
    el.providerRows = [DISCORD_ROW];
    el.platformCredentials = [];
    await el.updateComplete;
    const rows = el.shadowRoot!.querySelectorAll('pages-provider-status-row');
    expect(rows.length).toBe(1);
    const row = rows[0] as HTMLElement & { providerRow: ProviderRow };
    expect(row.providerRow.providerId).toBe('discord');
    expect(row.providerRow.displayName).toBe('Discord');
    expect(row.providerRow.credentials).toHaveLength(1);
    expect(row.providerRow.credentials[0]!.kind).toBe('oauth');
  });
});
