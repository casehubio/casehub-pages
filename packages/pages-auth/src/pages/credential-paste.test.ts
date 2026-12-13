import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import type { PasteCredentialRequest } from '../types/credential-record.js';
import './credential-paste.js';

type PasteEl = HTMLElement & {
  providers: readonly { key: string; label: string }[];
  loading: boolean;
  error: string | null;
  updateComplete: Promise<boolean>;
};

const PROVIDERS = [
  { key: 'github', label: 'GitHub' },
  { key: 'openai', label: 'OpenAI' },
];

describe('pages-credential-paste', () => {
  let el: PasteEl;

  beforeEach(async () => {
    el = document.createElement('pages-credential-paste') as PasteEl;
    document.body.appendChild(el);
    await el.updateComplete;
  });

  afterEach(() => { el.remove(); });

  it('has role="region" and aria-label', () => {
    expect(el.getAttribute('role')).toBe('region');
    expect(el.getAttribute('aria-label')).toBeTruthy();
  });

  it('renders free-text provider input when providers is empty', () => {
    expect(el.shadowRoot!.querySelector('.provider-input')).not.toBeNull();
    expect(el.shadowRoot!.querySelector('.provider-select')).toBeNull();
  });

  it('renders provider select when providers list is supplied', async () => {
    el.providers = PROVIDERS;
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.provider-select')).not.toBeNull();
  });

  it('provider select includes an Other option when providers are supplied', async () => {
    el.providers = PROVIDERS;
    await el.updateComplete;
    const opts = Array.from(
      el.shadowRoot!.querySelector<HTMLSelectElement>('.provider-select')!.options,
    ).map(o => o.value);
    expect(opts).toContain('github');
    expect(opts).toContain('openai');
    expect(opts).toContain('__other__');
  });

  it('selecting Other reveals a free-text provider input', async () => {
    el.providers = PROVIDERS;
    await el.updateComplete;

    const sel = el.shadowRoot!.querySelector<HTMLSelectElement>('.provider-select')!;
    sel.value = '__other__';
    sel.dispatchEvent(new Event('change'));
    await el.updateComplete;

    expect(el.shadowRoot!.querySelector('.provider-input')).not.toBeNull();
  });

  it('back button clears name field when returning to select', async () => {
    el.providers = PROVIDERS;
    await el.updateComplete;

    const sel = el.shadowRoot!.querySelector<HTMLSelectElement>('.provider-select')!;
    sel.value = '__other__';
    sel.dispatchEvent(new Event('change'));
    await el.updateComplete;

    const nameInput = el.shadowRoot!.querySelector<HTMLInputElement>('.name-input')!;
    nameInput.value = 'Custom Name';
    nameInput.dispatchEvent(new Event('input'));
    await el.updateComplete;

    el.shadowRoot!.querySelector<HTMLButtonElement>('.back-btn')!.click();
    await el.updateComplete;

    expect(el.shadowRoot!.querySelector<HTMLInputElement>('.name-input')!.value).toBe('');
  });

  it('back button returns to select after Other is chosen', async () => {
    el.providers = PROVIDERS;
    await el.updateComplete;

    const sel = el.shadowRoot!.querySelector<HTMLSelectElement>('.provider-select')!;
    sel.value = '__other__';
    sel.dispatchEvent(new Event('change'));
    await el.updateComplete;

    expect(el.shadowRoot!.querySelector('.provider-input')).not.toBeNull();

    el.shadowRoot!.querySelector<HTMLButtonElement>('.back-btn')!.click();
    await el.updateComplete;

    expect(el.shadowRoot!.querySelector('.provider-select')).not.toBeNull();
    expect(el.shadowRoot!.querySelector('.provider-input')).toBeNull();
  });

  it('selecting a known provider auto-populates the name field', async () => {
    el.providers = PROVIDERS;
    await el.updateComplete;

    const sel = el.shadowRoot!.querySelector<HTMLSelectElement>('.provider-select')!;
    sel.value = 'openai';
    sel.dispatchEvent(new Event('change'));
    await el.updateComplete;

    const nameInput = el.shadowRoot!.querySelector<HTMLInputElement>('.name-input')!;
    expect(nameInput.value).toContain('OpenAI');
  });

  it('type select has API_KEY, BOT_TOKEN and PAT options', () => {
    const opts = Array.from(
      el.shadowRoot!.querySelector<HTMLSelectElement>('.type-select')!.options,
    ).map(o => o.value);
    expect(opts).toContain('API_KEY');
    expect(opts).toContain('BOT_TOKEN');
    expect(opts).toContain('PAT');
  });

  it('submit button is disabled when secret is empty', () => {
    expect(el.shadowRoot!.querySelector<HTMLButtonElement>('.submit-btn')!.disabled).toBe(true);
  });

  it('submit button is enabled when secret and providerKey are both non-empty', async () => {
    const secretInput = el.shadowRoot!.querySelector<HTMLInputElement>('.secret-input')!;
    secretInput.value = 'sk-secret-value';
    secretInput.dispatchEvent(new Event('input'));

    const providerInput = el.shadowRoot!.querySelector<HTMLInputElement>('.provider-input')!;
    providerInput.value = 'acme';
    providerInput.dispatchEvent(new Event('input'));

    await el.updateComplete;
    expect(el.shadowRoot!.querySelector<HTMLButtonElement>('.submit-btn')!.disabled).toBe(false);
  });

  it('submit button remains disabled when secret is non-empty but providerKey is empty', async () => {
    const secretInput = el.shadowRoot!.querySelector<HTMLInputElement>('.secret-input')!;
    secretInput.value = 'sk-secret-value';
    secretInput.dispatchEvent(new Event('input'));
    await el.updateComplete;

    expect(el.shadowRoot!.querySelector<HTMLButtonElement>('.submit-btn')!.disabled).toBe(true);
  });

  it('secret input is type="password" by default', () => {
    expect(el.shadowRoot!.querySelector<HTMLInputElement>('.secret-input')!.type).toBe('password');
  });

  it('show/hide toggle changes secret input type to text and back', async () => {
    const toggle = el.shadowRoot!.querySelector<HTMLButtonElement>('.secret-toggle')!;
    toggle.click();
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector<HTMLInputElement>('.secret-input')!.type).toBe('text');

    toggle.click();
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector<HTMLInputElement>('.secret-input')!.type).toBe('password');
  });

  it('emits credential.paste-request with full payload on submit', async () => {
    const handler = vi.fn();
    el.addEventListener('pages-event', handler);

    const secretInput = el.shadowRoot!.querySelector<HTMLInputElement>('.secret-input')!;
    secretInput.value = 'sk-my-api-key';
    secretInput.dispatchEvent(new Event('input'));

    const nameInput = el.shadowRoot!.querySelector<HTMLInputElement>('.name-input')!;
    nameInput.value = 'My Key';
    nameInput.dispatchEvent(new Event('input'));

    const providerInput = el.shadowRoot!.querySelector<HTMLInputElement>('.provider-input')!;
    providerInput.value = 'acme-corp';
    providerInput.dispatchEvent(new Event('input'));

    await el.updateComplete;

    el.shadowRoot!.querySelector<HTMLButtonElement>('.submit-btn')!.click();
    await el.updateComplete;

    expect(handler).toHaveBeenCalledOnce();
    const detail = (handler.mock.calls[0]![0] as CustomEvent).detail;
    expect(detail.topic).toBe('credential.paste-request');
    const payload = detail.payload as PasteCredentialRequest;
    expect(payload.providerKey).toBe('acme-corp');
    expect(payload.name).toBe('My Key');
    expect(payload.secret).toBe('sk-my-api-key');
    expect(payload.expiresAt).toBeNull();
    expect(['API_KEY', 'BOT_TOKEN', 'PAT']).toContain(payload.credentialType);
  });

  it('emits providerKey from select when known provider chosen', async () => {
    const handler = vi.fn();
    el.addEventListener('pages-event', handler);
    el.providers = PROVIDERS;
    await el.updateComplete;

    const sel = el.shadowRoot!.querySelector<HTMLSelectElement>('.provider-select')!;
    sel.value = 'github';
    sel.dispatchEvent(new Event('change'));
    await el.updateComplete;

    const secretInput = el.shadowRoot!.querySelector<HTMLInputElement>('.secret-input')!;
    secretInput.value = 'ghp_token';
    secretInput.dispatchEvent(new Event('input'));
    await el.updateComplete;

    el.shadowRoot!.querySelector<HTMLButtonElement>('.submit-btn')!.click();
    await el.updateComplete;

    const payload = (handler.mock.calls[0]![0] as CustomEvent).detail.payload as PasteCredentialRequest;
    expect(payload.providerKey).toBe('github');
  });

  it('includes expiresAt in payload when expiry is set', async () => {
    const handler = vi.fn();
    el.addEventListener('pages-event', handler);

    const providerInput = el.shadowRoot!.querySelector<HTMLInputElement>('.provider-input')!;
    providerInput.value = 'acme';
    providerInput.dispatchEvent(new Event('input'));

    const secretInput = el.shadowRoot!.querySelector<HTMLInputElement>('.secret-input')!;
    secretInput.value = 'sk-secret';
    secretInput.dispatchEvent(new Event('input'));

    const expiryInput = el.shadowRoot!.querySelector<HTMLInputElement>('.expiry-input')!;
    expiryInput.value = '2027-01-01';
    expiryInput.dispatchEvent(new Event('input'));

    await el.updateComplete;
    el.shadowRoot!.querySelector<HTMLButtonElement>('.submit-btn')!.click();
    await el.updateComplete;

    const payload = (handler.mock.calls[0]![0] as CustomEvent).detail.payload as PasteCredentialRequest;
    expect(payload.expiresAt).toBe('2027-01-01');
  });

  it('shows error with role="alert" when error prop is set', async () => {
    el.error = 'Failed to store credential';
    await el.updateComplete;
    const alert = el.shadowRoot!.querySelector('[role="alert"]');
    expect(alert?.textContent).toContain('Failed to store credential');
  });

  it('shows loading indicator and disables submit when loading', async () => {
    el.loading = true;
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('[aria-busy="true"]')).not.toBeNull();
    expect(el.shadowRoot!.querySelector<HTMLButtonElement>('.submit-btn')!.disabled).toBe(true);
  });
});
