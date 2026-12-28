import { LitElement, html, css, nothing, type TemplateResult } from 'lit';
import { property, state } from 'lit/decorators.js';
import type { PlaybookCatalogEntry, TriggerType, PlaybookStatus } from './types.js';

interface CategorySummary {
  category: string;
  count: number;
  triggerTypes: TriggerType[];
}

export class PagesPlaybookCatalog extends LitElement {
  static override styles = css`
    :host {
      display: block;
      font-family: var(--pages-font-family, system-ui, sans-serif);
      font-size: var(--pages-font-size-base, 14px);
      color: var(--pages-neutral-12, #1a1a1a);
    }
    .header {
      display: flex; align-items: center; justify-content: space-between;
      padding: var(--pages-space-3, 12px) var(--pages-space-4, 16px);
      border-bottom: 1px solid var(--pages-neutral-4, #e5e5e5);
    }
    .header h2 { margin: 0; font-size: 1.25em; font-weight: 600; }
    .breadcrumb {
      font-size: var(--pages-font-size-sm, 12px);
      color: var(--pages-neutral-8, #999);
      padding: var(--pages-space-2, 8px) var(--pages-space-4, 16px);
    }
    .breadcrumb a {
      color: var(--pages-accent-9, #2563eb); cursor: pointer; text-decoration: none;
    }
    .breadcrumb a:hover { text-decoration: underline; }
    .mode-toggle {
      display: flex; border: 1px solid var(--pages-neutral-5, #d4d4d4);
      border-radius: var(--pages-radius-sm, 4px); overflow: hidden;
    }
    .mode-toggle button {
      background: none; border: none; padding: 4px 10px;
      font-size: var(--pages-font-size-sm, 12px); cursor: pointer;
      color: var(--pages-neutral-9, #737373);
    }
    .mode-toggle button.active {
      background: var(--pages-accent-3, #e8eaf6);
      color: var(--pages-accent-9, #2563eb); font-weight: 600;
    }
    .grid {
      display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: var(--pages-space-4, 16px); padding: var(--pages-space-4, 16px);
    }
    .category-card, .playbook-card {
      background: var(--pages-neutral-2, #fafafa);
      border: 1px solid var(--pages-neutral-4, #e5e5e5);
      border-radius: var(--pages-radius-lg, 8px);
      padding: var(--pages-space-4, 16px); cursor: pointer;
      transition: border-color 0.15s, box-shadow 0.15s;
    }
    .category-card:hover, .playbook-card:hover {
      border-color: var(--pages-accent-6, #818cf8);
      box-shadow: 0 2px 8px rgba(0,0,0,0.08);
    }
    .category-card .category-name {
      font-size: 1.1em; font-weight: 600; margin-bottom: 4px;
    }
    .category-card .category-count {
      font-size: var(--pages-font-size-sm, 12px); color: var(--pages-neutral-8, #999);
    }
    .playbook-card .hero-icon { font-size: 24px; margin-bottom: 8px; }
    .playbook-card .title { font-weight: 600; margin-bottom: 4px; }
    .playbook-card .description {
      font-size: var(--pages-font-size-sm, 12px); color: var(--pages-neutral-9, #737373);
      margin-bottom: 8px;
    }
    .chips { display: flex; flex-wrap: wrap; gap: 4px; }
    .chip {
      font-size: 10px; padding: 2px 8px;
      border-radius: 10px; white-space: nowrap;
      background: var(--pages-neutral-3, #f5f5f5);
      color: var(--pages-neutral-9, #737373);
    }
    .chip.trigger-voice { background: rgba(139,92,246,0.15); color: #7c3aed; }
    .chip.trigger-event { background: rgba(245,158,11,0.15); color: #d97706; }
    .chip.trigger-schedule { background: rgba(59,130,246,0.15); color: #2563eb; }
    .chip.trigger-manual { background: rgba(107,114,128,0.15); color: #4b5563; }
    .chip.status-active { background: rgba(34,197,94,0.15); color: #16a34a; }
    .chip.status-completed { background: rgba(107,114,128,0.15); color: #6b7280; }
    .voice-commands {
      font-size: 10px; color: var(--pages-neutral-8, #999); margin-top: 8px;
      font-style: italic;
    }
    .filter-bar {
      display: flex; flex-wrap: wrap; gap: 6px; align-items: center;
      padding: var(--pages-space-2, 8px) var(--pages-space-4, 16px);
      border-bottom: 1px solid var(--pages-neutral-4, #e5e5e5);
    }
    .filter-bar input {
      flex: 1; min-width: 120px; padding: 4px 8px;
      border: 1px solid var(--pages-neutral-5, #d4d4d4);
      border-radius: var(--pages-radius-sm, 4px);
      background: var(--pages-neutral-1, #fff);
      color: var(--pages-neutral-12, #1a1a1a);
      font-size: var(--pages-font-size-sm, 12px);
    }
    .filter-chip {
      font-size: 10px; padding: 2px 8px; border-radius: 10px; cursor: pointer;
      border: 1px solid var(--pages-neutral-5, #d4d4d4);
      background: none; color: var(--pages-neutral-9, #737373);
    }
    .filter-chip.active {
      background: var(--pages-accent-3, #e8eaf6);
      border-color: var(--pages-accent-6, #818cf8);
      color: var(--pages-accent-9, #2563eb);
    }
    .list { padding: var(--pages-space-4, 16px); }
    .playbook-row {
      display: flex; align-items: center; gap: var(--pages-space-3, 12px);
      padding: var(--pages-space-2, 8px) 0;
      border-bottom: 1px solid var(--pages-neutral-3, #f5f5f5);
      cursor: pointer;
    }
    .playbook-row:hover { background: var(--pages-neutral-2, #fafafa); }
    .playbook-row .title { font-weight: 500; flex: 1; }
    .playbook-row .category-badge {
      font-size: 10px; padding: 2px 8px; border-radius: 10px;
      background: var(--pages-neutral-3, #f5f5f5);
      color: var(--pages-neutral-8, #999);
    }
    .empty {
      padding: var(--pages-space-8, 32px);
      text-align: center; color: var(--pages-neutral-8, #999);
      font-style: italic;
    }
  `;

  @property({ attribute: false }) entries: PlaybookCatalogEntry[] = [];
  @property({ type: String }) mode: 'tiles' | 'list' = 'tiles';
  @property({ type: String }) category: string | null = null;
  @property({ attribute: false }) triggerFilter: TriggerType | null = null;

  @state() private _searchText = '';

  private _getCategories(): CategorySummary[] {
    const map = new Map<string, { count: number; triggers: Set<TriggerType> }>();
    for (const e of this._filteredEntries()) {
      const entry = map.get(e.category) ?? { count: 0, triggers: new Set<TriggerType>() };
      entry.count++;
      entry.triggers.add(e.triggerType);
      map.set(e.category, entry);
    }
    return Array.from(map.entries()).map(([category, v]) => ({
      category, count: v.count, triggerTypes: Array.from(v.triggers),
    }));
  }

  private _filteredEntries(): PlaybookCatalogEntry[] {
    let result = this.entries;
    if (this.category) result = result.filter(e => e.category === this.category);
    if (this.triggerFilter) result = result.filter(e => e.triggerType === this.triggerFilter);
    if (this._searchText) {
      const q = this._searchText.toLowerCase();
      result = result.filter(e =>
        e.displayName.toLowerCase().includes(q) ||
        e.description.toLowerCase().includes(q) ||
        e.voiceCommands.some(vc => vc.toLowerCase().includes(q)),
      );
    }
    return result;
  }

  private _triggerClass(type: TriggerType): string {
    return `trigger-${type.toLowerCase()}`;
  }

  private _statusClass(status?: PlaybookStatus): string {
    if (!status || status === 'idle') return '';
    return `status-${status}`;
  }

  private _fireSelect(name: string): void {
    this.dispatchEvent(new CustomEvent('playbook-select', {
      detail: { name }, bubbles: true, composed: true,
    }));
  }

  private _fireCategorySelect(category: string): void {
    this.category = category;
    this.dispatchEvent(new CustomEvent('category-select', {
      detail: { category }, bubbles: true, composed: true,
    }));
  }

  override render(): TemplateResult {
    return html`
      <div class="header">
        <h2>Playbooks</h2>
        <div class="mode-toggle">
          <button class=${this.mode === 'tiles' ? 'active' : ''}
                  @click=${() => { this.mode = 'tiles'; }}
                  aria-label="Tile view">▦</button>
          <button class=${this.mode === 'list' ? 'active' : ''}
                  @click=${() => { this.mode = 'list'; }}
                  aria-label="List view">☰</button>
        </div>
      </div>
      ${this.category ? html`
        <div class="breadcrumb">
          <a @click=${() => { this.category = null; }}>All Playbooks</a> › ${this.category}
        </div>
      ` : nothing}
      ${this._renderFilterBar()}
      ${this.mode === 'tiles' ? this._renderTiles() : this._renderList()}
    `;
  }

  private _renderFilterBar(): TemplateResult {
    const triggers: TriggerType[] = ['VOICE', 'EVENT', 'SCHEDULE', 'MANUAL'];
    return html`
      <div class="filter-bar">
        <input type="text" placeholder="Search playbooks..."
               .value=${this._searchText}
               @input=${(e: Event) => { this._searchText = (e.target as HTMLInputElement).value; }}
               aria-label="Search playbooks" />
        ${triggers.map(t => html`
          <button class="filter-chip ${this.triggerFilter === t ? 'active' : ''}"
                  @click=${() => { this.triggerFilter = this.triggerFilter === t ? null : t; }}>${t}</button>
        `)}
      </div>
    `;
  }

  private _renderTiles(): TemplateResult {
    if (!this.category) {
      const categories = this._getCategories();
      if (categories.length === 0) return html`<div class="empty">No playbooks available</div>`;
      return html`<div class="grid">${categories.map(c => this._renderCategoryCard(c))}</div>`;
    }
    const entries = this._filteredEntries();
    if (entries.length === 0) return html`<div class="empty">No playbooks in this category</div>`;
    return html`<div class="grid">${entries.map(e => this._renderPlaybookCard(e))}</div>`;
  }

  private _renderCategoryCard(cat: CategorySummary): TemplateResult {
    return html`
      <div class="category-card" @click=${() => { this._fireCategorySelect(cat.category); }}
           role="button" tabindex="0" aria-label="${cat.category}">
        <div class="category-name">${cat.category}</div>
        <div class="category-count">${cat.count} playbook${cat.count !== 1 ? 's' : ''}</div>
        <div class="chips" style="margin-top: 8px">
          ${cat.triggerTypes.map(t => html`<span class="chip ${this._triggerClass(t)}">${t}</span>`)}
        </div>
      </div>
    `;
  }

  private _renderPlaybookCard(entry: PlaybookCatalogEntry): TemplateResult {
    return html`
      <div class="playbook-card" @click=${() => { this._fireSelect(entry.name); }}
           role="button" tabindex="0" aria-label="${entry.displayName}">
        ${entry.hero?.icon ? html`<div class="hero-icon">${entry.hero.icon}</div>` : nothing}
        <div class="title">${entry.hero?.title ?? entry.displayName}</div>
        <div class="description">${entry.hero?.subtitle ?? entry.description}</div>
        <div class="chips">
          <span class="chip ${this._triggerClass(entry.triggerType)}">${entry.triggerType}</span>
          ${entry.status && entry.status !== 'idle'
            ? html`<span class="chip ${this._statusClass(entry.status)}">${entry.status}</span>`
            : nothing}
        </div>
        ${entry.voiceCommands.length > 0 ? html`
          <div class="voice-commands">"${entry.voiceCommands[0]}"</div>
        ` : nothing}
      </div>
    `;
  }

  private _renderList(): TemplateResult {
    const entries = this._filteredEntries();
    if (entries.length === 0) return html`<div class="empty">No playbooks match your filters</div>`;
    return html`
      <div class="list">
        ${entries.map(e => this._renderPlaybookRow(e))}
      </div>
    `;
  }

  private _renderPlaybookRow(entry: PlaybookCatalogEntry): TemplateResult {
    return html`
      <div class="playbook-row" @click=${() => { this._fireSelect(entry.name); }}
           role="button" tabindex="0" aria-label="${entry.displayName}">
        <span class="title">${entry.displayName}</span>
        <span class="category-badge">${entry.category}</span>
        <span class="chip ${this._triggerClass(entry.triggerType)}">${entry.triggerType}</span>
        ${entry.status && entry.status !== 'idle'
          ? html`<span class="chip ${this._statusClass(entry.status)}">${entry.status}</span>`
          : nothing}
      </div>
    `;
  }
}

if (!customElements.get('pages-playbook-catalog')) {
  customElements.define('pages-playbook-catalog', PagesPlaybookCatalog);
}
