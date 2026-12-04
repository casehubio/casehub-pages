import { LitElement, html, css, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { emitPagesEvent } from '@casehubio/pages-data';
import '@casehubio/pages-primitives/status-step';
import type { StatusStepNode } from '@casehubio/pages-primitives/status-step';
import type { WizardStep } from './types.js';

function wizardStepToNode(step: WizardStep): StatusStepNode {
  const variantMap = { done: 'success', current: 'accent', upcoming: 'neutral' } as const;
  const node: StatusStepNode = {
    id: step.id,
    label: step.label,
    variant: variantMap[step.status],
    disabled: step.status === 'upcoming',
  };
  if (step.status === 'current') node.ariaCurrent = 'step';
  return node;
}

@customElement('pages-step-wizard')
export class PagesStepWizard extends LitElement {
  @property({ attribute: false }) steps: WizardStep[] = [];
  @property({ attribute: 'active-step-id' }) activeStepId?: string;

  static override styles = css`
    :host { display: block; }
  `;

  override connectedCallback(): void {
    super.connectedCallback();
    if (!this.activeStepId) {
      this._defaultToCurrentStep();
    }
  }

  override willUpdate(changed: Map<string, unknown>): void {
    if (changed.has('steps')) {
      const exists = this.activeStepId && this.steps.some(s => s.id === this.activeStepId);
      if (!exists) {
        this._defaultToCurrentStep();
      }
    }
  }

  private _defaultToCurrentStep(): void {
    const current = this.steps.find(s => s.status === 'current');
    if (current) this.activeStepId = current.id;
  }

  private _handlePrimitiveEvent = (e: Event): void => {
    const detail = (e as CustomEvent).detail;
    if (detail.topic === 'status-step:select') {
      e.stopPropagation();
      emitPagesEvent(this, 'step:selected', { id: detail.payload.id });
    }
  };

  completeStep(id: string): void {
    emitPagesEvent(this, 'step:completed', { id });
  }

  override render() {
    const isSingle = this.steps.length <= 1;
    const nodes = this.steps.map(wizardStepToNode);

    return html`
      ${isSingle ? nothing : html`
        <pages-status-step-list
          direction="horizontal"
          .items=${nodes}
          selected-id=${this.activeStepId ?? nothing}
          @pages-event=${this._handlePrimitiveEvent}
        ></pages-status-step-list>
      `}
      <slot name="step-content"></slot>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'pages-step-wizard': PagesStepWizard;
  }
}
