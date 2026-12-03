import { LitElement, html, css, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import type { GoalNode } from './types.js';

@customElement('goal-breadcrumb-item')
export class GoalBreadcrumbItem extends LitElement {
  @property({ attribute: false }) goal!: GoalNode;
  @property({ type: Boolean }) selected = false;

  static override styles = css`
    :host {
      display: block;
    }

    .item {
      all: unset;
      display: flex;
      align-items: flex-start;
      gap: var(--pages-space-2, 8px);
      padding: var(--pages-space-2, 8px) var(--pages-space-3, 12px);
      border-radius: var(--pages-radius-md, 6px);
      cursor: default;
      border-left: 3px solid transparent;
      transition: background var(--pages-duration-fast, 0.1s) var(--pages-ease-out, ease-out);
      width: 100%;
      box-sizing: border-box;
    }

    .item.clickable {
      cursor: pointer;
    }
    .item.clickable:hover {
      background: var(--pages-neutral-3, rgba(255, 255, 255, 0.05));
    }

    .item.selected {
      background: var(--pages-accent-3, rgba(137, 180, 250, 0.1));
      border-left-color: var(--pages-accent-9, #89b4fa);
    }

    .indicator {
      width: 20px;
      height: 20px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      font-size: 11px;
      font-weight: 600;
      margin-top: 1px;
    }

    .indicator.satisfied {
      background: var(--pages-success-9, #a6e3a1);
      color: var(--pages-neutral-1, #1e1e2e);
    }
    .indicator.active {
      background: var(--pages-accent-9, #89b4fa);
      color: var(--pages-neutral-1, #1e1e2e);
    }
    .indicator.pending {
      background: transparent;
      border: 2px solid var(--pages-neutral-6, #585b70);
    }
    .indicator.blocked {
      background: transparent;
      border: 2px solid var(--pages-neutral-6, #585b70);
      font-size: 10px;
      color: var(--pages-neutral-6, #585b70);
    }

    .content {
      flex: 1;
      min-width: 0;
    }

    .label {
      font-size: var(--pages-font-size-sm, 13px);
      font-weight: var(--pages-font-weight-medium, 500);
      color: var(--pages-neutral-12, #cdd6f4);
      line-height: var(--pages-line-height-sm, 1.4);
    }

    .item.pending .label,
    .item.blocked .label {
      color: var(--pages-neutral-7, #7f849c);
    }

    .description {
      font-size: var(--pages-font-size-xs, 11px);
      color: var(--pages-neutral-8, #9399b2);
      line-height: var(--pages-line-height-xs, 1.3);
      margin-top: var(--pages-space-0-5, 2px);
    }
  `;

  private get _isClickable(): boolean {
    return this.goal.status === 'satisfied' || this.goal.status === 'active';
  }

  override render() {
    const { status, label, description } = this.goal;
    const clickable = this._isClickable;

    return html`
      <button
        class=${classMap({
          item: true,
          [status]: true,
          clickable,
          selected: this.selected,
        })}
        aria-label="${label}${status === 'satisfied' ? ', completed' : ''}"
        aria-disabled="${!clickable}"
        aria-current="${status === 'active' ? 'step' : nothing}"
        ?disabled=${!clickable}
      >
        <span class=${classMap({ indicator: true, [status]: true })}>
          ${status === 'satisfied' ? '✓'
            : status === 'blocked' ? '⊘'
            : nothing}
        </span>
        <span class="content">
          <span class="label">${label}</span>
          ${description ? html`<span class="description">${description}</span>` : nothing}
        </span>
      </button>
    `;
  }
}
