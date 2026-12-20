import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import type { ServiceConnection } from '../types/connection.js';
import type { ProviderConfig } from '../types/provider.js';
import type { ProviderRow } from '../types/provider-credential.js';
import './provider-status-row.js';

type ProviderStatusRowEl = HTMLElement & {
  connection: ServiceConnection;
  providerConfig: ProviderConfig | null;
  loading: boolean;
  error: string | null;
  updateComplete: Promise<boolean>;
};

const connected: ServiceConnection = {
  provider: 'google',
  status: 'CONNECTED',
  grantedScopes: ['email', 'profile'],
  missingScopes: [],
  connectedAt: '2026-01-01T00:00:00Z',
};

const partial: ServiceConnection = {
  provider: 'github',
  status: 'PARTIAL',
  grantedScopes: ['read:user'],
  missingScopes: ['repo', 'workflow'],
  connectedAt: '2026-01-01T00:00:00Z',
};

const disconnected: ServiceConnection = {
  provider: 'slack',
  status: 'DISCONNECTED',
  grantedScopes: [],
  missingScopes: [],
  connectedAt: null,
};

describe('pages-provider-status-row', () => {
  let el: ProviderStatusRowEl;

  beforeEach(async () => {
    el = document.createElement('pages-provider-status-row') as ProviderStatusRowEl;
    el.connection = connected;
    document.body.appendChild(el);
    await el.updateComplete;
  });

  afterEach(() => { el.remove(); });

  it('has aria-label with provider name and status', () => {
    expect(el.getAttribute('aria-label')).toBe('Google — Connected');
  });

  it('renders status badge with correct text for CONNECTED', () => {
    const badge = el.shadowRoot!.querySelector('.status-badge');
    expect(badge).not.toBeNull();
    expect(badge!.textContent!.trim()).toBe('Connected');
  });

  it('renders status badge for PARTIAL', async () => {
    el.connection = partial;
    await el.updateComplete;
    const badge = el.shadowRoot!.querySelector('.status-badge');
    expect(badge!.textContent!.trim()).toBe('Partial');
  });

  it('renders status badge for DISCONNECTED', async () => {
    el.connection = disconnected;
    await el.updateComplete;
    const badge = el.shadowRoot!.querySelector('.status-badge');
    expect(badge!.textContent!.trim()).toBe('Disconnected');
  });

  it('shows Disconnect button for CONNECTED status', () => {
    const btn = el.shadowRoot!.querySelector('.action-btn');
    expect(btn!.textContent!.trim()).toBe('Disconnect');
  });

  it('shows Grant Access button for PARTIAL status', async () => {
    el.connection = partial;
    await el.updateComplete;
    const btn = el.shadowRoot!.querySelector('.action-btn');
    expect(btn!.textContent!.trim()).toBe('Grant Access');
  });

  it('shows Connect button for DISCONNECTED status', async () => {
    el.connection = disconnected;
    await el.updateComplete;
    const btn = el.shadowRoot!.querySelector('.action-btn');
    expect(btn!.textContent!.trim()).toBe('Connect');
  });

  it('emits connection.disconnect on Disconnect click', () => {
    const handler = vi.fn();
    el.addEventListener('pages-event', handler);
    el.shadowRoot!.querySelector<HTMLButtonElement>('.action-btn')!.click();
    expect(handler).toHaveBeenCalledOnce();
    const detail = (handler.mock.calls[0]![0] as CustomEvent).detail;
    expect(detail.topic).toBe('connection.disconnect');
    expect(detail.payload.provider).toBe('google');
  });

  it('emits connection.consent with missingScopes for PARTIAL', async () => {
    el.connection = partial;
    await el.updateComplete;
    const handler = vi.fn();
    el.addEventListener('pages-event', handler);
    el.shadowRoot!.querySelector<HTMLButtonElement>('.action-btn')!.click();
    expect(handler).toHaveBeenCalledOnce();
    const detail = (handler.mock.calls[0]![0] as CustomEvent).detail;
    expect(detail.topic).toBe('connection.consent');
    expect(detail.payload.provider).toBe('github');
    expect(detail.payload.missingScopes).toEqual(['repo', 'workflow']);
  });

  it('emits connection.connect for DISCONNECTED', async () => {
    el.connection = disconnected;
    await el.updateComplete;
    const handler = vi.fn();
    el.addEventListener('pages-event', handler);
    el.shadowRoot!.querySelector<HTMLButtonElement>('.action-btn')!.click();
    expect(handler).toHaveBeenCalledOnce();
    const detail = (handler.mock.calls[0]![0] as CustomEvent).detail;
    expect(detail.topic).toBe('connection.connect');
    expect(detail.payload.provider).toBe('slack');
  });

  it('renders scope-list with granted and missing scopes', () => {
    const scopeList = el.shadowRoot!.querySelector('pages-scope-list');
    expect(scopeList).not.toBeNull();
  });

  it('updates aria-label when connection changes', async () => {
    el.connection = partial;
    await el.updateComplete;
    expect(el.getAttribute('aria-label')).toBe('GitHub — Partial');
  });

  it('uses providerConfig.displayName over brand registry when set', async () => {
    el.providerConfig = { providerId: 'google', displayName: 'Google Workspace', type: 'oauth' };
    await el.updateComplete;
    expect(el.getAttribute('aria-label')).toBe('Google Workspace — Connected');
    const name = el.shadowRoot!.querySelector('.provider-name');
    expect(name!.textContent!.trim()).toBe('Google Workspace');
  });

  it('falls back to brand registry when providerConfig is null', async () => {
    el.providerConfig = null;
    await el.updateComplete;
    expect(el.getAttribute('aria-label')).toBe('Google — Connected');
  });

  it('shows loading overlay when loading=true', async () => {
    el.loading = true;
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.loading-overlay')).not.toBeNull();
    expect(el.shadowRoot!.querySelector('.action-btn')!.hasAttribute('disabled')).toBe(true);
  });

  it('shows error message when error is set', async () => {
    el.error = 'Failed to disconnect';
    await el.updateComplete;
    const errorEl = el.shadowRoot!.querySelector('.error-msg');
    expect(errorEl).not.toBeNull();
    expect(errorEl!.textContent).toContain('Failed to disconnect');
  });

  it('renders nothing when connection is null', async () => {
    const nullEl = document.createElement('pages-provider-status-row') as typeof el;
    document.body.appendChild(nullEl);
    await nullEl.updateComplete;
    expect(nullEl.shadowRoot!.querySelector('.info')).toBeNull();
    nullEl.remove();
  });
});

describe('provider-status-row — unified mode', () => {
  type UnifiedEl = HTMLElement & {
    providerRow: ProviderRow | null;
    updateComplete: Promise<boolean>;
  };

  let el: UnifiedEl;

  beforeEach(async () => {
    el = document.createElement('pages-provider-status-row') as UnifiedEl;
    document.body.appendChild(el);
    await el.updateComplete;
  });

  afterEach(() => { el.remove(); });

  it('renders credential-row for each credential in providerRow', async () => {
    el.providerRow = {
      config: { providerId: 'google', displayName: 'Google', type: 'oauth' },
      providerId: 'google',
      displayName: 'Google',
      credentials: [
        { kind: 'oauth', providerId: 'google', connection: { provider: 'google', status: 'CONNECTED', grantedScopes: ['email'], missingScopes: [], connectedAt: '2026-01-01T00:00:00Z' } },
      ],
    };
    await el.updateComplete;
    const rows = el.shadowRoot!.querySelectorAll('pages-credential-row');
    expect(rows.length).toBe(1);
  });

  it('shows + OAuth button when provider is configured', async () => {
    el.providerRow = {
      config: { providerId: 'google', displayName: 'Google', type: 'oauth' },
      providerId: 'google',
      displayName: 'Google',
      credentials: [],
    };
    await el.updateComplete;
    const btns = Array.from(el.shadowRoot!.querySelectorAll<HTMLButtonElement>('.add-btn'));
    expect(btns.some(b => b.textContent!.trim() === '+ OAuth')).toBe(true);
    expect(btns.some(b => b.textContent!.trim() === '+ Token')).toBe(true);
  });

  it('hides + OAuth button when configured === false', async () => {
    el.providerRow = {
      config: { providerId: 'slack', displayName: 'Slack', type: 'oauth', configured: false },
      providerId: 'slack',
      displayName: 'Slack',
      credentials: [],
    };
    await el.updateComplete;
    const btns = Array.from(el.shadowRoot!.querySelectorAll<HTMLButtonElement>('.add-btn'));
    expect(btns.some(b => b.textContent!.trim() === '+ OAuth')).toBe(false);
    expect(btns.some(b => b.textContent!.trim() === '+ Token')).toBe(true);
  });

  it('always shows + Token button', async () => {
    el.providerRow = {
      config: { providerId: 'slack', displayName: 'Slack', type: 'oauth', configured: false },
      providerId: 'slack',
      displayName: 'Slack',
      credentials: [],
    };
    await el.updateComplete;
    const btns = Array.from(el.shadowRoot!.querySelectorAll<HTMLButtonElement>('.add-btn'));
    expect(btns.some(b => b.textContent!.trim() === '+ Token')).toBe(true);
  });

  it('no longer renders setup-panel in unified mode', async () => {
    el.providerRow = {
      config: { providerId: 'google', displayName: 'Google', type: 'oauth' },
      providerId: 'google',
      displayName: 'Google',
      credentials: [],
    };
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.setup-panel')).toBeNull();
  });

  it('emits connection.connect when + OAuth is clicked', async () => {
    el.providerRow = {
      config: { providerId: 'google', displayName: 'Google', type: 'oauth' },
      providerId: 'google',
      displayName: 'Google',
      credentials: [],
    };
    await el.updateComplete;
    const handler = vi.fn();
    el.addEventListener('pages-event', handler);
    const oauthBtn = Array.from(el.shadowRoot!.querySelectorAll<HTMLButtonElement>('.add-btn'))
      .find(b => b.textContent!.trim() === '+ OAuth');
    oauthBtn!.click();
    expect(handler).toHaveBeenCalledOnce();
    const detail = (handler.mock.calls[0]![0] as CustomEvent).detail;
    expect(detail.topic).toBe('connection.connect');
    expect(detail.payload.provider).toBe('google');
  });

  it('shows paste form directly when + Token is clicked', async () => {
    el.providerRow = {
      config: { providerId: 'slack', displayName: 'Slack', type: 'oauth', configured: false },
      providerId: 'slack',
      displayName: 'Slack',
      credentials: [],
    };
    await el.updateComplete;
    const tokenBtn = Array.from(el.shadowRoot!.querySelectorAll<HTMLButtonElement>('.add-btn'))
      .find(b => b.textContent!.trim() === '+ Token');
    tokenBtn!.click();
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.paste-form')).not.toBeNull();
    expect(el.shadowRoot!.querySelector('.paste-secret')).not.toBeNull();
  });

  it('emits credential.paste-request with form data on save', async () => {
    el.providerRow = {
      config: { providerId: 'slack', displayName: 'Slack', type: 'oauth', configured: false },
      providerId: 'slack',
      displayName: 'Slack',
      credentials: [],
    };
    await el.updateComplete;
    const tokenBtn = Array.from(el.shadowRoot!.querySelectorAll<HTMLButtonElement>('.add-btn'))
      .find(b => b.textContent!.trim() === '+ Token');
    tokenBtn!.click();
    await el.updateComplete;

    const secretInput = el.shadowRoot!.querySelector<HTMLInputElement>('.paste-secret')!;
    const nameInput = el.shadowRoot!.querySelector<HTMLInputElement>('.paste-name')!;
    secretInput.value = 'xoxb-secret';
    secretInput.dispatchEvent(new Event('input'));
    nameInput.value = 'Slack Bot';
    nameInput.dispatchEvent(new Event('input'));
    await el.updateComplete;

    const handler = vi.fn();
    el.addEventListener('pages-event', handler);
    const saveBtn = Array.from(el.shadowRoot!.querySelectorAll<HTMLButtonElement>('.method-btn'))
      .find(b => b.textContent?.includes('Save'));
    saveBtn!.click();

    const detail = (handler.mock.calls[0]![0] as CustomEvent).detail;
    expect(detail.topic).toBe('credential.paste-request');
    expect(detail.payload.providerId).toBe('slack');
    expect(detail.payload.secret).toBe('xoxb-secret');
    expect(detail.payload.name).toBe('Slack Bot');
  });

  it('renders Discord row with brand icon and supports BOT_TOKEN paste', async () => {
    el.providerRow = {
      config: { providerId: 'discord', displayName: 'Discord', type: 'oauth' },
      providerId: 'discord',
      displayName: 'Discord',
      credentials: [],
    };
    await el.updateComplete;

    expect(el.getAttribute('aria-label')).toBe('Discord credentials');
    const icon = el.shadowRoot!.querySelector('.icon');
    expect(icon).not.toBeNull();
    expect(icon!.innerHTML).toContain('svg');
    expect(el.shadowRoot!.querySelector('.provider-name')!.textContent!.trim()).toBe('Discord');

    const tokenBtn = Array.from(el.shadowRoot!.querySelectorAll<HTMLButtonElement>('.add-btn'))
      .find(b => b.textContent!.trim() === '+ Token');
    tokenBtn!.click();
    await el.updateComplete;

    const typeSelect = el.shadowRoot!.querySelector<HTMLSelectElement>('.paste-form select')!;
    typeSelect.value = 'BOT_TOKEN';
    typeSelect.dispatchEvent(new Event('change'));
    await el.updateComplete;

    const secretInput = el.shadowRoot!.querySelector<HTMLInputElement>('.paste-secret')!;
    const nameInput = el.shadowRoot!.querySelector<HTMLInputElement>('.paste-name')!;
    secretInput.value = 'MTA.discord-bot-token';
    secretInput.dispatchEvent(new Event('input'));
    nameInput.value = 'Discord Bot';
    nameInput.dispatchEvent(new Event('input'));
    await el.updateComplete;

    const handler = vi.fn();
    el.addEventListener('pages-event', handler);
    const saveBtn = Array.from(el.shadowRoot!.querySelectorAll<HTMLButtonElement>('.method-btn'))
      .find(b => b.textContent?.includes('Save'));
    saveBtn!.click();

    const detail = (handler.mock.calls[0]![0] as CustomEvent).detail;
    expect(detail.topic).toBe('credential.paste-request');
    expect(detail.payload.providerId).toBe('discord');
    expect(detail.payload.credentialType).toBe('BOT_TOKEN');
    expect(detail.payload.secret).toBe('MTA.discord-bot-token');
    expect(detail.payload.name).toBe('Discord Bot');
  });

  it('shows name input on +OAuth when provider already has OAuth credentials', async () => {
    el.providerRow = {
      config: { providerId: 'google', displayName: 'Google', type: 'oauth' },
      providerId: 'google',
      displayName: 'Google',
      credentials: [
        { kind: 'oauth', providerId: 'google', connection: { provider: 'google', status: 'CONNECTED', grantedScopes: ['email'], missingScopes: [], connectedAt: '2026-01-01T00:00:00Z', name: 'default', isDefault: true } },
      ],
    };
    await el.updateComplete;

    const oauthBtn = Array.from(el.shadowRoot!.querySelectorAll<HTMLButtonElement>('.add-btn'))
      .find(b => b.textContent!.trim() === '+ OAuth');
    oauthBtn!.click();
    await el.updateComplete;

    const nameInput = el.shadowRoot!.querySelector<HTMLInputElement>('.oauth-name-input');
    expect(nameInput).not.toBeNull();
  });

  it('fires CONNECT directly on +OAuth when no existing OAuth credentials', async () => {
    el.providerRow = {
      config: { providerId: 'google', displayName: 'Google', type: 'oauth' },
      providerId: 'google',
      displayName: 'Google',
      credentials: [],
    };
    await el.updateComplete;
    const handler = vi.fn();
    el.addEventListener('pages-event', handler);

    const oauthBtn = Array.from(el.shadowRoot!.querySelectorAll<HTMLButtonElement>('.add-btn'))
      .find(b => b.textContent!.trim() === '+ OAuth');
    oauthBtn!.click();

    expect(handler).toHaveBeenCalledOnce();
    const detail = (handler.mock.calls[0]![0] as CustomEvent).detail;
    expect(detail.topic).toBe('connection.connect');
    expect(detail.payload.connectionName).toBeUndefined();
  });

  it('fires CONNECT with connectionName after name entered and saved', async () => {
    el.providerRow = {
      config: { providerId: 'google', displayName: 'Google', type: 'oauth' },
      providerId: 'google',
      displayName: 'Google',
      credentials: [
        { kind: 'oauth', providerId: 'google', connection: { provider: 'google', status: 'CONNECTED', grantedScopes: ['email'], missingScopes: [], connectedAt: '2026-01-01T00:00:00Z', name: 'default', isDefault: true } },
      ],
    };
    await el.updateComplete;

    const oauthBtn = Array.from(el.shadowRoot!.querySelectorAll<HTMLButtonElement>('.add-btn'))
      .find(b => b.textContent!.trim() === '+ OAuth');
    oauthBtn!.click();
    await el.updateComplete;

    const nameInput = el.shadowRoot!.querySelector<HTMLInputElement>('.oauth-name-input')!;
    nameInput.value = 'Work';
    nameInput.dispatchEvent(new Event('input'));
    await el.updateComplete;

    const handler = vi.fn();
    el.addEventListener('pages-event', handler);
    const connectBtn = el.shadowRoot!.querySelector<HTMLButtonElement>('.oauth-save-btn')!;
    connectBtn.click();

    expect(handler).toHaveBeenCalledOnce();
    const detail = (handler.mock.calls[0]![0] as CustomEvent).detail;
    expect(detail.topic).toBe('connection.connect');
    expect(detail.payload.connectionName).toBe('Work');
  });
});
