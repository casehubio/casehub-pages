import { LitElement, html, css, nothing } from 'lit';
import type { CSSResult, TemplateResult } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { emitPagesEvent } from '@casehubio/pages-data';
import '@casehubio/pages-primitives/status-step';
import type { StatusStepNode } from '@casehubio/pages-primitives/status-step';
import type { WizardStep } from './types.js';
import { wizardStepToNode } from './types.js';

const wizardItemStyles: CSSResult = css`
  .ssl-item {
    flex: 1;
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .ssi-dot {
    margin-top: 0;
  }

  .ssi-label {
    display: block;
    text-align: center;
  }

  .sw-label--muted {
    color: var(--pages-neutral-7, #7f849c);
  }
`;

@customElement('pages-step-wizard')
export class PagesStepWizard extends LitElement {
  @property({ attribute: false }) steps: WizardStep[] = [];
  @property({ attribute: 'active-step-id' }) activeStepId?: string;

  private _wizardItemStyles = [wizardItemStyles];

  static override styles = css`
    :host {
      display: block;
      font-family: var(--pages-font-family, 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif);
    }

    .sw-separator {
      height: 1px;
      background: var(--pages-neutral-4, #45475a);
      margin: var(--pages-space-3, 12px) 0;
    }
  `;

  override connectedCallback(): void {
    super.connectedCallback();
    this.setAttribute('role', 'region');
    this.setAttribute('aria-label', 'Step wizard');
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

  private _renderWizardItem = (node: StatusStepNode, _index: number, _selected: boolean): TemplateResult => {
    const step = this.steps.find(s => s.id === node.id);
    const muted = step?.status === 'upcoming';
    return html`
      <span class="ssi-dot ssi-dot--${node.variant}" aria-hidden="true"></span>
      <span class="ssi-content">
        <span class="ssi-label ${muted ? 'sw-label--muted' : ''}">${node.label}</span>
      </span>
    `;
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
          .renderItem=${this._renderWizardItem}
          .additionalStyles=${this._wizardItemStyles}
          selected-id=${this.activeStepId ?? nothing}
          @pages-event=${this._handlePrimitiveEvent}
        ></pages-status-step-list>
        <div class="sw-separator" aria-hidden="true"></div>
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
