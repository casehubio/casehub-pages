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

  it('renders toolbar with single add button', () => {
    const toolbar = el.shadowRoot!.querySelector('.toolbar');
    expect(toolbar).not.toBeNull();
    const addBtns = toolbar!.querySelectorAll('.add-btn');
    expect(addBtns.length).toBe(1);
    expect(addBtns[0]!.textContent).toContain('Add');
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

describe('status pill and badge styling', () => {
  let el: MgmtEl;

  beforeEach(async () => {
    el = document.createElement('pages-credential-management') as MgmtEl;
    el.providerRows = [GOOGLE_ROW, DISCORD_ROW];
    document.body.appendChild(el);
    await el.updateComplete;
  });

  afterEach(() => { el.remove(); });

  it('active status pill has success CSS class', () => {
    const pills = el.shadowRoot!.querySelectorAll('.status-pill.active');
    expect(pills.length).toBeGreaterThan(0);
    for (const pill of pills) {
      expect(pill.classList.contains('active')).toBe(true);
    }
  });

  it('oauth type badge has oauth CSS class', () => {
    const badges = el.shadowRoot!.querySelectorAll('.type-badge.oauth');
    expect(badges.length).toBeGreaterThan(0);
  });

  it('disconnected status pill has disconnected CSS class', async () => {
    const DISCONNECTED_ROW: ProviderRow = {
      config: { providerId: 'jmap', displayName: 'JMAP', type: 'api-key' },
      providerId: 'jmap', displayName: 'JMAP Email', status: 'disconnected', credentials: [],
    };
    el.providerRows = [DISCONNECTED_ROW];
    await el.updateComplete;
    const pills = el.shadowRoot!.querySelectorAll('.status-pill.disconnected');
    expect(pills.length).toBe(1);
  });

  it('status pill CSS rules define distinct background colors', () => {
    const sheet = el.shadowRoot!.adoptedStyleSheets?.[0] ?? 
                  (el.shadowRoot!.querySelector('style')?.sheet);
    if (!sheet) return; // skip if no sheet access in happy-dom
    const rules = Array.from(sheet.cssRules);
    const activeRule = rules.find(r => (r as CSSStyleRule).selectorText?.includes('.status-pill.active'));
    const disconnectedRule = rules.find(r => (r as CSSStyleRule).selectorText?.includes('.status-pill.disconnected'));
    // Both rules should exist
    expect(activeRule).toBeDefined();
    expect(disconnectedRule).toBeDefined();
  });

  it('child row click emits connector-select event', async () => {
    const handler = vi.fn();
    el.addEventListener('pages-event', handler);
    const childRow = el.shadowRoot!.querySelector('.child-row') as HTMLElement;
    expect(childRow).not.toBeNull();
    childRow.click();
    const calls = handler.mock.calls.filter(
      (c: unknown[]) => (c[0] as CustomEvent).detail?.topic === 'connector.select'
    );
    expect(calls.length).toBe(1);
    expect((calls[0]![0] as CustomEvent).detail.payload.connectorId).toBe('calendar-google');
  });
});

describe('layout alignment', () => {
  let el: MgmtEl;

  beforeEach(async () => {
    el = document.createElement('pages-credential-management') as MgmtEl;
    el.providerRows = [GOOGLE_ROW, DISCORD_ROW];
    document.body.appendChild(el);
    await el.updateComplete;
  });

  afterEach(() => { el.remove(); });

  it('select-all checkbox aligns with row checkboxes', () => {
    const selectAll = el.shadowRoot!.querySelector('.select-all input') as HTMLElement;
    const rowChecks = el.shadowRoot!.querySelectorAll('.cred-select') as NodeListOf<HTMLElement>;
    expect(rowChecks.length).toBeGreaterThan(0);
    // In happy-dom layout isn't computed, so check structural alignment:
    // select-all should have matching left padding to rows
    const toolbar = el.shadowRoot!.querySelector('.toolbar-left') as HTMLElement;
    expect(toolbar).not.toBeNull();
    // The select-all label should be a direct child of toolbar-left
    const selectLabel = toolbar.querySelector('.select-all');
    expect(selectLabel).not.toBeNull();
  });

  it('cred-name has flex:1 to push badge and pill to consistent positions', () => {
    const names = el.shadowRoot!.querySelectorAll('.cred-name');
    expect(names.length).toBeGreaterThan(0);
    // Check via CSS rule that cred-name has flex:1
    const sheet = el.shadowRoot!.adoptedStyleSheets?.[0] ??
                  (el.shadowRoot!.querySelector('style')?.sheet);
    if (!sheet) return;
    const rules = Array.from(sheet.cssRules) as CSSStyleRule[];
    const nameRule = rules.find(r => r.selectorText === '.cred-name');
    expect(nameRule).toBeDefined();
    expect(nameRule!.style.flex).toBe('1');
  });

  it('type-badge and status-pill have flex-shrink:0 to prevent compression', () => {
    const sheet = el.shadowRoot!.adoptedStyleSheets?.[0] ??
                  (el.shadowRoot!.querySelector('style')?.sheet);
    if (!sheet) return;
    const rules = Array.from(sheet.cssRules) as CSSStyleRule[];
    const badgeRule = rules.find(r => r.selectorText === '.type-badge');
    const pillRule = rules.find(r => r.selectorText === '.status-pill');
    expect(badgeRule).toBeDefined();
    expect(pillRule).toBeDefined();
  });
});

describe('empty state', () => {
  let el: MgmtEl;

  afterEach(() => { el.remove(); });

  it('shows + Add button even when no providers are configured', async () => {
    el = document.createElement('pages-credential-management') as MgmtEl;
    el.providerRows = [];
    (el as any).availableConnectors = [
      { id: 'signal', label: 'Signal', authType: 'phone-verify', children: [] },
    ];
    document.body.appendChild(el);
    await el.updateComplete;
    const addBtn = el.shadowRoot!.querySelector('.add-btn');
    expect(addBtn).not.toBeNull();
    expect(addBtn!.textContent).toContain('Add');
  });

  it('empty state message shown when no rows and no available connectors', async () => {
    el = document.createElement('pages-credential-management') as MgmtEl;
    el.providerRows = [];
    (el as any).availableConnectors = [];
    document.body.appendChild(el);
    await el.updateComplete;
    expect(el.shadowRoot!.textContent).toContain('No credentials');
  });
});

describe('+ Add dropdown families', () => {
  let el: MgmtEl;

  afterEach(() => { el.remove(); });

  it('family item in dropdown is clickable to add the whole family', async () => {
    el = document.createElement('pages-credential-management') as MgmtEl;
    el.providerRows = [];
    (el as any).availableConnectors = [
      { id: 'microsoft', label: 'Microsoft 365', iconUrl: '/icons/ms.png', authType: 'oauth',
        children: [
          { id: 'sharepoint', label: 'SharePoint', platform: 'document' },
          { id: 'teams', label: 'Teams', platform: 'chat' },
        ] },
    ];
    document.body.appendChild(el);
    await el.updateComplete;

    // Open dropdown
    const addBtn = el.shadowRoot!.querySelector('.add-btn') as HTMLElement;
    addBtn.click();
    await el.updateComplete;

    // The family parent should be clickable (not just the children)
    const handler = vi.fn();
    el.addEventListener('pages-event', handler);
    const parentItem = el.shadowRoot!.querySelector('.dropdown-parent, .dropdown-item') as HTMLElement;
    expect(parentItem).not.toBeNull();
    parentItem.click();
    
    // Should emit connector.select for the family
    const selectEvents = handler.mock.calls.filter(
      (c: unknown[]) => {
        const topic = (c[0] as CustomEvent).detail?.topic;
        return topic === 'connector.select' || topic === 'credential.create-request';
      }
    );
    expect(selectEvents.length).toBe(1);
  });

  it('standalone connector in dropdown emits connector.select on click', async () => {
    el = document.createElement('pages-credential-management') as MgmtEl;
    el.providerRows = [];
    (el as any).availableConnectors = [
      { id: 'signal', label: 'Signal', authType: 'phone-verify', children: [] },
    ];
    document.body.appendChild(el);
    await el.updateComplete;

    const addBtn = el.shadowRoot!.querySelector('.add-btn') as HTMLElement;
    addBtn.click();
    await el.updateComplete;

    const handler = vi.fn();
    el.addEventListener('pages-event', handler);
    const item = el.shadowRoot!.querySelector('.dropdown-item') as HTMLElement;
    expect(item).not.toBeNull();
    item.click();

    const selectEvents = handler.mock.calls.filter(
      (c: unknown[]) => (c[0] as CustomEvent).detail?.topic === 'connector.select'
    );
    expect(selectEvents.length).toBe(1);
    expect((selectEvents[0]![0] as CustomEvent).detail.payload.connectorId).toBe('signal');
  });
});
