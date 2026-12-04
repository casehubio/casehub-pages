import { html, css, nothing } from 'lit';
import type { CSSResult, TemplateResult } from 'lit';
import type { StatusStepNode } from './types.js';

export function renderStatusStepItem(
  node: StatusStepNode,
  content?: TemplateResult
): TemplateResult {
  return html`
    <span class="ssi-dot ssi-dot--${node.variant}" aria-hidden="true"></span>
    <span class="ssi-content">
      <span class="ssi-label">${node.label}</span>
      ${content ?? nothing}
    </span>
  `;
}

export const statusStepItemStyles: CSSResult = css`
  .ssi-dot {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    flex-shrink: 0;
    margin-top: 2px;
  }

  .ssi-dot--success { background: var(--pages-success-9, #a6e3a1); }
  .ssi-dot--warning { background: var(--pages-warning-9, #f9e2af); }
  .ssi-dot--danger { background: var(--pages-danger-9, #f38ba8); }
  .ssi-dot--neutral { background: var(--pages-neutral-7, #585b70); }
  .ssi-dot--info { background: var(--pages-info-9, #74c7ec); }
  .ssi-dot--accent { background: var(--pages-accent-9, #89b4fa); }

  .ssi-content {
    flex: 1;
    min-width: 0;
  }

  .ssi-label {
    font-size: var(--pages-font-size-sm, 13px);
    font-weight: var(--pages-font-weight-medium, 500);
    color: var(--pages-neutral-12, #cdd6f4);
    line-height: var(--pages-line-height-sm, 1.4);
  }
`;
