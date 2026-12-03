import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { emitPagesEvent } from '@casehubio/pages-data';
import { RovingTabindexMixin } from '@casehubio/pages-primitives/a11y';
import type { GoalNode } from './types.js';
import './goal-breadcrumb-item.js';

@customElement('pages-goal-progress')
export class PagesGoalProgress extends RovingTabindexMixin(LitElement) {
  override rovingSelector = 'goal-breadcrumb-item';
  override rovingDirection = 'vertical' as const;

  @property({ attribute: false }) goals: GoalNode[] = [];
  @property({ attribute: 'selected-goal-id' }) selectedGoalId?: string;

  static override styles = css`
    :host {
      display: flex;
      gap: var(--pages-space-6, 24px);
      font-family: var(--pages-font-family, 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif);
    }

    .sidebar {
      width: var(--pages-goal-sidebar-width, 220px);
      flex-shrink: 0;
    }

    .breadcrumb-list {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: var(--pages-space-1, 4px);
    }

    .connector {
      width: 2px;
      height: var(--pages-space-1, 4px);
      margin-left: 21px;
    }
    .connector.satisfied {
      background: var(--pages-success-6, #74c7a4);
    }
    .connector.pending {
      background: var(--pages-neutral-4, #45475a);
    }

    .content {
      flex: 1;
      min-width: 0;
    }
  `;

  override connectedCallback(): void {
    super.connectedCallback();
    this.setAttribute('role', 'region');
    this.setAttribute('aria-label', 'Goal progress');
    if (!this.selectedGoalId) {
      this._defaultToActiveGoal();
    }
  }

  override willUpdate(changed: Map<string, unknown>): void {
    if (changed.has('goals')) {
      const selectedExists = this.selectedGoalId && this.goals.some(g => g.id === this.selectedGoalId);
      if (!selectedExists) {
        this._defaultToActiveGoal();
      }
    }
  }

  private _defaultToActiveGoal(): void {
    const active = this.goals.find(g => g.status === 'active');
    if (active) this.selectedGoalId = active.id;
  }

  private _handleItemClick(goal: GoalNode): void {
    if (goal.status === 'satisfied' || goal.status === 'active') {
      emitPagesEvent(this, 'goal:selected', { id: goal.id });
    }
  }

  override render() {
    return html`
      <nav class="sidebar" aria-label="Goal steps">
        <ol class="breadcrumb-list" role="list">
          ${this.goals.map((goal, i) => html`
            <li>
              <goal-breadcrumb-item
                .goal=${goal}
                .selected=${goal.id === this.selectedGoalId}
                @click=${() => this._handleItemClick(goal)}
              ></goal-breadcrumb-item>
            </li>
            ${i < this.goals.length - 1 ? html`
              <li aria-hidden="true">
                <div class="connector ${goal.status === 'satisfied' ? 'satisfied' : 'pending'}"></div>
              </li>
            ` : ''}
          `)}
        </ol>
      </nav>
      <div class="content">
        <slot></slot>
      </div>
    `;
  }
}
