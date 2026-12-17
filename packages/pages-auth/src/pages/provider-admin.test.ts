import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import type { ProviderConfig } from '../types/provider.js';
import './provider-admin.js';

type AdminEl = HTMLElement & {
  providers: readonly ProviderConfig[];
  updateComplete: Promise<boolean>;
};

const PROVIDERS: ProviderConfig[] = [
  { providerId: 'google', displayName: 'Google', type: 'oauth' },
  { providerId: 'slack', displayName: 'Slack', type: 'oauth', configured: false },
];

describe('pages-provider-admin', () => {
  let el: AdminEl;

  beforeEach(async () => {
    el = document.createElement('pages-provider-admin') as AdminEl;
    el.providers = PROVIDERS;
    document.body.appendChild(el);
    await el.updateComplete;
  });

  afterEach(() => { el.remove(); });

  it('has role="region" and aria-label', () => {
    expect(el.getAttribute('role')).toBe('region');
    expect(el.getAttribute('aria-label')).toBe('Provider administration');
  });

  it('renders a config row for each provider', () => {
    const rows = el.shadowRoot!.querySelectorAll('.admin-row');
    expect(rows.length).toBe(2);
  });

  it('shows client ID and client secret inputs in config form', async () => {
    const rows = el.shadowRoot!.querySelectorAll('.admin-row');
    rows[0]!.querySelector<HTMLButtonElement>('.configure-btn')?.click();
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('#admin-client-id')).not.toBeNull();
    expect(el.shadowRoot!.querySelector('#admin-client-secret')).not.toBeNull();
  });

  it('save emits connection.configure with provider, clientId, clientSecret', async () => {
    const rows = el.shadowRoot!.querySelectorAll('.admin-row');
    rows[0]!.querySelector<HTMLButtonElement>('.configure-btn')?.click();
    await el.updateComplete;

    const idInput = el.shadowRoot!.querySelector<HTMLInputElement>('#admin-client-id')!;
    const secretInput = el.shadowRoot!.querySelector<HTMLInputElement>('#admin-client-secret')!;
    idInput.value = 'my-client-id';
    idInput.dispatchEvent(new Event('input'));
    secretInput.value = 'my-client-secret';
    secretInput.dispatchEvent(new Event('input'));
    await el.updateComplete;

    const handler = vi.fn();
    el.addEventListener('pages-event', handler);
    el.shadowRoot!.querySelector<HTMLButtonElement>('.save-config-btn')!.click();
    await el.updateComplete;

    const detail = (handler.mock.calls[0]![0] as CustomEvent).detail;
    expect(detail.topic).toBe('connection.configure');
    expect(detail.payload.provider).toBe('google');
    expect(detail.payload.clientId).toBe('my-client-id');
    expect(detail.payload.clientSecret).toBe('my-client-secret');
  });

  it('filters out webauthn providers', async () => {
    el.providers = [...PROVIDERS, { providerId: 'passkey', displayName: 'Passkey', type: 'webauthn' }];
    await el.updateComplete;
    const rows = el.shadowRoot!.querySelectorAll('.admin-row');
    expect(rows.length).toBe(2);
  });

  it('shows configured status badge', () => {
    const rows = el.shadowRoot!.querySelectorAll('.admin-row');
    const googleStatus = rows[0]!.querySelector('.config-status');
    const slackStatus = rows[1]!.querySelector('.config-status');
    expect(googleStatus?.textContent?.trim()).toBe('Configured');
    expect(slackStatus?.textContent?.trim()).toBe('Not configured');
  });

  it('cancel closes the config form', async () => {
    const rows = el.shadowRoot!.querySelectorAll('.admin-row');
    rows[0]!.querySelector<HTMLButtonElement>('.configure-btn')?.click();
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('#admin-client-id')).not.toBeNull();

    el.shadowRoot!.querySelector<HTMLButtonElement>('.cancel-config-btn')!.click();
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('#admin-client-id')).toBeNull();
  });
});
