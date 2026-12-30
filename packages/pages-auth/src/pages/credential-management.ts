import { LitElement, html, css, nothing, type PropertyValues, type TemplateResult } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { emitPagesEvent } from '@casehubio/pages-data';
import type { ProviderRow, ProviderCredential, CredentialStatus } from '../types/provider-credential.js';
import type { CreatedCredentialDetail } from '../types/credential-record.js';

export interface AvailableConnector {
  readonly id: string;
  readonly label: string;
  readonly iconUrl?: string;
  readonly authType: string;
  readonly children?: readonly { readonly id: string; readonly label: string; readonly platform?: string }[];
}
import { AuthTopics } from '../topics.js';
import '../primitives/provider-status-row.js';
import '../primitives/credential-row.js';

const STATUS_LABELS: Record<CredentialStatus, string> = {
  active: 'Active',
  disconnected: 'Not connected',
  error: 'Error',
  pending: 'Connecting',
  degraded: 'Degraded',
};

const STATUS_CSS: Record<CredentialStatus, string> = {
  active: 'active',
  disconnected: 'disconnected',
  error: 'error',
  pending: 'pending',
  degraded: 'degraded',
};

function inferStatus(row: ProviderRow): CredentialStatus {
  if (row.status) return row.status;
  if (row.credentials.length > 0) return 'active';
  if (row.config?.configured === false) return 'disconnected';
  return 'active';
}

function credentialType(row: ProviderRow): 'oauth' | 'token' {
  return row.config?.type === 'oauth' ? 'oauth' : 'token';
}

interface FamilyGroup {
  parent: ProviderRow;
  children: readonly ProviderRow[];
}

function groupRows(rows: readonly ProviderRow[]): { families: FamilyGroup[]; standalone: ProviderRow[] } {
  const families: FamilyGroup[] = [];
  const standalone: ProviderRow[] = [];
  for (const row of rows) {
    if (row.children && row.children.length > 0) {
      families.push({ parent: row, children: row.children });
    } else {
      standalone.push(row);
    }
  }
  return { families, standalone };
}

@customElement('pages-credential-management')
export class PagesCredentialManagement extends LitElement {
  @property({ attribute: false }) providerRows: readonly ProviderRow[] = [];
  @property({ attribute: false }) platformCredentials: readonly ProviderCredential[] = [];
  @property({ attribute: false }) createdSecret: CreatedCredentialDetail | null = null;
  @property() credentialLoadError: string | null = null;
  @property({ attribute: false }) availableConnectors: readonly AvailableConnector[] = [];

  @state() private _secretDismissed = false;
  @state() private _selected = new Set<string>();
  @state() private _addDropdownOpen = false;
  @state() private _filterQuery = '';

  static override styles = css`
    :host { display: block; font-family: var(--pages-font-family, system-ui); color: var(--pages-neutral-12, inherit); }

    .toolbar {
      display: flex; align-items: center; justify-content: space-between;
      margin-bottom: 0.75rem; gap: 1rem;
    }
    .toolbar-left { display: flex; align-items: center; gap: 0.5rem; }
    .select-all { display: flex; align-items: center; gap: 0.3rem; font-size: 0.8rem;
      color: var(--pages-neutral-9, #6b7280); cursor: pointer; margin-right: 0.5rem; padding-left: 1rem; }
    .select-all input { cursor: pointer; }
    .add-btn {
      padding: 0.3rem 0.6rem; border-radius: var(--pages-radius-1, 4px);
      border: none; cursor: pointer; font-size: 0.8rem; font-weight: 500; font-family: inherit;
      background: var(--pages-accent-9, #4f46e5); color: #fff;
    }
    .add-btn:hover { background: var(--pages-accent-10, #4338ca); }
    .bulk-actions { display: flex; align-items: center; gap: 0.5rem; }
    .bulk-count { font-size: 0.8rem; font-weight: 500; color: var(--pages-neutral-12, inherit); }
    .bulk-btn {
      padding: 0.25rem 0.6rem; font-size: 0.75rem; border-radius: var(--pages-radius-1, 4px);
      cursor: pointer; font-weight: 500; font-family: inherit; border: none;
    }
    .bulk-outline {
      background: transparent; border: 1px solid var(--pages-neutral-5, #d1d5db);
      color: var(--pages-neutral-12, #374151);
    }
    .bulk-outline:hover { background: var(--pages-neutral-3, #f3f4f6); }
    .bulk-danger {
      background: transparent; border: 1px solid var(--pages-danger-7, #fca5a5);
      color: var(--pages-danger-9, #dc2626);
    }
    .bulk-danger:hover { background: var(--pages-danger-3, #fef2f2); }

    .dropdown-anchor { position: relative; display: inline-block; }
    .dropdown {
      position: absolute; top: 100%; left: 0; z-index: 100;
      min-width: 220px; max-height: 300px; margin-top: 0.25rem;
      background: var(--pages-neutral-1, #fff); border: 1px solid var(--pages-neutral-4, #e0e0e0);
      border-radius: var(--pages-radius-2, 8px);
      box-shadow: 0 4px 16px rgba(0,0,0,0.12); overflow: hidden;
      display: flex; flex-direction: column;
    }
    .dropdown-filter {
      width: 100%; padding: 0.5rem 0.75rem; border: none;
      border-bottom: 1px solid var(--pages-neutral-4, #e5e7eb);
      font-size: 0.85rem; outline: none; font-family: inherit;
      background: var(--pages-neutral-1, #fff); color: var(--pages-neutral-12, inherit);
    }
    .dropdown-filter:focus { background: var(--pages-neutral-2, #fafbfc); }
    .dropdown-list { overflow-y: auto; max-height: 240px; }
    .dropdown-item {
      display: flex; align-items: center; gap: 0.5rem; width: 100%;
      padding: 0.5rem 0.75rem; border: none; background: none;
      text-align: left; cursor: pointer; font-size: 0.85rem; font-weight: 500;
      font-family: inherit; color: var(--pages-neutral-12, inherit);
    }
    .dropdown-item:hover { background: var(--pages-accent-3, #eef2ff); color: var(--pages-accent-9, #4f46e5); }
    .dropdown-empty { padding: 0.75rem; color: var(--pages-neutral-9, #9ca3af); font-size: 0.8rem; font-style: italic; }
    .dropdown-group { border-bottom: 1px solid var(--pages-neutral-3, #f3f4f6); }
    .dropdown-group:last-child { border-bottom: none; }
    .dropdown-parent {
      display: flex; align-items: center; gap: 0.5rem;
      padding: 0.5rem 0.75rem; font-size: 0.85rem; font-weight: 600;
      color: var(--pages-neutral-12, #374151);
    }
    .dropdown-sub {
      display: flex; align-items: center; gap: 0.5rem; width: 100%;
      padding: 0.35rem 0.75rem 0.35rem 1.75rem; border: none; background: none;
      text-align: left; cursor: pointer; font-size: 0.8rem;
      color: var(--pages-neutral-11, #4b5563); font-family: inherit;
    }
    .dropdown-sub:hover { background: var(--pages-accent-3, #eef2ff); color: var(--pages-accent-9, #4f46e5); }
    .dropdown-item .type-badge, .dropdown-parent .type-badge { margin-left: auto; font-size: 0.6rem; }
    .dropdown-sub .platform-tag { margin-left: auto; }
    .child-row--clickable { cursor: pointer; }
    .child-row--clickable:hover { background: var(--pages-neutral-3, #f3f4f6); }

    .cred-row {
      display: flex; align-items: center; justify-content: space-between;
      padding: 0.65rem 1rem; background: var(--pages-neutral-1, #fff);
      border: 1px solid var(--pages-neutral-4, #e0e0e0);
      border-radius: var(--pages-radius-2, 6px); margin-bottom: 0.4rem; gap: 1rem;
    }
    .cred-row:hover { border-color: var(--pages-neutral-6, #c0c0c0); box-shadow: 0 1px 3px rgba(0,0,0,0.05); }
    .cred-row-main { display: flex; align-items: center; gap: 0.75rem; flex: 1; min-width: 0; }
    .cred-select { cursor: pointer; flex-shrink: 0; margin-right: 0.5rem; }
    .cred-name { font-weight: 500; font-size: 0.9rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; flex: 1; min-width: 0; }
    .cred-actions { display: flex; gap: 0.4rem; flex-shrink: 0; }
    .action-btn {
      padding: 0.25rem 0.6rem; font-size: 0.75rem; border-radius: var(--pages-radius-1, 4px);
      cursor: pointer; font-weight: 500; font-family: inherit; border: none;
    }

    .type-badge {
      display: inline-block; padding: 0.15rem 0.5rem; border-radius: 10px;
      font-size: 0.65rem; font-weight: 600; text-transform: uppercase;
      letter-spacing: 0.05em; white-space: nowrap; flex-shrink: 0;
    }
    .type-badge.oauth { background: var(--pages-accent-3, #dbeafe); color: var(--pages-accent-11, #1e40af); }
    .type-badge.token { background: var(--pages-warning-3, #fef3c7); color: var(--pages-warning-11, #92400e); }

    .status-pill {
      display: inline-block; padding: 0.15rem 0.5rem; border-radius: 10px;
      font-size: 0.65rem; font-weight: 500; white-space: nowrap; flex-shrink: 0;
    }
    .status-pill.active { background: var(--pages-success-3, #dcfce7); color: var(--pages-success-11, #166534); }
    .status-pill.disconnected { background: var(--pages-neutral-3, #f3f4f6); color: var(--pages-neutral-9, #6b7280); }
    .status-pill.error { background: var(--pages-danger-3, #fecaca); color: var(--pages-danger-11, #991b1b); }
    .status-pill.pending { background: var(--pages-warning-3, #fef3c7); color: var(--pages-warning-11, #92400e); }
    .status-pill.degraded { background: var(--pages-warning-3, #fde68a); color: var(--pages-warning-11, #78350f); }

    .provider-icon { width: 20px; height: 20px; flex-shrink: 0; border-radius: 3px; vertical-align: middle; }

    .platform-tag {
      font-size: 0.65rem; color: var(--pages-neutral-9, #9ca3af); text-transform: uppercase;
      letter-spacing: 0.05em; background: var(--pages-neutral-3, #f3f4f6);
      padding: 0.1rem 0.4rem; border-radius: 3px;
    }

    .family-group { margin-bottom: 0.25rem; }
    .family-group > .cred-row { border-radius: var(--pages-radius-2, 6px) var(--pages-radius-2, 6px) 0 0; margin-bottom: 0; border-bottom-color: var(--pages-neutral-3, #eee); }
    .child-row {
      display: flex; align-items: center; justify-content: space-between;
      padding: 0.4rem 1rem; background: var(--pages-neutral-2, #fafbfc);
      border: 1px solid var(--pages-neutral-4, #e0e0e0);
      border-top: none; border-left: 3px solid var(--pages-accent-5, #c7d2fe);
      font-size: 0.8rem; color: var(--pages-neutral-9, #6b7280); gap: 1rem;
    }
    .child-row:last-child { border-radius: 0 0 var(--pages-radius-2, 6px) var(--pages-radius-2, 6px); margin-bottom: 0.4rem; }
    .child-name { font-weight: 500; color: var(--pages-neutral-12, #374151); }

    .empty {
      padding: 1rem; text-align: center; color: var(--pages-neutral-9, #888);
      border: 1px dashed var(--pages-neutral-6, #dee2e6);
      border-radius: var(--pages-radius-2, 6px); font-size: 0.875rem;
    }

    .error-msg { color: var(--pages-danger-11, #c62828); font-size: 0.875rem; padding: 0.5rem 0; }
    .secret-panel {
      display: flex; flex-direction: column; gap: 0.5rem;
      padding: 0.75rem; margin-bottom: 0.75rem;
      background: var(--pages-success-3, rgba(40,167,69,0.1));
      border: 1px solid var(--pages-success-7, rgba(40,167,69,0.3));
      border-radius: var(--pages-radius-2, 6px);
    }
    .secret-title { font-size: 0.875rem; font-weight: 600; color: var(--pages-success-11, #155724); }
    .secret-warning { font-size: 0.8rem; color: var(--pages-warning-11, #856404); }
    .secret-value {
      font-family: monospace; font-size: 0.85rem; word-break: break-all;
      background: var(--pages-neutral-1, #fff); padding: 0.5rem;
      border-radius: var(--pages-radius-1, 4px);
      border: 1px solid var(--pages-neutral-5, rgba(0,0,0,0.12));
    }
    .secret-actions { display: flex; gap: 0.5rem; }
    .copy-secret-btn, .dismiss-secret-btn {
      background: none; border-radius: var(--pages-radius-1, 4px);
      padding: 0.25rem 0.5rem; cursor: pointer; font-size: 0.8rem; font-family: inherit;
    }
    .copy-secret-btn { border: 1px solid var(--pages-neutral-6, rgba(0,0,0,0.15)); color: var(--pages-neutral-11, inherit); }
    .dismiss-secret-btn { border: 1px solid var(--pages-success-7, rgba(40,167,69,0.3)); color: var(--pages-success-11, #155724); }
  `;

  override willUpdate(changed: PropertyValues): void {
    if (changed.has('createdSecret') && this.createdSecret) this._secretDismissed = false;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this.setAttribute('role', 'region');
    this.setAttribute('aria-label', 'Credential management');
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this._removeClickOutside();
    this._clearMouseLeaveTimer();
  }

  override render() {
    const showSecret = this.createdSecret && !this._secretDismissed;
    const { families, standalone } = groupRows(this.providerRows);
    const hasContent = families.length > 0 || standalone.length > 0 || this.platformCredentials.length > 0;
    const hasAvailable = this.availableConnectors.length > 0;

    return html`
      ${showSecret ? this.renderSecretPanel(this.createdSecret!) : nothing}
      ${this.credentialLoadError ? html`<div class="error-msg" role="alert">${this.credentialLoadError}</div>` : nothing}

      ${hasContent || hasAvailable ? this.renderToolbar() : nothing}
      ${hasContent ? html`
        <div role="list" aria-label="Provider credentials">
          ${families.map(f => this.renderFamily(f))}
          ${standalone.map(r => this.renderStandaloneRow(r))}
        </div>
        ${this.platformCredentials.length > 0 ? html`
          <div style="margin-top: 1rem;" role="list" aria-label="Platform credentials">
            ${this.platformCredentials.map(c => html`
              <pages-credential-row .entry=${c}></pages-credential-row>
            `)}
          </div>
        ` : nothing}
      ` : !hasAvailable ? html`<div class="empty">No credentials configured.</div>` : html`<div class="empty">Click <strong>+ Add</strong> to configure a connector.</div>`}
    `;
  }

  private renderToolbar() {
    const selCount = this._selected.size;
    return html`
      <div class="toolbar">
        <div class="toolbar-left">
          <label class="select-all">
            <input type="checkbox" .checked=${this.isAllSelected()} @change=${this.toggleSelectAll}>
            All
          </label>
          <span class="dropdown-anchor"
                @mouseleave=${() => this._addDropdownOpen && this._handleDropdownMouseLeave()}
                @mouseenter=${() => this._addDropdownOpen && this._handleDropdownMouseEnter()}>
            <button class="add-btn" @click=${() => this.toggleAddDropdown()}>+ Add</button>
            ${this._addDropdownOpen ? this.renderAddDropdown() : nothing}
          </span>
        </div>
        ${selCount > 0 ? html`
          <div class="bulk-actions">
            <span class="bulk-count">${selCount} selected</span>
            <button class="bulk-btn bulk-outline" @click=${() => this.bulkAction('disable')}>Disable</button>
            <button class="bulk-btn bulk-outline" @click=${() => this.bulkAction('revoke')}>Revoke</button>
            <button class="bulk-btn bulk-danger" @click=${() => this.bulkAction('delete')}>Delete</button>
          </div>
        ` : nothing}
      </div>
    `;
  }

  private renderAddDropdown() {
    const q = this._filterQuery.toLowerCase();
    const items = q
      ? this.availableConnectors.filter(c => c.label.toLowerCase().includes(q))
      : this.availableConnectors;

    return html`
      <div class="dropdown">
        <input class="dropdown-filter" type="text" placeholder="Filter connectors..."
               .value=${this._filterQuery}
               @input=${(e: Event) => { this._filterQuery = (e.target as HTMLInputElement).value; }}>
        <div class="dropdown-list">
          ${items.length === 0
            ? html`<div class="dropdown-empty">All connectors are configured</div>`
            : items.map(item => html`
                <div class="dropdown-group">
                  ${!item.children || item.children.length === 0
                    ? html`<button class="dropdown-item" @click=${() => this.handleAddSelect(item.id)}>
                        ${item.iconUrl ? html`<img class="provider-icon" src=${item.iconUrl} alt="">` : nothing}
                        ${item.label}
                        <span class="type-badge ${item.authType === 'oauth' ? 'oauth' : 'token'}">${item.authType}</span>
                      </button>`
                    : item.children.length === 1
                      ? html`<button class="dropdown-item" @click=${() => this.handleAddSelect(item.children?.[0]?.id ?? item.id)}>
                          ${item.iconUrl ? html`<img class="provider-icon" src=${item.iconUrl} alt="">` : nothing}
                          ${item.label}
                          <span class="type-badge ${item.authType === 'oauth' ? 'oauth' : 'token'}">${item.authType}</span>
                        </button>`
                      : html`
                          <button class="dropdown-parent dropdown-item" @click=${() => this.handleAddSelect(item.id)}>
                            ${item.iconUrl ? html`<img class="provider-icon" src=${item.iconUrl} alt="">` : nothing}
                            ${item.label}
                            <span class="type-badge ${item.authType === 'oauth' ? 'oauth' : 'token'}">${item.authType}</span>
                          </button>
                          ${item.children.map(child => html`
                            <button class="dropdown-sub" @click=${() => this.handleAddSelect(child.id)}>
                              + ${child.label}
                              ${child.platform ? html`<span class="platform-tag">${child.platform}</span>` : nothing}
                            </button>
                          `)}
                        `
                  }
                </div>
              `)}
        </div>
      </div>
    `;
  }

  private renderFamily(family: FamilyGroup): TemplateResult {
    const p = family.parent;
    const st = inferStatus(p);
    const type = credentialType(p);
    return html`
      <div class="family-group">
        <div class="cred-row">
          <input type="checkbox" class="cred-select" .checked=${this._selected.has(p.providerId)}
                 @change=${() => this.toggleSelect(p.providerId)}>
          <div class="cred-row-main" style="cursor:pointer" @click=${() => this.emitConnectorSelect(p.providerId)}>
            ${p.iconUrl ? html`<img class="provider-icon" src=${p.iconUrl} alt="">` : nothing}
            <span class="cred-name">${p.displayName}</span>
            <span class="type-badge ${type}">${type === 'oauth' ? 'OAuth' : 'Token'}</span>
            <span class="status-pill ${STATUS_CSS[st]}">${STATUS_LABELS[st]}</span>
          </div>
          <div class="cred-actions">
            <button class="action-btn bulk-outline" @click=${() => this.emitAction('disable', p)}>Disable</button>
            <button class="action-btn bulk-outline" @click=${() => this.emitAction('revoke', p)}>Revoke</button>
            <button class="action-btn bulk-danger" @click=${() => this.emitAction('delete', p)}>Delete</button>
          </div>
        </div>
        ${family.children.map(child => this.renderChildRow(child))}
      </div>
    `;
  }

  private renderChildRow(row: ProviderRow): TemplateResult {
    const st = inferStatus(row);
    const isActive = st === 'active';
    return html`
      <div class="child-row child-row--clickable" @click=${() => this.emitConnectorSelect(row.providerId)}>
        <input type="checkbox" class="cred-select" .checked=${this._selected.has(row.providerId)}
               @change=${(e: Event) => { e.stopPropagation(); this.toggleSelect(row.providerId); }}>
        <div class="cred-row-main">
          <span class="child-name">${row.displayName || row.providerId}</span>
          ${row.platform ? html`<span class="platform-tag">${row.platform}</span>` : nothing}
          <span class="status-pill ${STATUS_CSS[st]}">${STATUS_LABELS[st]}</span>
        </div>
        <div class="cred-actions">
          ${isActive
            ? html`<button class="action-btn bulk-outline" @click=${() => this.emitAction('disable', row)}>Disable</button>`
            : html`<button class="action-btn bulk-outline" @click=${() => this.emitAction('enable', row)}>Enable</button>`
          }
        </div>
      </div>
    `;
  }

  private renderStandaloneRow(row: ProviderRow): TemplateResult {
    const st = inferStatus(row);
    const type = credentialType(row);
    return html`
      <div class="cred-row">
        <input type="checkbox" class="cred-select" .checked=${this._selected.has(row.providerId)}
               @change=${() => this.toggleSelect(row.providerId)}>
        <div class="cred-row-main" style="cursor:pointer" @click=${() => this.emitConnectorSelect(row.providerId)}>
          ${row.iconUrl ? html`<img class="provider-icon" src=${row.iconUrl} alt="">` : nothing}
          <span class="cred-name">${row.displayName}</span>
          <span class="type-badge ${type}">${type === 'oauth' ? 'OAuth' : 'Token'}</span>
          <span class="status-pill ${STATUS_CSS[st]}">${STATUS_LABELS[st]}</span>
        </div>
        <div class="cred-actions">
          <button class="action-btn bulk-outline" @click=${() => this.emitAction('disable', row)}>Disable</button>
          <button class="action-btn bulk-outline" @click=${() => this.emitAction('revoke', row)}>Revoke</button>
          <button class="action-btn bulk-danger" @click=${() => this.emitAction('delete', row)}>Delete</button>
        </div>
      </div>
    `;
  }

  private renderSecretPanel(detail: CreatedCredentialDetail) {
    return html`
      <div class="secret-panel">
        <span class="secret-title">Credential created: ${detail.credential.name}</span>
        <span class="secret-warning">Copy this value now — it will not be shown again.</span>
        <div class="secret-value">${detail.secret}</div>
        <div class="secret-actions">
          <button class="copy-secret-btn" @click=${() => navigator.clipboard?.writeText(detail.secret).catch(() => undefined)}>Copy</button>
          <button class="dismiss-secret-btn" @click=${this.dismissSecret}>Done</button>
        </div>
      </div>
    `;
  }

  private isAllSelected(): boolean {
    const all = this.allRowIds();
    return all.length > 0 && all.every(id => this._selected.has(id));
  }

  private allRowIds(): string[] {
    const ids: string[] = [];
    for (const row of this.providerRows) {
      ids.push(row.providerId);
      if (row.children) {
        for (const child of row.children) ids.push(child.providerId);
      }
    }
    return ids;
  }

  private toggleSelect(id: string): void {
    const next = new Set(this._selected);
    if (next.has(id)) next.delete(id); else next.add(id);
    this._selected = next;
  }

  private toggleSelectAll(e: Event): void {
    const checked = (e.target as HTMLInputElement).checked;
    this._selected = checked ? new Set(this.allRowIds()) : new Set();
  }

  private emitAction(action: string, row: ProviderRow): void {
    emitPagesEvent(this, 'credential.' + action, {
      providerId: row.providerId,
      displayName: row.displayName,
    });
  }

  private bulkAction(action: string): void {
    for (const id of this._selected) {
      emitPagesEvent(this, 'credential.' + action, { providerId: id });
    }
    this._selected = new Set();
  }

  private handleAddSelect(connectorId: string): void {
    this._addDropdownOpen = false;
    this._filterQuery = '';
    this.emitConnectorSelect(connectorId);
  }

  private _clickOutsideHandler: ((e: MouseEvent) => void) | null = null;
  private _mouseLeaveTimer: ReturnType<typeof setTimeout> | null = null;

  private toggleAddDropdown(): void {
    this._addDropdownOpen = !this._addDropdownOpen;
    this._filterQuery = '';
    if (this._addDropdownOpen) {
      this._clickOutsideHandler = (e: MouseEvent) => {
        const path = e.composedPath();
        if (!path.includes(this)) {
          this._closeDropdown();
        }
      };
      setTimeout(() => document.addEventListener('click', this._clickOutsideHandler!), 0);
    } else {
      this._closeDropdown();
    }
  }

  private _closeDropdown(): void {
    this._addDropdownOpen = false;
    this._filterQuery = '';
    this._removeClickOutside();
    this._clearMouseLeaveTimer();
  }

  private _handleDropdownMouseLeave(): void {
    this._mouseLeaveTimer = setTimeout(() => { this._closeDropdown(); }, 2000);
  }

  private _handleDropdownMouseEnter(): void {
    this._clearMouseLeaveTimer();
  }

  private _clearMouseLeaveTimer(): void {
    if (this._mouseLeaveTimer !== null) {
      clearTimeout(this._mouseLeaveTimer);
      this._mouseLeaveTimer = null;
    }
  }

  private _removeClickOutside(): void {
    if (this._clickOutsideHandler) {
      document.removeEventListener('click', this._clickOutsideHandler);
      this._clickOutsideHandler = null;
    }
  }

  private emitConnectorSelect(connectorId: string): void {
    emitPagesEvent(this, 'connector.select', { connectorId });
  }

  private dismissSecret(): void {
    this._secretDismissed = true;
    if (this.createdSecret) {
      emitPagesEvent(this, AuthTopics.CREDENTIAL_SECRET_DISMISSED, {
        credentialId: this.createdSecret.credential.credentialId,
      });
    }
  }
}
