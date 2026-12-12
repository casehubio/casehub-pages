import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import type { UserProfile } from '../types/user-profile.js';
import './identity-badge.js';

type BadgeEl = HTMLElement & {
  profile: UserProfile | null;
  loading: boolean;
  updateComplete: Promise<boolean>;
};

const PROFILE: UserProfile = {
  actorId: 'human:abc',
  displayName: 'Mark Proctor',
  email: 'mark@example.com',
  groups: ['admin'],
  tenancyId: 'tenant-1',
  authMethod: 'google',
  userStatus: 'ACTIVE',
  connectedProviders: ['google', 'github'],
  passkeyCount: 1,
  staticCredentialCount: 0,
};

describe('pages-identity-badge', () => {
  let el: BadgeEl;

  beforeEach(async () => {
    el = document.createElement('pages-identity-badge') as BadgeEl;
    el.profile = PROFILE;
    document.body.appendChild(el);
    await el.updateComplete;
  });

  afterEach(() => { el.remove(); });

  it('renders trigger button with aria-expanded=false initially', () => {
    const btn = el.shadowRoot!.querySelector<HTMLButtonElement>('.badge-trigger');
    expect(btn).not.toBeNull();
    expect(btn!.getAttribute('aria-expanded')).toBe('false');
  });

  it('shows user initials in closed state', () => {
    expect(el.shadowRoot!.textContent).toContain('M');
  });

  it('opens popover on trigger click', async () => {
    el.shadowRoot!.querySelector<HTMLButtonElement>('.badge-trigger')!.click();
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.popover')).not.toBeNull();
  });

  it('shows display name and email in open popover', async () => {
    el.shadowRoot!.querySelector<HTMLButtonElement>('.badge-trigger')!.click();
    await el.updateComplete;
    const text = el.shadowRoot!.textContent!;
    expect(text).toContain('Mark Proctor');
    expect(text).toContain('mark@example.com');
  });

  it('shows connected provider pills in popover', async () => {
    el.shadowRoot!.querySelector<HTMLButtonElement>('.badge-trigger')!.click();
    await el.updateComplete;
    const pills = el.shadowRoot!.querySelectorAll('.provider-pill');
    expect(pills.length).toBe(2);
    expect(pills[0]!.textContent).toContain('google');
    expect(pills[1]!.textContent).toContain('github');
  });

  it('emits identity.logout when logout button clicked', async () => {
    el.shadowRoot!.querySelector<HTMLButtonElement>('.badge-trigger')!.click();
    await el.updateComplete;
    const handler = vi.fn();
    el.addEventListener('pages-event', handler);
    el.shadowRoot!.querySelector<HTMLButtonElement>('.logout-btn')!.click();
    expect(handler).toHaveBeenCalledOnce();
    const detail = (handler.mock.calls[0]![0] as CustomEvent).detail;
    expect(detail.topic).toBe('identity.logout');
  });

  it('closes popover when profile becomes null', async () => {
    el.shadowRoot!.querySelector<HTMLButtonElement>('.badge-trigger')!.click();
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.popover')).not.toBeNull();
    el.profile = null;
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.popover')).toBeNull();
  });

  it('shows placeholder when profile is null', async () => {
    el.profile = null;
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.badge-trigger')).toBeNull();
    expect(el.shadowRoot!.querySelector('.placeholder')).not.toBeNull();
  });

  it('closes popover on outside click', async () => {
    el.shadowRoot!.querySelector<HTMLButtonElement>('.badge-trigger')!.click();
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.popover')).not.toBeNull();
    document.body.dispatchEvent(new MouseEvent('click', { bubbles: true, composed: true }));
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.popover')).toBeNull();
  });

  it('closes popover on Escape from inside popover', async () => {
    el.shadowRoot!.querySelector<HTMLButtonElement>('.badge-trigger')!.click();
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.popover')).not.toBeNull();
    const logoutBtn = el.shadowRoot!.querySelector<HTMLButtonElement>('.logout-btn')!;
    logoutBtn.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, composed: true }));
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.popover')).toBeNull();
  });
});
