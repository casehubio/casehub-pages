import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import type { StaticCredential } from '../types/static-credential.js';
import './static-credential-row.js';

type RowEl = HTMLElement & {
  credential: StaticCredential | null;
  loading: boolean;
  error: string | null;
  updateComplete: Promise<boolean>;
};

const CRED: StaticCredential = {
  credentialId: 'key-abc',
  name: 'CI Pipeline Token',
  prefix: 'sk-abc...',
  createdAt: '2026-01-01T00:00:00Z',
  lastUsedAt: '2026-11-01T00:00:00Z',
  expiresAt: null,
};

describe('pages-static-credential-row', () => {
  let el: RowEl;

  beforeEach(async () => {
    el = document.createElement('pages-static-credential-row') as RowEl;
    el.credential = CRED;
    document.body.appendChild(el);
    await el.updateComplete;
  });

  afterEach(() => { el.remove(); });

  it('has role="listitem" and aria-label with credential name', () => {
    expect(el.getAttribute('role')).toBe('listitem');
    expect(el.getAttribute('aria-label')).toContain('CI Pipeline Token');
  });

  it('renders name and prefix', () => {
    const text = el.shadowRoot!.textContent!;
    expect(text).toContain('CI Pipeline Token');
    expect(text).toContain('sk-abc...');
  });

  it('renders "Never" for null lastUsedAt', async () => {
    el.credential = { ...CRED, lastUsedAt: null };
    await el.updateComplete;
    expect(el.shadowRoot!.textContent).toContain('Never');
  });

  it('renders "No expiry" when expiresAt is null', () => {
    expect(el.shadowRoot!.textContent).toContain('No expiry');
  });

  it('emits credential.rotate on Rotate click', () => {
    const handler = vi.fn();
    el.addEventListener('pages-event', handler);
    el.shadowRoot!.querySelector<HTMLButtonElement>('.rotate-btn')!.click();
    expect(handler).toHaveBeenCalledOnce();
    const detail = (handler.mock.calls[0]![0] as CustomEvent).detail;
    expect(detail.topic).toBe('credential.rotate');
    expect(detail.payload.credentialId).toBe('key-abc');
  });

  it('emits credential.revoke on Revoke click', () => {
    const handler = vi.fn();
    el.addEventListener('pages-event', handler);
    el.shadowRoot!.querySelector<HTMLButtonElement>('.revoke-btn')!.click();
    expect(handler).toHaveBeenCalledOnce();
    const detail = (handler.mock.calls[0]![0] as CustomEvent).detail;
    expect(detail.topic).toBe('credential.revoke');
    expect(detail.payload.credentialId).toBe('key-abc');
  });

  it('disables both buttons when loading', async () => {
    el.loading = true;
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector<HTMLButtonElement>('.rotate-btn')!.disabled).toBe(true);
    expect(el.shadowRoot!.querySelector<HTMLButtonElement>('.revoke-btn')!.disabled).toBe(true);
  });

  it('shows error with role="alert" when error is set', async () => {
    el.error = 'Revoke failed';
    await el.updateComplete;
    const alert = el.shadowRoot!.querySelector('[role="alert"]');
    expect(alert?.textContent).toContain('Revoke failed');
  });

  it('renders no buttons when credential is null', async () => {
    el.credential = null;
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.rotate-btn')).toBeNull();
    expect(el.shadowRoot!.querySelector('.revoke-btn')).toBeNull();
  });
});
