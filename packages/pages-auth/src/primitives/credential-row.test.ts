import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import type { CredentialRecord } from '../types/credential-record.js';
import type { ProviderCredential } from '../types/provider-credential.js';
import './credential-row.js';

type RowEl = HTMLElement & {
  credential: CredentialRecord | null;
  entry: ProviderCredential | null;
  loading: boolean;
  error: string | null;
  updateComplete: Promise<boolean>;
};

const ACTIVE_KEY: CredentialRecord = {
  credentialId: 'cred-1',
  name: 'CI Pipeline Key',
  prefix: 'ak-abc...',
  credentialType: 'API_KEY',
  credentialState: 'ACTIVE',
  createdAt: '2026-01-01T00:00:00Z',
  lastUsedAt: '2026-11-01T00:00:00Z',
  expiresAt: null,
  graceExpiresAt: null,
};

const GRACE_BOT: CredentialRecord = {
  ...ACTIVE_KEY,
  credentialId: 'cred-2',
  name: 'Bot Token',
  prefix: 'bt-xyz...',
  credentialType: 'BOT_TOKEN',
  credentialState: 'GRACE_PERIOD',
  graceExpiresAt: '2026-12-20T00:00:00Z',
};

const REVOKED_PAT: CredentialRecord = {
  ...ACTIVE_KEY,
  credentialId: 'cred-3',
  name: 'Personal Token',
  prefix: 'pt-def...',
  credentialType: 'PAT',
  credentialState: 'REVOKED',
  graceExpiresAt: null,
};

describe('pages-credential-row', () => {
  let el: RowEl;

  beforeEach(async () => {
    el = document.createElement('pages-credential-row') as RowEl;
    el.credential = ACTIVE_KEY;
    document.body.appendChild(el);
    await el.updateComplete;
  });

  afterEach(() => { el.remove(); });

  it('has role="listitem" and aria-label with credential name', () => {
    expect(el.getAttribute('role')).toBe('listitem');
    expect(el.getAttribute('aria-label')).toContain('CI Pipeline Key');
  });

  it('renders name and prefix', () => {
    const text = el.shadowRoot!.textContent!;
    expect(text).toContain('CI Pipeline Key');
    expect(text).toContain('ak-abc...');
  });

  it('renders type badge for API_KEY', () => {
    const text = el.shadowRoot!.textContent!;
    expect(text).toContain('API_KEY');
  });

  it('renders ACTIVE state badge', () => {
    const text = el.shadowRoot!.textContent!;
    expect(text).toContain('ACTIVE');
  });

  it('renders type badge for BOT_TOKEN', async () => {
    el.credential = GRACE_BOT;
    await el.updateComplete;
    expect(el.shadowRoot!.textContent).toContain('BOT_TOKEN');
  });

  it('renders GRACE_PERIOD state badge and grace expiry', async () => {
    el.credential = GRACE_BOT;
    await el.updateComplete;
    const text = el.shadowRoot!.textContent!;
    expect(text).toContain('GRACE_PERIOD');
    expect(text).toContain('2026');
  });

  it('renders PAT type badge and REVOKED state badge', async () => {
    el.credential = REVOKED_PAT;
    await el.updateComplete;
    const text = el.shadowRoot!.textContent!;
    expect(text).toContain('PAT');
    expect(text).toContain('REVOKED');
  });

  it('shows Rotate and Revoke buttons for ACTIVE credentials', () => {
    expect(el.shadowRoot!.querySelector('.rotate-btn')).not.toBeNull();
    expect(el.shadowRoot!.querySelector('.revoke-btn')).not.toBeNull();
  });

  it('hides Rotate button for GRACE_PERIOD credentials', async () => {
    el.credential = GRACE_BOT;
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.rotate-btn')).toBeNull();
    expect(el.shadowRoot!.querySelector('.revoke-btn')).not.toBeNull();
  });

  it('hides both action buttons for REVOKED credentials', async () => {
    el.credential = REVOKED_PAT;
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.rotate-btn')).toBeNull();
    expect(el.shadowRoot!.querySelector('.revoke-btn')).toBeNull();
  });

  it('emits credential.rotate on Rotate click', () => {
    const handler = vi.fn();
    el.addEventListener('pages-event', handler);
    el.shadowRoot!.querySelector<HTMLButtonElement>('.rotate-btn')!.click();
    expect(handler).toHaveBeenCalledOnce();
    const detail = (handler.mock.calls[0]![0] as CustomEvent).detail;
    expect(detail.topic).toBe('credential.rotate');
    expect(detail.payload.credentialId).toBe('cred-1');
  });

  it('emits credential.revoke on Revoke click', () => {
    const handler = vi.fn();
    el.addEventListener('pages-event', handler);
    el.shadowRoot!.querySelector<HTMLButtonElement>('.revoke-btn')!.click();
    expect(handler).toHaveBeenCalledOnce();
    const detail = (handler.mock.calls[0]![0] as CustomEvent).detail;
    expect(detail.topic).toBe('credential.revoke');
    expect(detail.payload.credentialId).toBe('cred-1');
  });

  it('disables buttons when loading', async () => {
    el.loading = true;
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector<HTMLButtonElement>('.rotate-btn')!.disabled).toBe(true);
    expect(el.shadowRoot!.querySelector<HTMLButtonElement>('.revoke-btn')!.disabled).toBe(true);
  });

  it('shows error with role="alert" when error is set', async () => {
    el.error = 'Rotate failed';
    await el.updateComplete;
    const alert = el.shadowRoot!.querySelector('[role="alert"]');
    expect(alert?.textContent).toContain('Rotate failed');
  });

  it('renders nothing when credential is null', async () => {
    el.credential = null;
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.name')).toBeNull();
  });

  it('removes aria-label when credential is set to null', async () => {
    expect(el.getAttribute('aria-label')).toBeTruthy();
    el.credential = null;
    await el.updateComplete;
    expect(el.getAttribute('aria-label')).toBeNull();
  });

  it('Rotate button has contextual aria-label', () => {
    const btn = el.shadowRoot!.querySelector<HTMLButtonElement>('.rotate-btn')!;
    expect(btn.getAttribute('aria-label')).toContain('CI Pipeline Key');
  });

  it('Revoke button has contextual aria-label', () => {
    const btn = el.shadowRoot!.querySelector<HTMLButtonElement>('.revoke-btn')!;
    expect(btn.getAttribute('aria-label')).toContain('CI Pipeline Key');
  });
});

describe('credential-row with ProviderCredential entry', () => {
  const OAUTH_ENTRY: ProviderCredential = {
    kind: 'oauth',
    providerId: 'google',
    connection: {
      provider: 'google',
      status: 'CONNECTED',
      grantedScopes: ['email', 'profile'],
      missingScopes: [],
      connectedAt: '2026-01-01T00:00:00Z',
      name: 'default',
      isDefault: true,
      email: 'mark@gmail.com',
    },
  };

  const NAMED_OAUTH_ENTRY: ProviderCredential = {
    kind: 'oauth',
    providerId: 'google',
    connection: {
      provider: 'google',
      status: 'CONNECTED',
      grantedScopes: ['email', 'profile'],
      missingScopes: [],
      connectedAt: '2026-01-01T00:00:00Z',
      name: 'Work',
      isDefault: false,
      email: 'mark@company.com',
    },
  };

  const DISCONNECTED_ENTRY: ProviderCredential = {
    kind: 'oauth',
    providerId: 'slack',
    connection: {
      provider: 'slack',
      status: 'DISCONNECTED',
      grantedScopes: [],
      missingScopes: [],
      connectedAt: null,
      name: 'default',
      isDefault: true,
      email: null,
    },
  };

  const GENERATED_ENTRY: ProviderCredential = {
    kind: 'generated',
    credential: ACTIVE_KEY,
  };

  let el: RowEl;

  beforeEach(async () => {
    el = document.createElement('pages-credential-row') as RowEl;
    document.body.appendChild(el);
    await el.updateComplete;
  });

  afterEach(() => { el.remove(); });

  it('renders OAuth connection status when kind=oauth', async () => {
    el.entry = OAUTH_ENTRY;
    await el.updateComplete;
    expect(el.shadowRoot!.textContent).toContain('Connected');
  });

  it('renders Disconnect button for connected OAuth', async () => {
    el.entry = OAUTH_ENTRY;
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.action-btn')?.textContent?.trim()).toBe('Disconnect');
  });

  it('renders Connect button for disconnected OAuth', async () => {
    el.entry = DISCONNECTED_ENTRY;
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.action-btn')?.textContent?.trim()).toBe('Connect');
  });

  it('renders credential state machine for kind=generated', async () => {
    el.entry = GENERATED_ENTRY;
    await el.updateComplete;
    expect(el.shadowRoot!.textContent).toContain('ACTIVE');
    expect(el.shadowRoot!.textContent).toContain('API_KEY');
  });

  it('shows Rotate and Revoke for active generated credential', async () => {
    el.entry = GENERATED_ENTRY;
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.rotate-btn')).not.toBeNull();
    expect(el.shadowRoot!.querySelector('.revoke-btn')).not.toBeNull();
  });

  it('emits connection.disconnect for OAuth disconnect', async () => {
    el.entry = OAUTH_ENTRY;
    await el.updateComplete;
    const handler = vi.fn();
    el.addEventListener('pages-event', handler);
    el.shadowRoot!.querySelector<HTMLButtonElement>('.action-btn')!.click();
    const detail = (handler.mock.calls[0]![0] as CustomEvent).detail;
    expect(detail.topic).toBe('connection.disconnect');
    expect(detail.payload.provider).toBe('google');
  });

  it('emits connection.connect for disconnected OAuth', async () => {
    el.entry = DISCONNECTED_ENTRY;
    await el.updateComplete;
    const handler = vi.fn();
    el.addEventListener('pages-event', handler);
    el.shadowRoot!.querySelector<HTMLButtonElement>('.action-btn')!.click();
    const detail = (handler.mock.calls[0]![0] as CustomEvent).detail;
    expect(detail.topic).toBe('connection.connect');
    expect(detail.payload.provider).toBe('slack');
  });

  it('emits credential.rotate via entry prop for generated credential', async () => {
    el.entry = GENERATED_ENTRY;
    await el.updateComplete;
    const handler = vi.fn();
    el.addEventListener('pages-event', handler);
    el.shadowRoot!.querySelector<HTMLButtonElement>('.rotate-btn')!.click();
    const detail = (handler.mock.calls[0]![0] as CustomEvent).detail;
    expect(detail.topic).toBe('credential.rotate');
    expect(detail.payload.credentialId).toBe('cred-1');
  });

  it('emits credential.revoke via entry prop for generated credential', async () => {
    el.entry = GENERATED_ENTRY;
    await el.updateComplete;
    const handler = vi.fn();
    el.addEventListener('pages-event', handler);
    el.shadowRoot!.querySelector<HTMLButtonElement>('.revoke-btn')!.click();
    const detail = (handler.mock.calls[0]![0] as CustomEvent).detail;
    expect(detail.topic).toBe('credential.revoke');
    expect(detail.payload.credentialId).toBe('cred-1');
  });

  it('renders Delete button on OAuth credential row', async () => {
    el.entry = OAUTH_ENTRY;
    await el.updateComplete;
    const deleteBtn = el.shadowRoot!.querySelector<HTMLButtonElement>('.delete-btn');
    expect(deleteBtn).not.toBeNull();
    expect(deleteBtn!.textContent!.trim()).toBe('Delete');
  });

  it('renders Delete button on generated credential row', async () => {
    el.entry = GENERATED_ENTRY;
    await el.updateComplete;
    const deleteBtn = el.shadowRoot!.querySelector<HTMLButtonElement>('.delete-btn');
    expect(deleteBtn).not.toBeNull();
    expect(deleteBtn!.textContent!.trim()).toBe('Delete');
  });

  it('emits credential.delete with provider, kind, and connectionName for OAuth credential', async () => {
    el.entry = OAUTH_ENTRY;
    await el.updateComplete;
    const handler = vi.fn();
    el.addEventListener('pages-event', handler);
    el.shadowRoot!.querySelector<HTMLButtonElement>('.delete-btn')!.click();
    const detail = (handler.mock.calls[0]![0] as CustomEvent).detail;
    expect(detail.topic).toBe('credential.delete');
    expect(detail.payload.provider).toBe('google');
    expect(detail.payload.kind).toBe('oauth');
    expect(detail.payload.connectionName).toBe('default');
  });

  it('shows email as label when connection name is default', async () => {
    el.entry = OAUTH_ENTRY;
    await el.updateComplete;
    const nameEl = el.shadowRoot!.querySelector('.name');
    expect(nameEl).not.toBeNull();
    expect(nameEl!.textContent!.trim()).toBe('mark@gmail.com');
  });

  it('shows no label when name is default and email is null', async () => {
    el.entry = DISCONNECTED_ENTRY;
    await el.updateComplete;
    const nameEl = el.shadowRoot!.querySelector('.name');
    expect(nameEl).toBeNull();
  });

  it('renders user-given connection name for named OAuth entry', async () => {
    el.entry = NAMED_OAUTH_ENTRY;
    await el.updateComplete;
    const nameEl = el.shadowRoot!.querySelector('.name');
    expect(nameEl).not.toBeNull();
    expect(nameEl!.textContent!.trim()).toBe('Work');
  });

  it('emits disconnect with connectionName for OAuth action', async () => {
    el.entry = NAMED_OAUTH_ENTRY;
    await el.updateComplete;
    const handler = vi.fn();
    el.addEventListener('pages-event', handler);
    el.shadowRoot!.querySelector<HTMLButtonElement>('.action-btn')!.click();
    const detail = (handler.mock.calls[0]![0] as CustomEvent).detail;
    expect(detail.topic).toBe('connection.disconnect');
    expect(detail.payload.connectionName).toBe('Work');
  });

  it('emits credential.delete with credentialId for generated credential', async () => {
    el.entry = GENERATED_ENTRY;
    await el.updateComplete;
    const handler = vi.fn();
    el.addEventListener('pages-event', handler);
    el.shadowRoot!.querySelector<HTMLButtonElement>('.delete-btn')!.click();
    const detail = (handler.mock.calls[0]![0] as CustomEvent).detail;
    expect(detail.topic).toBe('credential.delete');
    expect(detail.payload.credentialId).toBe('cred-1');
  });

  it('disables Delete button when loading', async () => {
    el.entry = OAUTH_ENTRY;
    el.loading = true;
    await el.updateComplete;
    const deleteBtn = el.shadowRoot!.querySelector<HTMLButtonElement>('.delete-btn');
    expect(deleteBtn!.disabled).toBe(true);
  });
});
