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
  config: { providerId: 'google', displayName: 'Google', type: 'oauth', configured: true },
  providerId: 'google',
  displayName: 'Google Workspace',
  status: 'active',
  children: [
    { config: null, providerId: 'calendar-google', displayName: 'Google Calendar', platform: 'calendar', credentials: [], status: 'active' },
    { config: null, providerId: 'email-google', displayName: 'Google Email', platform: 'email', credentials: [], status: 'active' },
  ],
  credentials: [{ kind: 'oauth', providerId: 'google', connection: { provider: 'google', status: 'CONNECTED', grantedScopes: ['email'], missingScopes: [], connectedAt: '2026-01-01T00:00:00Z', name: 'default', isDefault: true, email: null } }],
};

const SLACK_ROW: ProviderRow = {
  config: { providerId: 'slack', displayName: 'Slack', type: 'oauth', configured: false },
  providerId: 'slack',
  displayName: 'Slack',
  status: 'disconnected',
  credentials: [],
};

const DISCORD_ROW: ProviderRow = {
  config: { providerId: 'discord', displayName: 'Discord', type: 'oauth' },
  providerId: 'discord',
  displayName: 'Discord Bot',
  status: 'active',
  credentials: [{ kind: 'generated', credential: ACTIVE_CRED }],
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

  it('renders family group with parent and children', () => {
    const families = el.shadowRoot!.querySelectorAll('.family-group');
    expect(families.length).toBe(1);
    const children = families[0]!.querySelectorAll('.child-row');
    expect(children.length).toBe(2);
  });

  it('renders standalone rows for non-family providers', () => {
    const list = el.shadowRoot!.querySelector('div[role="list"][aria-label="Provider credentials"]')!;
    const standaloneRows = list.querySelectorAll(':scope > .cred-row');
    expect(standaloneRows.length).toBeGreaterThanOrEqual(1);
  });

  it('renders platform credentials section', () => {
    const credRows = el.shadowRoot!.querySelectorAll('pages-credential-row');
    expect(credRows.length).toBe(1);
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

  it('renders toolbar with add buttons', () => {
    const toolbar = el.shadowRoot!.querySelector('.toolbar');
    expect(toolbar).not.toBeNull();
    const addBtns = toolbar!.querySelectorAll('.add-btn');
    expect(addBtns.length).toBe(2);
    expect(addBtns[0]!.textContent).toContain('OAuth');
    expect(addBtns[1]!.textContent).toContain('Token');
  });

  it('renders type badges on family and standalone rows', () => {
    const badges = el.shadowRoot!.querySelectorAll('.type-badge');
    expect(badges.length).toBeGreaterThan(0);
  });

  it('renders status pills on rows', () => {
    const pills = el.shadowRoot!.querySelectorAll('.status-pill');
    expect(pills.length).toBeGreaterThan(0);
  });

  it('renders platform tags on child rows', () => {
    const tags = el.shadowRoot!.querySelectorAll('.platform-tag');
    expect(tags.length).toBe(2);
    expect(tags[0]!.textContent).toBe('calendar');
    expect(tags[1]!.textContent).toBe('email');
  });

  it('select all toggles all checkboxes', async () => {
    const selectAll = el.shadowRoot!.querySelector<HTMLInputElement>('.select-all input')!;
    selectAll.checked = true;
    selectAll.dispatchEvent(new Event('change'));
    await el.updateComplete;
    const checked = el.shadowRoot!.querySelectorAll('.cred-select:checked');
    expect(checked.length).toBeGreaterThan(0);
  });

  it('bulk action bar appears when items selected', async () => {
    const checkboxes = el.shadowRoot!.querySelectorAll<HTMLInputElement>('.cred-select');
    checkboxes[0]!.checked = true;
    checkboxes[0]!.dispatchEvent(new Event('change'));
    await el.updateComplete;
    const bulkBar = el.shadowRoot!.querySelector('.bulk-actions');
    expect(bulkBar).not.toBeNull();
    expect(bulkBar!.textContent).toContain('1 selected');
  });

  it('action button emits credential event', async () => {
    const handler = vi.fn();
    el.addEventListener('pages-event', handler);
    const disableBtn = el.shadowRoot!.querySelector<HTMLButtonElement>('.family-group .cred-row .action-btn')!;
    disableBtn.click();
    const detail = (handler.mock.calls[0]![0] as CustomEvent).detail;
    expect(detail.topic).toBe('credential.disable');
    expect(detail.payload.providerId).toBe('google');
  });
});
