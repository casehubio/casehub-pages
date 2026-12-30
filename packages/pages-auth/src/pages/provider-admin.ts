import { LitElement, html, css, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { emitPagesEvent } from '@casehubio/pages-data';
import type { ProviderConfig, ProviderFieldInfo, InstanceSummary } from '../types/provider.js';
import { AuthTopics } from '../topics.js';

const DEFAULT_OAUTH_FIELDS: readonly ProviderFieldInfo[] = [
  { name: 'client-id', description: 'Client ID', required: true, sensitive: false, help: 'Paste client ID', configured: false, source: null },
  { name: 'client-secret', description: 'Client Secret', required: false, sensitive: true, help: 'Paste client secret', configured: false, source: null },
];

function kebabToCamel(s: string): string {
  return s.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
}

function credentialValue(credentials: ProviderConfig['credentials'], fieldName: string): string | undefined {
  if (!credentials) return undefined;
  const camel = kebabToCamel(fieldName) as keyof typeof credentials;
  return credentials[camel] ?? undefined;
}

@customElement('pages-provider-admin')
export class PagesProviderAdmin extends LitElement {
  @property({ attribute: false }) providers: readonly ProviderConfig[] = [];

  @state() private _expandedProvider: string | null = null;
  @state() private _fieldValues = new Map<string, string>();
  @state() private _visibleFields = new Set<string>();

  static override styles = css`
    :host { display: block; font-family: var(--pages-font-family, system-ui); color: var(--pages-neutral-12, inherit); }
    h2 { font-size: 1.1rem; font-weight: 600; margin: 0 0 0.75rem; }
    .list { display: flex; flex-direction: column; gap: 0.5rem; }
    .admin-row {
      padding: 0.75rem 1rem;
      border: 1px solid var(--pages-neutral-4, rgba(0,0,0,0.1));
      border-radius: var(--pages-radius-2, 6px);
      font-size: 0.875rem;
    }
    .row-header { display: flex; align-items: center; gap: 0.75rem; }
    .provider-name { font-weight: 600; flex: 1; }
    .config-status {
      display: inline-block; padding: 0.125rem 0.5rem;
      border-radius: var(--pages-radius-1, 4px); font-size: 0.75rem; font-weight: 500;
    }
    .config-status.configured {
      background: var(--pages-success-3, rgba(40,167,69,0.15));
      color: var(--pages-success-11, #155724);
    }
    .config-status.not-configured {
      background: var(--pages-neutral-3, rgba(108,117,125,0.15));
      color: var(--pages-neutral-11, #495057);
    }
    .configure-btn {
      padding: 0.375rem 0.75rem;
      border: 1px solid var(--pages-neutral-6, rgba(0,0,0,0.15));
      border-radius: var(--pages-radius-2, 6px);
      background: var(--pages-neutral-1, rgba(255,255,255,0.9));
      color: inherit; cursor: pointer; font-size: 0.8125rem; font-family: inherit;
    }
    .configure-btn:hover { background: var(--pages-neutral-3, rgba(0,0,0,0.05)); }
    .config-form {
      margin-top: 0.75rem; padding-top: 0.75rem;
      border-top: 1px solid var(--pages-neutral-4, rgba(0,0,0,0.1));
    }
    .config-form label {
      display: block; margin-bottom: 0.25rem;
      font-weight: 500; font-size: 0.75rem; color: var(--pages-neutral-9, #888);
    }
    .config-form input {
      width: 100%; box-sizing: border-box;
      padding: 0.375rem 0.5rem; margin-bottom: 0.5rem;
      border: 1px solid var(--pages-neutral-5, rgba(0,0,0,0.12));
      border-radius: var(--pages-radius-1, 4px);
      font-family: inherit; font-size: 0.8125rem;
      background: var(--pages-neutral-1, rgba(255,255,255,0.9)); color: inherit;
    }
    .form-actions { display: flex; gap: 0.5rem; margin-top: 0.5rem; }
    .secret-label { display: flex; align-items: center; gap: 0.5rem; }
    .show-secret-btn {
      padding: 0.125rem 0.375rem; font-size: 0.6875rem;
      border: 1px solid var(--pages-neutral-6, rgba(0,0,0,0.15));
      border-radius: var(--pages-radius-1, 4px);
      background: var(--pages-neutral-1, rgba(255,255,255,0.9));
      color: inherit; cursor: pointer; font-family: inherit;
    }
    .show-secret-btn:hover { background: var(--pages-neutral-3, rgba(0,0,0,0.05)); }
    .save-config-btn, .cancel-config-btn {
      padding: 0.375rem 0.75rem;
      border: 1px solid var(--pages-neutral-6, rgba(0,0,0,0.15));
      border-radius: var(--pages-radius-2, 6px);
      background: var(--pages-neutral-1, rgba(255,255,255,0.9));
      color: inherit; cursor: pointer; font-size: 0.8125rem; font-family: inherit;
    }
    .save-config-btn:hover, .cancel-config-btn:hover { background: var(--pages-neutral-3, rgba(0,0,0,0.05)); }
    .field-label { display: flex; align-items: center; gap: 0.5rem; }
    .required-mark { color: var(--pages-danger-9, #c0392b); font-weight: 600; }
    .source-badge {
      display: inline-block; padding: 0.0625rem 0.375rem;
      border-radius: var(--pages-radius-1, 4px); font-size: 0.6875rem; font-weight: 500;
      background: var(--pages-neutral-3, rgba(108,117,125,0.15));
      color: var(--pages-neutral-9, #888);
    }
    .setup-info { margin-bottom: 0.75rem; font-size: 0.8125rem; color: var(--pages-neutral-11, #495057); }
    .setup-info a { color: var(--pages-accent-9, #0366d6); text-decoration: none; }
    .setup-info a:hover { text-decoration: underline; }
    .setup-info p { margin: 0 0 0.375rem; }
    .instance-list { margin-top: 0.75rem; }
    .instance-row {
      display: flex; align-items: center; gap: 0.75rem;
      padding: 0.5rem 0.75rem; margin-bottom: 0.25rem;
      border: 1px solid var(--pages-neutral-4, rgba(0,0,0,0.1));
      border-radius: var(--pages-radius-1, 4px);
      font-size: 0.8125rem;
    }
    .instance-name { flex: 1; font-weight: 500; }
    .instance-status {
      display: inline-block; padding: 0.0625rem 0.375rem;
      border-radius: var(--pages-radius-1, 4px); font-size: 0.6875rem; font-weight: 500;
    }
    .instance-status.configured, .instance-status.verified {
      background: var(--pages-success-3, rgba(40,167,69,0.15));
      color: var(--pages-success-11, #155724);
    }
    .instance-status.unconfigured {
      background: var(--pages-neutral-3, rgba(108,117,125,0.15));
      color: var(--pages-neutral-11, #495057);
    }
    .instance-delete-btn {
      padding: 0.125rem 0.375rem; font-size: 0.6875rem;
      border: 1px solid var(--pages-danger-6, rgba(192,57,43,0.3));
      border-radius: var(--pages-radius-1, 4px);
      background: transparent; color: var(--pages-danger-9, #c0392b);
      cursor: pointer; font-family: inherit;
    }
    .instance-delete-btn:hover { background: var(--pages-danger-3, rgba(192,57,43,0.1)); }
    .add-instance-btn {
      display: inline-flex; align-items: center; gap: 0.25rem;
      padding: 0.375rem 0.75rem; margin-top: 0.5rem;
      border: 1px dashed var(--pages-neutral-6, rgba(0,0,0,0.15));
      border-radius: var(--pages-radius-2, 6px);
      background: transparent; color: var(--pages-neutral-11, #495057);
      cursor: pointer; font-size: 0.8125rem; font-family: inherit;
    }
    .add-instance-btn:hover { background: var(--pages-neutral-3, rgba(0,0,0,0.05)); }
  `;

  override connectedCallback(): void {
    super.connectedCallback();
    this.setAttribute('role', 'region');
    this.setAttribute('aria-label', 'Provider administration');
  }

  override render() {
    const oauthProviders = this.providers.filter(p => p.type !== 'webauthn');

    return html`
      <h2>Provider Configuration</h2>
      <div class="list">
        ${oauthProviders.map(p => this.renderAdminRow(p))}
      </div>
    `;
  }

  private renderAdminRow(provider: ProviderConfig) {
    const isConfigured = provider.configured !== false;
    const isExpanded = this._expandedProvider === provider.providerId;

    return html`
      <div class="admin-row">
        <div class="row-header">
          <span class="provider-name">${provider.displayName}</span>
          <span class="config-status ${isConfigured ? 'configured' : 'not-configured'}">
            ${isConfigured ? 'Configured' : 'Not configured'}
          </span>
          <button class="configure-btn" @click=${() => this.toggleConfig(provider.providerId)}>
            ${isExpanded ? 'Close' : 'Configure'}
          </button>
        </div>
        ${isExpanded ? html`
          ${this.renderConfigForm(provider)}
          ${this.renderInstances(provider)}
        ` : nothing}
      </div>
    `;
  }

  private renderConfigForm(provider: ProviderConfig) {
    const fields = provider.fields ?? DEFAULT_OAUTH_FIELDS;
    const info = provider.setupInfo;

    return html`
      <div class="config-form">
        ${info?.consoleUrl || info?.instructions ? html`
          <div class="setup-info">
            ${info.instructions ? html`<p>${info.instructions}</p>` : nothing}
            ${info.consoleUrl ? html`<p><a href=${info.consoleUrl} target="_blank">${info.consoleLabel ?? 'Developer Console'} ↗</a></p>` : nothing}
          </div>
        ` : nothing}
        ${info?.redirectUri ? html`
          <label>Redirect URI</label>
          <input type="text" readonly .value=${info.redirectUri}
                 @click=${(e: Event) => (e.target as HTMLInputElement).select()} />
        ` : nothing}
        ${fields.map(f => this.renderField(f, provider))}
        <div class="form-actions">
          <button class="save-config-btn" @click=${() => this.saveConfig(provider)}>Save</button>
          <button class="cancel-config-btn" @click=${() => this.toggleConfig(null)}>Cancel</button>
        </div>
      </div>
    `;
  }

  private renderField(field: ProviderFieldInfo, provider: ProviderConfig) {
    const fieldId = `admin-${field.name}`;
    const isReadOnly = field.source === 'environment' || field.source === 'config';
    const isVisible = this._visibleFields.has(field.name);
    const existingValue = credentialValue(provider.credentials, field.name);

    return html`
      <div class="field-label">
        <label for=${fieldId}>${field.description}${field.required ? html`<span class="required-mark"> *</span>` : nothing}</label>
        ${isReadOnly ? html`<span class="source-badge">${field.source}</span>` : nothing}
        ${field.sensitive && existingValue && !isReadOnly ? html`
          <button class="show-secret-btn" @click=${() => this.toggleFieldVisibility(field.name)}>
            ${isVisible ? 'Hide' : 'Show'}
          </button>
        ` : nothing}
      </div>
      <input type=${field.sensitive && !isVisible ? 'password' : 'text'} id=${fieldId}
             placeholder=${isReadOnly ? '' : (field.configured && field.sensitive ? '••••••••  (unchanged if empty)' : (field.help ?? ''))}
             .value=${isVisible && existingValue ? existingValue : (this._fieldValues.get(field.name) ?? '')}
             ?readonly=${isReadOnly}
             @input=${(e: Event) => { this._fieldValues = new Map(this._fieldValues).set(field.name, (e.target as HTMLInputElement).value); }} />
    `;
  }

  private renderInstances(provider: ProviderConfig) {
    const instances = provider.instances;
    if (!instances || instances.length <= 1) return nothing;

    return html`
      <div class="instance-list">
        ${instances.filter(i => i.name !== 'default').map(instance => html`
          <div class="instance-row">
            <span class="instance-name">${instance.name}</span>
            <span class="instance-status ${instance.status.toLowerCase()}">${instance.status}</span>
            <button class="instance-delete-btn"
                    @click=${() => this.deleteInstance(provider.providerId, instance.name)}>
              Delete
            </button>
          </div>
        `)}
        <button class="add-instance-btn" @click=${() => this.addInstance(provider)}>
          + Add another
        </button>
      </div>
    `;
  }

  private deleteInstance(providerId: string, instanceName: string): void {
    emitPagesEvent(this, AuthTopics.PROVIDER_UNCONFIGURE_INSTANCE, {
      provider: providerId,
      instanceName,
    });
  }

  private addInstance(provider: ProviderConfig): void {
    this._fieldValues = new Map<string, string>();
    this._visibleFields = new Set<string>();
    this._expandedProvider = provider.providerId;
  }

  private toggleConfig(providerId: string | null): void {
    if (this._expandedProvider === providerId) {
      this._expandedProvider = null;
    } else {
      this._expandedProvider = providerId;
      this._fieldValues = new Map<string, string>();
      this._visibleFields = new Set<string>();
      const provider = this.providers.find(p => p.providerId === providerId);
      if (provider?.credentials) {
        const fields = provider.fields ?? DEFAULT_OAUTH_FIELDS;
        for (const f of fields) {
          const existing = credentialValue(provider.credentials, f.name);
          if (existing && !f.sensitive) this._fieldValues = new Map(this._fieldValues).set(f.name, existing);
        }
      }
    }
  }

  private toggleFieldVisibility(fieldName: string): void {
    const next = new Set(this._visibleFields);
    if (next.has(fieldName)) next.delete(fieldName);
    else next.add(fieldName);
    this._visibleFields = next;
  }

  private saveConfig(provider: ProviderConfig): void {
    const fields = provider.fields ?? DEFAULT_OAUTH_FIELDS;
    const requiredFields = fields.filter(f => f.required && f.source !== 'environment' && f.source !== 'config');
    const missingRequired = requiredFields.some(f => !this._fieldValues.get(f.name));
    if (missingRequired) return;

    const fieldEntries: Record<string, string> = {};
    for (const [name, value] of this._fieldValues) {
      if (value) fieldEntries[name] = value;
    }

    emitPagesEvent(this, AuthTopics.PROVIDER_CONFIGURE, {
      provider: provider.providerId,
      fields: fieldEntries,
    });
    this._expandedProvider = null;
    this._fieldValues = new Map<string, string>();
  }
}
