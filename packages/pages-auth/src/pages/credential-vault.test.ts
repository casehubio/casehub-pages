import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import type { CredentialRecord, CreatedCredentialDetail } from '../types/credential-record.js';
import './credential-vault.js';

type VaultEl = HTMLElement & {
  credentials: readonly CredentialRecord[];
  createdSecret: CreatedCredentialDetail | null;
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
  lastUsedAt: null,
  expiresAt: null,
  graceExpiresAt: null,
};

const BOT_TOKEN: CredentialRecord = {
  credentialId: 'cred-2',
  name: 'Automation Bot',
  prefix: 'bt-xyz...',
  credentialType: 'BOT_TOKEN',
  credentialState: 'ACTIVE',
  createdAt: '2026-06-01T00:00:00Z',
  lastUsedAt: null,
  expiresAt: null,
  graceExpiresAt: null,
};

describe('pages-credential-vault', () => {
  let el: VaultEl;

  beforeEach(async () => {
    el = document.createElement('pages-credential-vault') as VaultEl;
    document.body.appendChild(el);
    await el.updateComplete;
  });

  afterEach(() => { el.remove(); });

  it('has role="region" and aria-label', () => {
    expect(el.getAttribute('role')).toBe('region');
    expect(el.getAttribute('aria-label')).toBeTruthy();
  });

  it('shows empty state when credentials is empty', () => {
    expect(el.shadowRoot!.textContent).toContain('No credentials');
  });

  it('renders credential rows for each credential', async () => {
    el.credentials = [ACTIVE_KEY, BOT_TOKEN];
    await el.updateComplete;
    const rows = el.shadowRoot!.querySelectorAll('pages-credential-row');
    expect(rows.length).toBe(2);
  });

  it('shows loading indicator when loading is true', async () => {
    el.loading = true;
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('[aria-busy="true"]')).not.toBeNull();
  });

  it('does not show empty state while loading', async () => {
    el.loading = true;
    await el.updateComplete;
    expect(el.shadowRoot!.textContent).not.toContain('No credentials');
  });

  it('shows error with role="alert" when error is set', async () => {
    el.error = 'Failed to load credentials';
    await el.updateComplete;
    const alert = el.shadowRoot!.querySelector('[role="alert"]');
    expect(alert?.textContent).toContain('Failed to load credentials');
  });

  it('renders "New credential" button', () => {
    expect(el.shadowRoot!.querySelector('.new-credential-btn')).not.toBeNull();
  });

  it('opens create form on "New credential" click', async () => {
    el.shadowRoot!.querySelector<HTMLButtonElement>('.new-credential-btn')!.click();
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.create-form')).not.toBeNull();
  });

  it('create form has type selector with API_KEY, BOT_TOKEN, PAT', async () => {
    el.shadowRoot!.querySelector<HTMLButtonElement>('.new-credential-btn')!.click();
    await el.updateComplete;
    const select = el.shadowRoot!.querySelector<HTMLSelectElement>('.type-select');
    expect(select).not.toBeNull();
    const options = Array.from(select!.options).map(o => o.value);
    expect(options).toContain('API_KEY');
    expect(options).toContain('BOT_TOKEN');
    expect(options).toContain('PAT');
  });

  it('create form emits credential.create-request on submit', async () => {
    const handler = vi.fn();
    el.addEventListener('pages-event', handler);

    el.shadowRoot!.querySelector<HTMLButtonElement>('.new-credential-btn')!.click();
    await el.updateComplete;

    const nameInput = el.shadowRoot!.querySelector<HTMLInputElement>('.name-input');
    nameInput!.value = 'My Key';
    nameInput!.dispatchEvent(new Event('input'));
    await el.updateComplete;

    el.shadowRoot!.querySelector<HTMLButtonElement>('.submit-btn')!.click();
    await el.updateComplete;

    expect(handler).toHaveBeenCalledOnce();
    const detail = (handler.mock.calls[0]![0] as CustomEvent).detail;
    expect(detail.topic).toBe('credential.create-request');
    expect(detail.payload.name).toBe('My Key');
    expect(['API_KEY', 'BOT_TOKEN', 'PAT']).toContain(detail.payload.credentialType);
  });

  it('cancel button closes create form', async () => {
    el.shadowRoot!.querySelector<HTMLButtonElement>('.new-credential-btn')!.click();
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.create-form')).not.toBeNull();

    el.shadowRoot!.querySelector<HTMLButtonElement>('.cancel-btn')!.click();
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.create-form')).toBeNull();
  });

  it('shows secret panel when createdSecret is set', async () => {
    el.createdSecret = {
      credential: ACTIVE_KEY,
      secret: 'sk-super-secret-value',
    };
    await el.updateComplete;
    const panel = el.shadowRoot!.querySelector('.secret-panel');
    expect(panel).not.toBeNull();
    expect(panel!.textContent).toContain('sk-super-secret-value');
  });

  it('secret panel has copy button', async () => {
    el.createdSecret = { credential: ACTIVE_KEY, secret: 'sk-secret' };
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.copy-secret-btn')).not.toBeNull();
  });

  it('dismiss button emits credential.secret-dismissed with credentialId', async () => {
    const handler = vi.fn();
    el.addEventListener('pages-event', handler);
    el.createdSecret = { credential: ACTIVE_KEY, secret: 'sk-secret' };
    await el.updateComplete;

    el.shadowRoot!.querySelector<HTMLButtonElement>('.dismiss-secret-btn')!.click();
    await el.updateComplete;

    expect(handler).toHaveBeenCalledOnce();
    const detail = (handler.mock.calls[0]![0] as CustomEvent).detail;
    expect(detail.topic).toBe('credential.secret-dismissed');
    expect(detail.payload.credentialId).toBe('cred-1');
  });

  it('passes loading=true to the row whose id is in loadingCredentialIds', async () => {
    el.credentials = [ACTIVE_KEY, BOT_TOKEN];
    el.loadingCredentialIds = new Set([ACTIVE_KEY.credentialId]);
    await el.updateComplete;
    const rows = el.shadowRoot!.querySelectorAll('pages-credential-row') as NodeListOf<HTMLElement & { loading: boolean }>;
    expect(rows[0]!.loading).toBe(true);
    expect(rows[1]!.loading).toBe(false);
  });

  it('passes error to the row whose id is in errorsByCredentialId', async () => {
    el.credentials = [ACTIVE_KEY, BOT_TOKEN];
    el.errorsByCredentialId = new Map([[ACTIVE_KEY.credentialId, 'Rotate failed']]);
    await el.updateComplete;
    const rows = el.shadowRoot!.querySelectorAll('pages-credential-row') as NodeListOf<HTMLElement & { error: string | null }>;
    expect(rows[0]!.error).toBe('Rotate failed');
    expect(rows[1]!.error).toBeNull();
  });

  it('dismiss button hides secret panel immediately (optimistic)', async () => {
    el.createdSecret = { credential: ACTIVE_KEY, secret: 'sk-secret' };
    await el.updateComplete;

    el.shadowRoot!.querySelector<HTMLButtonElement>('.dismiss-secret-btn')!.click();
    await el.updateComplete;

    expect(el.shadowRoot!.querySelector('.secret-panel')).toBeNull();
  });
});
