import { LitElement, html, css, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { emitPagesEvent } from '@casehubio/pages-data';
import { statusStepItemStyles } from '@casehubio/pages-primitives/status-step';
import '@casehubio/pages-primitives/status-step';
import type { StatusStepNode } from '@casehubio/pages-primitives/status-step';
import type { GoalNode } from './types.js';
import { goalToStepNode } from './types.js';

@customElement('pages-goal-progress')
export class PagesGoalProgress extends LitElement {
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

    .content {
      flex: 1;
      min-width: 0;
    }

    .goal-description {
      font-size: var(--pages-font-size-xs, 11px);
      color: var(--pages-neutral-8, #9399b2);
      line-height: var(--pages-line-height-xs, 1.3);
      margin-top: var(--pages-space-0-5, 2px);
    }

    .goal-label--muted {
      color: var(--pages-neutral-7, #7f849c);
    }

    ${statusStepItemStyles}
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

  private _handlePrimitiveEvent = (e: Event): void => {
    const detail = (e as CustomEvent).detail;
    if (detail.topic === 'status-step:select') {
      e.stopPropagation();
      emitPagesEvent(this, 'goal:selected', { id: detail.payload.id });
    }
  };

  private _renderGoalItem = (node: StatusStepNode, _index: number, _selected: boolean): ReturnType<typeof html> => {
    const goal = this.goals.find(g => g.id === node.id);
    const muted = goal?.status === 'pending' || goal?.status === 'blocked';
    return html`
      <span class="ssi-dot ssi-dot--${node.variant}" aria-hidden="true"></span>
      <span class="ssi-content">
        <span class="ssi-label ${muted ? 'goal-label--muted' : ''}">${node.label}</span>
        ${goal?.description ? html`<span class="goal-description">${goal.description}</span>` : nothing}
      </span>
    `;
  };

  override render() {
    const stepNodes = this.goals.map(goalToStepNode);

    return html`
      <nav class="sidebar" aria-label="Goal steps">
        <pages-status-step-list
          direction="vertical"
          .items=${stepNodes}
          .renderItem=${this._renderGoalItem}
          selected-id=${this.selectedGoalId ?? nothing}
          aria-label="Goal steps"
          @pages-event=${this._handlePrimitiveEvent}
        ></pages-status-step-list>
      </nav>
      <div class="content">
        <slot></slot>
      </div>
    `;
  }
}
