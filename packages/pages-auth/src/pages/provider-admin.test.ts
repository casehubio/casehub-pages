import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import type { ProviderConfig, ProviderFieldInfo } from '../types/provider.js';
import './provider-admin.js';

type AdminEl = HTMLElement & {
  providers: readonly ProviderConfig[];
  updateComplete: Promise<boolean>;
};

const PROVIDERS: ProviderConfig[] = [
  { providerId: 'google', displayName: 'Google', type: 'oauth' },
  { providerId: 'slack', displayName: 'Slack', type: 'oauth', configured: false },
];

const TWILIO_FIELDS: ProviderFieldInfo[] = [
  { name: 'account-sid', description: 'Account SID', required: true, sensitive: false, help: 'Your Twilio Account SID', configured: false, source: null },
  { name: 'auth-token', description: 'Auth Token', required: true, sensitive: true, help: 'Your Twilio Auth Token', configured: false, source: null },
];

const SIGNAL_FIELDS: ProviderFieldInfo[] = [
  { name: 'api-url', description: 'API URL', required: true, sensitive: false, help: 'Signal API endpoint', configured: true, source: 'environment' },
  { name: 'number', description: 'Phone Number', required: true, sensitive: false, help: '+1234567890', configured: false, source: null },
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

  it('renders default client-id and client-secret fields when no fields array', async () => {
    const rows = el.shadowRoot!.querySelectorAll('.admin-row');
    rows[0]!.querySelector<HTMLButtonElement>('.configure-btn')?.click();
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('#admin-client-id')).not.toBeNull();
    expect(el.shadowRoot!.querySelector('#admin-client-secret')).not.toBeNull();
  });

  it('renders dynamic fields from provider fields array', async () => {
    el.providers = [{ providerId: 'twilio', displayName: 'Twilio', type: 'oauth', fields: TWILIO_FIELDS }];
    await el.updateComplete;
    el.shadowRoot!.querySelector<HTMLButtonElement>('.configure-btn')?.click();
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('#admin-account-sid')).not.toBeNull();
    expect(el.shadowRoot!.querySelector('#admin-auth-token')).not.toBeNull();
    expect(el.shadowRoot!.querySelector('#admin-client-id')).toBeNull();
  });

  it('save emits connection.configure with fields map', async () => {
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
    expect(detail.payload.fields).toEqual({ 'client-id': 'my-client-id', 'client-secret': 'my-client-secret' });
  });

  it('renders required indicator for required fields', async () => {
    el.providers = [{ providerId: 'twilio', displayName: 'Twilio', type: 'oauth', fields: TWILIO_FIELDS }];
    await el.updateComplete;
    el.shadowRoot!.querySelector<HTMLButtonElement>('.configure-btn')?.click();
    await el.updateComplete;
    const marks = el.shadowRoot!.querySelectorAll('.required-mark');
    expect(marks.length).toBe(2);
  });

  it('renders read-only input with source badge for environment fields', async () => {
    el.providers = [{ providerId: 'signal', displayName: 'Signal', type: 'signal', fields: SIGNAL_FIELDS }];
    await el.updateComplete;
    el.shadowRoot!.querySelector<HTMLButtonElement>('.configure-btn')?.click();
    await el.updateComplete;
    const apiUrlInput = el.shadowRoot!.querySelector<HTMLInputElement>('#admin-api-url')!;
    expect(apiUrlInput.readOnly).toBe(true);
    const badge = el.shadowRoot!.querySelector('.source-badge');
    expect(badge).not.toBeNull();
    expect(badge?.textContent?.trim()).toBe('environment');
  });

  it('renders sensitive fields as password inputs', async () => {
    el.providers = [{ providerId: 'twilio', displayName: 'Twilio', type: 'oauth', fields: TWILIO_FIELDS }];
    await el.updateComplete;
    el.shadowRoot!.querySelector<HTMLButtonElement>('.configure-btn')?.click();
    await el.updateComplete;
    const sidInput = el.shadowRoot!.querySelector<HTMLInputElement>('#admin-account-sid')!;
    const tokenInput = el.shadowRoot!.querySelector<HTMLInputElement>('#admin-auth-token')!;
    expect(sidInput.type).toBe('text');
    expect(tokenInput.type).toBe('password');
  });

  it('shows setup info (instructions and console link) above form', async () => {
    el.providers = [{
      providerId: 'slack', displayName: 'Slack', type: 'oauth',
      setupInfo: { consoleUrl: 'https://api.slack.com/apps', consoleLabel: 'Slack Apps', instructions: 'Create an app first.' },
    }];
    await el.updateComplete;
    el.shadowRoot!.querySelector<HTMLButtonElement>('.configure-btn')?.click();
    await el.updateComplete;
    const setupInfo = el.shadowRoot!.querySelector('.setup-info')!;
    expect(setupInfo).not.toBeNull();
    expect(setupInfo.textContent).toContain('Create an app first.');
    const link = setupInfo.querySelector('a')!;
    expect(link.href).toBe('https://api.slack.com/apps');
    expect(link.textContent).toContain('Slack Apps');
  });

  it('blocks save when required fields are empty', async () => {
    el.providers = [{ providerId: 'twilio', displayName: 'Twilio', type: 'oauth', fields: TWILIO_FIELDS }];
    await el.updateComplete;
    el.shadowRoot!.querySelector<HTMLButtonElement>('.configure-btn')?.click();
    await el.updateComplete;

    const handler = vi.fn();
    el.addEventListener('pages-event', handler);
    el.shadowRoot!.querySelector<HTMLButtonElement>('.save-config-btn')!.click();
    await el.updateComplete;
    expect(handler).not.toHaveBeenCalled();
  });

  it('pre-fills non-sensitive credential values when expanding', async () => {
    el.providers = [{
      providerId: 'google', displayName: 'Google', type: 'oauth',
      credentials: { clientId: 'existing-id', clientSecret: 'existing-secret' },
    }];
    await el.updateComplete;
    el.shadowRoot!.querySelector<HTMLButtonElement>('.configure-btn')?.click();
    await el.updateComplete;
    const idInput = el.shadowRoot!.querySelector<HTMLInputElement>('#admin-client-id')!;
    expect(idInput.value).toBe('existing-id');
    const secretInput = el.shadowRoot!.querySelector<HTMLInputElement>('#admin-client-secret')!;
    expect(secretInput.value).toBe('');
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
