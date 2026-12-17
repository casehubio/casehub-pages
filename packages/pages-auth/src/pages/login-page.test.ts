import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import type { ProviderConfig } from '../types/provider.js';
import './login-page.js';

type LoginPageEl = HTMLElement & {
  providers: readonly ProviderConfig[];
  passkeyEnabled: boolean;
  updateComplete: Promise<boolean>;
};

const OAUTH_PROVIDERS: ProviderConfig[] = [
  { providerId: 'google', displayName: 'Google', type: 'oauth', scopes: ['openid', 'email', 'profile'] },
  { providerId: 'github', displayName: 'GitHub', type: 'oauth', scopes: ['read:user'] },
  { providerId: 'slack', displayName: 'Slack', type: 'oauth', scopes: ['channels:read'] },
  { providerId: 'discord', displayName: 'Discord', type: 'oauth', scopes: ['identify', 'guilds'] },
];

describe('pages-login-page', () => {
  let el: LoginPageEl;

  beforeEach(async () => {
    el = document.createElement('pages-login-page') as LoginPageEl;
    el.providers = OAUTH_PROVIDERS;
    document.body.appendChild(el);
    await el.updateComplete;
  });

  afterEach(() => { el.remove(); });

  it('has role="main" and aria-label="Sign in"', () => {
    expect(el.getAttribute('role')).toBe('main');
    expect(el.getAttribute('aria-label')).toBe('Sign in');
  });

  it('has role="group" with aria-label="Sign in options"', () => {
    const group = el.shadowRoot!.querySelector('[role="group"]');
    expect(group).not.toBeNull();
    expect(group!.getAttribute('aria-label')).toBe('Sign in options');
  });

  it('renders connect-button for each provider in signin mode', () => {
    const buttons = el.shadowRoot!.querySelectorAll('pages-connect-button');
    expect(buttons.length).toBe(4);
    buttons.forEach(btn => {
      expect(btn.getAttribute('mode')).toBe('signin');
    });
    expect(buttons[0]!.getAttribute('provider')).toBe('google');
    expect(buttons[0]!.getAttribute('display-name')).toBe('Google');
    expect(buttons[1]!.getAttribute('provider')).toBe('github');
    expect(buttons[2]!.getAttribute('provider')).toBe('slack');
    expect(buttons[3]!.getAttribute('provider')).toBe('discord');
    expect(buttons[3]!.getAttribute('display-name')).toBe('Discord');
  });

  it('renders passkey-authenticate button when passkeyEnabled=true', () => {
    const passkey = el.shadowRoot!.querySelector('pages-passkey-authenticate');
    expect(passkey).not.toBeNull();
  });

  it('hides passkey button when passkeyEnabled=false', async () => {
    el.passkeyEnabled = false;
    await el.updateComplete;
    const passkey = el.shadowRoot!.querySelector('pages-passkey-authenticate');
    expect(passkey).toBeNull();
  });

  it('renders "or" divider before passkey', () => {
    const divider = el.shadowRoot!.querySelector('.divider');
    expect(divider).not.toBeNull();
    expect(divider!.textContent!.trim()).toBe('or');
  });

  it('hides divider when passkeyEnabled=false', async () => {
    el.passkeyEnabled = false;
    await el.updateComplete;
    const divider = el.shadowRoot!.querySelector('.divider');
    expect(divider).toBeNull();
  });

  it('emits connection.connect when social button clicked', async () => {
    const handler = vi.fn();
    el.addEventListener('pages-event', handler);
    const btn = el.shadowRoot!.querySelector('pages-connect-button');
    expect(btn).not.toBeNull();
    const innerBtn = btn!.shadowRoot?.querySelector('button');
    if (innerBtn) {
      innerBtn.click();
      expect(handler).toHaveBeenCalledOnce();
      const detail = (handler.mock.calls[0]![0] as CustomEvent).detail;
      expect(detail.topic).toBe('connection.connect');
      expect(detail.payload.provider).toBe('google');
    }
  });

  it('renders empty state with no providers', async () => {
    el.providers = [];
    await el.updateComplete;
    const buttons = el.shadowRoot!.querySelectorAll('pages-connect-button');
    expect(buttons.length).toBe(0);
  });

  it('filters out non-OAuth providers (e.g. webauthn type)', async () => {
    el.providers = [
      { providerId: 'google', displayName: 'Google', type: 'oauth' },
      { providerId: 'webauthn', displayName: 'Passkey', type: 'webauthn' },
    ] as ProviderConfig[];
    await el.updateComplete;
    const buttons = el.shadowRoot!.querySelectorAll('pages-connect-button');
    expect(buttons.length).toBe(1);
    expect(buttons[0]!.getAttribute('provider')).toBe('google');
  });

  it('passes displayName to connect-button via display-name attribute', async () => {
    const btn = el.shadowRoot!.querySelector('pages-connect-button');
    expect(btn!.getAttribute('display-name')).toBe('Google');
  });

  it('renders Discord login option with correct provider and display name', () => {
    const buttons = el.shadowRoot!.querySelectorAll('pages-connect-button');
    const discord = Array.from(buttons).find(b => b.getAttribute('provider') === 'discord');
    expect(discord).not.toBeUndefined();
    expect(discord!.getAttribute('display-name')).toBe('Discord');
    expect(discord!.getAttribute('mode')).toBe('signin');
  });
});
