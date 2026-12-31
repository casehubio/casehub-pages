import { LitElement, html, css, nothing, type PropertyValues } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import type { SetupGraph, SetupEdge, DependencyNode, GoalNode, ActiveGoalContent, FormField } from '../types/setup-graph.js';
import { emitPagesEvent } from '@casehubio/pages-data';
import '../primitives/setup-credential-form.js';
import type { SetupCredentialForm } from '../primitives/setup-credential-form.js';
import '../primitives/setup-candidate-list.js';
import '../primitives/setup-instance-list.js';
import '../primitives/setup-status.js';
import '../primitives/setup-step-renderer.js';

interface AncestorEntry {
  connectorId: string;
  status: string;
  goals: GoalNode[];
  dependencies: DependencyNode[];
}

export const SetupWizardTopics = {
  CREDENTIAL_SUBMIT: 'setup.credential-submit',
  CREDENTIAL_CLEAR: 'setup.credential-clear',
  CREDENTIAL_DELETE: 'setup.credential-delete',
  MANUAL_SUBMIT: 'setup.manual-submit',
  PROVIDER_SELECT: 'setup.provider-select',
  PROVIDER_READY: 'setup.provider-ready',
  GRAPH_RELOAD: 'setup.graph-reload',
  CONNECTOR_SELECT: 'setup.connector-select',
  STEP_COMPLETE: 'setup.step-complete',
  STEP_RETRY: 'setup.step-retry',
  INSTANCE_REMOVE: 'setup.instance-remove',
  INSTANCE_ADD: 'setup.instance-add',
} as const;

@customElement('pages-setup-wizard')
export class PagesSetupWizard extends LitElement {
  @property({ attribute: false }) graph: SetupGraph | null = null;
  @property({ type: Boolean }) loading = false;
  @property() error = '';
  @property({ attribute: 'connector-id' }) connectorId = '';

  @state() private _activeConnectorId = '';
  @state() private _ancestorStack: AncestorEntry[] = [];
  @state() private _selectedGoalId: string | null = null;
  @state() private _submitting = false;
  @state() private _submitError = '';
  @state() private _addingInstance = false;
  @state() private _editingCredentials = false;
  private _adjacencyMap: Map<string, { to: string; type: string }[]> = new Map();

  static override styles = css`
    :host { display: block; font-family: var(--pages-font-family, system-ui, -apple-system, sans-serif); color: var(--pages-neutral-12, inherit); }

    .loading { text-align: center; padding: 32px; color: var(--pages-neutral-9, #666); }
    .error { padding: 16px; background: var(--pages-danger-3, #fef2f2); color: var(--pages-danger-9, #dc2626); border-radius: 8px; }

    .collapsed-row {
      display: flex; align-items: center; gap: 8px; padding: 12px 16px;
      background: var(--pages-neutral-2, #f9fafb); border: 1px solid var(--pages-neutral-5, #e5e7eb);
      border-radius: 8px; margin-bottom: 8px; cursor: pointer; font-size: 14px;
      transition: background 0.15s;
    }
    .collapsed-row:hover { background: var(--pages-neutral-3, #f3f4f6); }
    .collapse-icon { color: var(--pages-neutral-9, #9ca3af); font-size: 12px; }
    .connector-name { font-weight: 600; }
    .connector-summary { color: var(--pages-neutral-9, #666); }
    .dep-badges { margin-left: 12px; display: flex; gap: 4px; }
    .dep-badge { display: inline-block; padding: 2px 8px; border-radius: 10px; font-size: 11px; font-weight: 500; }
    .dep-badge--setup { background: var(--pages-warning-3, #fffbeb); color: var(--pages-warning-9, #d97706); }
    .dep-badge--ready { background: var(--pages-success-3, #f0fdf4); color: var(--pages-success-9, #16a34a); }

    .active-panel { border: 1px solid var(--pages-neutral-5, #e5e7eb); border-radius: 8px; padding: 20px; }
    .active-header { font-size: 18px; font-weight: 600; margin-bottom: 16px; }

    .goal-sidebar { display: flex; gap: 24px; }
    .sidebar { width: 200px; flex-shrink: 0; }
    .sidebar-step { display: flex; align-items: center; gap: 8px; padding: 6px 0; font-size: 13px; }
    .sidebar-step--clickable { cursor: pointer; }
    .sidebar-step--clickable:hover .step-label { color: var(--pages-accent-9, #2563eb); }
    .sidebar-step--selected { background: var(--pages-neutral-3, #f3f4f6); border-radius: 4px; padding: 6px 8px; margin: 0 -8px; }
    .dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
    .dot--satisfied { background: var(--pages-success-9, #16a34a); }
    .dot--active { background: var(--pages-accent-9, #2563eb); }
    .dot--blocked { background: var(--pages-danger-9, #dc2626); }
    .dot--pending { background: var(--pages-neutral-7, #d1d5db); }
    .dot--error { background: var(--pages-danger-9, #dc2626); }
    .dot--re-validating { background: #9ca3af; animation: pulse 1.2s ease-in-out infinite; }
    .dot--re-checking { background: #f59e0b; animation: pulse 1.2s ease-in-out infinite; }
    .dot--invalidated { background: #dc2626; animation: pulse 0.8s ease-in-out infinite; }
    @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }
    .step-label { color: var(--pages-neutral-12, #374151); }
    .step-label--muted { color: var(--pages-neutral-9, #9ca3af); }
    .content { flex: 1; min-width: 0; }

    .connectivity-check { display: flex; align-items: center; gap: 12px; padding: 16px; border-radius: 8px; }
    .connectivity-icon { font-size: 20px; font-weight: 700; width: 32px; height: 32px; display: flex; align-items: center; justify-content: center; border-radius: 50%; }
    .connectivity--ok { background: var(--pages-success-3, #f0fdf4); color: var(--pages-success-9, #16a34a); }
    .connectivity--error { background: var(--pages-danger-3, #fef2f2); color: var(--pages-danger-9, #dc2626); }
    .connectivity-message { flex: 1; font-size: 14px; }

    .satisfied-summary { padding: 16px; border-radius: 8px; background: var(--pages-success-3, #f0fdf4); }
    .satisfied-summary .summary-label { font-size: 13px; color: var(--pages-neutral-9, #666); margin-bottom: 4px; }
    .satisfied-summary .summary-value { font-size: 16px; font-weight: 500; color: var(--pages-success-9, #16a34a); margin-bottom: 12px; }
    .change-btn {
      padding: 6px 14px; background: none; border: 1px solid var(--pages-neutral-7, #d1d5db);
      border-radius: 6px; font-size: 13px; cursor: pointer; color: var(--pages-neutral-12, #374151); font-family: inherit;
    }
    .change-btn:hover { background: var(--pages-neutral-3, #f3f4f6); }

    .submit-error { padding: 12px 16px; background: var(--pages-danger-3, #fef2f2); color: var(--pages-danger-9, #dc2626); border-radius: 8px; margin-bottom: 12px; font-size: 13px; display: flex; align-items: center; gap: 8px; }
    .submit-error button { background: none; border: 1px solid var(--pages-danger-9, #dc2626); color: var(--pages-danger-9, #dc2626); padding: 4px 10px; border-radius: 4px; font-size: 12px; cursor: pointer; font-family: inherit; }

    .submit-overlay { display: flex; align-items: center; gap: 12px; padding: 20px; justify-content: center; color: var(--pages-neutral-9, #666); font-size: 14px; }
    .spinner { width: 20px; height: 20px; border: 2px solid var(--pages-neutral-5, #e5e7eb); border-top-color: var(--pages-accent-9, #2563eb); border-radius: 50%; animation: spin 0.6s linear infinite; }
    @keyframes spin { to { transform: rotate(360deg); } }

    .step-progress { display: flex; gap: 8px; margin-bottom: 16px; }
    .step-dot { width: 28px; height: 28px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 600; }
    .step-dot--active { background: var(--pages-accent-9, #2563eb); color: #fff; }
    .step-dot--done { background: var(--pages-success-9, #16a34a); color: #fff; }
    .step-dot--pending { background: var(--pages-neutral-3, #f3f4f6); color: var(--pages-neutral-9, #9ca3af); }
  `;

  override willUpdate(changed: PropertyValues): void {
    if (changed.has('graph') && this.graph) {
      this._adjacencyMap = this._buildAdjacencyMap(this.graph.edges);
      if (!this._activeConnectorId || this._activeConnectorId !== this.graph.connectorId) {
        this._activeConnectorId = this.graph.connectorId;
        this._ancestorStack = [];
        this._selectedGoalId = null;
      }
      this._submitting = false;
      this._addingInstance = false;
      this._editingCredentials = false;
    }
    if (changed.has('connectorId') && this.connectorId && changed.get('connectorId') !== undefined) {
      this._activeConnectorId = this.connectorId;
      this._ancestorStack = [];
      this._selectedGoalId = null;
      emitPagesEvent(this, SetupWizardTopics.GRAPH_RELOAD, { connectorId: this.connectorId });
    }
  }

  private _buildAdjacencyMap(edges: SetupEdge[]): Map<string, { to: string; type: string }[]> {
    const map = new Map<string, { to: string; type: string }[]>();
    for (const edge of (edges ?? [])) {
      if (!map.has(edge.from)) map.set(edge.from, []);
      map.get(edge.from)!.push({ to: edge.to, type: edge.type });
    }
    return map;
  }

  private _classifyCascade(changedGoalId: string): { affected: { goalId: string; type: string }[]; cascading: boolean } {
    const affected: { goalId: string; type: string }[] = [];
    let cascading = false;
    const queue = [changedGoalId];
    const visited = new Set<string>();
    while (queue.length > 0) {
      const current = queue.shift()!;
      if (visited.has(current)) continue;
      visited.add(current);
      for (const edge of (this._adjacencyMap.get(current) ?? [])) {
        affected.push({ goalId: edge.to, type: edge.type });
        if (edge.type === 'named' || edge.type === 'capability') cascading = true;
        queue.push(edge.to);
      }
    }
    return { affected, cascading };
  }

  private _applyCascadeDisplay(affected: { goalId: string; type: string }[]) {
    if (!this.graph) return;
    const statusMap: Record<string, string> = { lifecycle: 're-validating', named: 're-checking', capability: 're-checking' };
    const affectedIds = new Map(affected.map(a => [a.goalId, statusMap[a.type] ?? 're-validating']));
    this.graph = {
      ...this.graph,
      goals: this.graph.goals.map(g => affectedIds.has(g.id) ? { ...g, status: affectedIds.get(g.id)! as any } : g),
    };
  }

  private _findNode(connectorId: string): { goals: GoalNode[]; activeGoal: ActiveGoalContent | null; status: string; dependencies: DependencyNode[] } | null {
    if (!this.graph) return null;
    if (connectorId === this.graph.connectorId) return this.graph;
    return this._findInDeps(this.graph.dependencies, connectorId);
  }

  private _findInDeps(deps: DependencyNode[], connectorId: string): DependencyNode | null {
    for (const dep of deps) {
      if (dep.connectorId === connectorId) return dep;
      const found = this._findInDeps(dep.dependencies, connectorId);
      if (found) return found;
    }
    return null;
  }

  private _expandTo(connectorId: string) {
    const idx = this._ancestorStack.findIndex(a => a.connectorId === connectorId);
    if (idx >= 0) {
      this._ancestorStack = this._ancestorStack.slice(0, idx);
      this._activeConnectorId = connectorId;
    }
  }

  private _drillInto(connectorId: string) {
    const current = this._findNode(this._activeConnectorId);
    if (!current) return;
    this._ancestorStack = [...this._ancestorStack, {
      connectorId: this._activeConnectorId,
      status: current.status,
      goals: current.goals,
      dependencies: current.dependencies,
    }];

    if (!this._findNode(connectorId)) {
      emitPagesEvent(this, SetupWizardTopics.CONNECTOR_SELECT, { connectorId });
    }

    this._activeConnectorId = connectorId;
  }

  private _handleCredentialSubmit(e: CustomEvent) {
    const { values } = e.detail;
    this._submitError = '';
    const goalId = this.graph?.activeGoal?.id;
    if (goalId && this._adjacencyMap.size > 0) {
      const { affected } = this._classifyCascade(goalId);
      if (affected.length > 0) this._applyCascadeDisplay(affected);
    }
    this._submitting = true;
    emitPagesEvent(this, SetupWizardTopics.CREDENTIAL_SUBMIT, {
      connectorId: this._activeConnectorId,
      rootConnectorId: this.connectorId,
      values,
    });
  }

  private _handleManualSubmit(e: CustomEvent) {
    const { goalName, value } = e.detail;
    this._submitError = '';
    this._submitting = true;
    emitPagesEvent(this, SetupWizardTopics.MANUAL_SUBMIT, {
      connectorId: this._activeConnectorId,
      rootConnectorId: this.connectorId,
      goalName,
      value,
    });
  }

  private _handleProviderReadyEvent(e: CustomEvent) {
    const { goalName, connectorId } = e.detail;
    this._submitError = '';
    this._submitting = true;
    emitPagesEvent(this, SetupWizardTopics.PROVIDER_READY, {
      connectorId: this._activeConnectorId,
      rootConnectorId: this.connectorId,
      goalName,
      providerId: connectorId,
    });
  }

  private _handleCandidateSelect(e: CustomEvent) {
    const { connectorId } = e.detail;
    this._drillInto(connectorId);
  }

  private _handleInstanceRemove(e: CustomEvent) {
    const { instanceName } = e.detail;
    this._submitting = true;
    emitPagesEvent(this, SetupWizardTopics.INSTANCE_REMOVE, {
      connectorId: this._activeConnectorId,
      rootConnectorId: this.connectorId,
      instanceName,
    });
  }

  private _handleInstanceAdd() {
    this._addingInstance = true;
    this._selectedGoalId = null;
  }

  private _statusSummary(status: string): string {
    switch (status) {
      case 'READY': return 'configured';
      case 'SETUP_REQUIRED': return 'needs setup';
      case 'ERROR': return 'error';
      default: return status;
    }
  }

  private _renderCollapsedRow(entry: AncestorEntry) {
    return html`
      <div class="collapsed-row" @click=${() => this._expandTo(entry.connectorId)}>
        <span class="collapse-icon">▸</span>
        <span class="connector-name">${entry.connectorId}</span>
        <span class="connector-summary">— ${this._statusSummary(entry.status)}</span>
        <span class="dep-badges">
          ${entry.dependencies.map(d => html`
            <span class="dep-badge ${d.status === 'READY' ? 'dep-badge--ready' : 'dep-badge--setup'}">${d.connectorId}</span>
          `)}
        </span>
      </div>
    `;
  }

  private _handleGoalClick(goalId: string) {
    this._selectedGoalId = goalId;
    this._submitError = '';
  }

  private _renderGoalSidebar(goals: GoalNode[]) {
    const clickable = (g: GoalNode) => g.status === 'satisfied' || g.status === 'active';
    const selectedId = this._selectedGoalId;
    return html`
      <nav class="sidebar" aria-label="Goal steps">
        ${goals.map(g => html`
          <div class="sidebar-step ${clickable(g) ? 'sidebar-step--clickable' : ''} ${selectedId === g.id ? 'sidebar-step--selected' : ''}"
               @click=${clickable(g) ? () => this._handleGoalClick(g.id) : nothing}>
            <span class="dot dot--${g.status}"></span>
            <span class="step-label ${g.status === 'pending' || g.status === 'blocked' ? 'step-label--muted' : ''}">${g.label}</span>
          </div>
        `)}
      </nav>
    `;
  }

  private _requestReload() {
    emitPagesEvent(this, SetupWizardTopics.GRAPH_RELOAD, { connectorId: this.connectorId });
  }

  private _renderActiveContent(activeGoal: ActiveGoalContent | null) {
    if (!activeGoal) return html`<setup-status type="ready" message="All goals satisfied"></setup-status>`;

    switch (activeGoal.type) {
      case 'credentials':
        return html`<setup-credential-form
          .fields=${activeGoal.fields ?? []}
          @credential-submit=${this._handleCredentialSubmit}
        ></setup-credential-form>`;
      case 'capability':
        if (activeGoal.candidates && activeGoal.candidates.length > 0) {
          return html`<setup-candidate-list
            .candidates=${activeGoal.candidates}
            @candidate-select=${this._handleCandidateSelect}
            @manual-submit=${this._handleManualSubmit}
            @provider-ready=${this._handleProviderReadyEvent}
          ></setup-candidate-list>`;
        }
        return html`<div>Waiting for a provider to be configured...</div>`;
      case 'connectivity': {
        const conn = activeGoal.connectivity;
        if (!conn) return nothing;
        const isOk = conn.status === 'connected';
        return html`
          <div class="connectivity-check">
            <div class="connectivity-icon ${isOk ? 'connectivity--ok' : 'connectivity--error'}">${isOk ? '✓' : '✗'}</div>
            <div class="connectivity-message">${conn.message}</div>
            ${conn.retryable ? html`<button class="change-btn" @click=${() => this._requestReload()}>Retry</button>` : ''}
          </div>
        `;
      }
      case 'setup': {
        const steps = activeGoal.steps ?? [];
        const currentStep = steps.find(s => s.status === 'current' || s.status === 'active') ?? steps[0] ?? null;
        if (!currentStep) {
          return html`<setup-status type="setup" message="Run the setup playbook to complete configuration"></setup-status>`;
        }
        return html`
          <div class="step-progress">
            ${steps.map((s, i) => html`
              <span class="step-dot ${s.status === 'active' || s.status === 'current' ? 'step-dot--active' : s.status === 'completed' ? 'step-dot--done' : 'step-dot--pending'}"
                    title=${s.label}>${i + 1}</span>
            `)}
          </div>
          <setup-step-renderer .step=${currentStep}
            @step-complete=${(e: CustomEvent) => emitPagesEvent(this, SetupWizardTopics.STEP_COMPLETE, { ...e.detail, connectorId: this._activeConnectorId })}
            @step-retry=${() => emitPagesEvent(this, SetupWizardTopics.STEP_RETRY, { connectorId: this._activeConnectorId })}></setup-step-renderer>
        `;
      }
      case 'ready': {
        const instances = this.graph?.variables?.instances;
        const nameFieldLabel = this.graph?.variables?.nameFieldLabel as string | undefined;
        if (instances && instances.length > 0) {
          return html`
            <setup-status type="ready" message="Connector is ready"></setup-status>
            <div style="margin-top:16px">
              <pages-setup-instance-list
                .instances=${instances}
                .nameFieldLabel=${nameFieldLabel ?? 'Instance'}
                @instance-remove=${this._handleInstanceRemove}
                @instance-add=${this._handleInstanceAdd}
              ></pages-setup-instance-list>
            </div>
          `;
        }
        return html`<setup-status type="ready" message="Connector is ready"></setup-status>`;
      }
      default:
        return nothing;
    }
  }

  private _renderEditCredentialsForm() {
    const fields = (this.graph?.variables?.editableFields ?? []) as FormField[];
    return html`
      <div>
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px">
          <span style="font-size:14px;font-weight:600">Edit credentials</span>
          <button class="change-btn" @click=${() => { this._editingCredentials = false; }}>Cancel</button>
        </div>
        <setup-credential-form
          .fields=${fields}
          @credential-submit=${this._handleCredentialSubmit}
        ></setup-credential-form>
      </div>
    `;
  }

  private _renderAddInstanceForm() {
    const fields = this.graph?.variables?.addInstanceFields ?? [];
    const label = this.graph?.variables?.nameFieldLabel ?? 'Instance';
    return html`
      <div>
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px">
          <span style="font-size:14px;font-weight:600">Add ${label}</span>
          <button class="change-btn" @click=${() => { this._addingInstance = false; }}>Cancel</button>
        </div>
        <setup-credential-form
          .fields=${fields}
          @credential-submit=${this._handleCredentialSubmit}
        ></setup-credential-form>
      </div>
    `;
  }

  private _renderSatisfiedSummary(goal: GoalNode) {
    const instances = this.graph?.variables?.instances;
    const nameFieldLabel = this.graph?.variables?.nameFieldLabel as string | undefined;
    const isCredGoal = goal.id.startsWith('credentials:');

    if (isCredGoal && instances && instances.length > 0) {
      return html`
        <pages-setup-instance-list
          .instances=${instances}
          .nameFieldLabel=${nameFieldLabel ?? 'Instance'}
          @instance-remove=${this._handleInstanceRemove}
          @instance-add=${this._handleInstanceAdd}
        ></pages-setup-instance-list>
      `;
    }

    return html`
      <div class="satisfied-summary">
        <div class="summary-label">${goal.label}</div>
        <div class="summary-value">✓ ${goal.description || 'Configured'}</div>
        <button class="change-btn" @click=${() => this._handleChangeGoal(goal.id)}>Edit</button>
      </div>
    `;
  }

  private _handleChangeGoal(goalId: string) {
    const active = this._findNode(this._activeConnectorId);
    if (!active) return;
    const goal = active.goals.find(g => g.id === goalId);
    if (!goal) return;

    if (goalId.startsWith('credentials:')) {
      this._editingCredentials = true;
      this._selectedGoalId = null;
      return;
    }

    const { affected } = this._classifyCascade(goalId);
    if (affected.length > 0) this._applyCascadeDisplay(affected);

    if (goalId.startsWith('capability:')) {
      const editableFields = (this.graph?.variables?.editableFields ?? []) as FormField[];
      const viaField = editableFields.find(f => f.source?.startsWith('via:'));
      const fieldName = viaField?.name ?? goalId.substring('capability:'.length);
      emitPagesEvent(this, SetupWizardTopics.CREDENTIAL_DELETE, {
        connectorId: this._activeConnectorId,
        rootConnectorId: this.connectorId,
        field: fieldName,
      });
    }
    this._selectedGoalId = null;
  }

  private _buildContentForGoal(goalId: string, node: { goals: GoalNode[]; activeGoal: ActiveGoalContent | null }): ActiveGoalContent | null {
    const goal = node.goals.find(g => g.id === goalId);
    if (!goal) return null;
    if (goalId === node.activeGoal?.id) return node.activeGoal;
    return null;
  }

  override render() {
    if (this.loading) return html`<div class="loading">Loading setup status...</div>`;
    if (this.error) return html`<div class="error">${this.error}</div>`;
    if (!this.graph) return nothing;

    let active = this._findNode(this._activeConnectorId);
    if (!active && this._activeConnectorId !== this.graph.connectorId) {
      this._activeConnectorId = this.graph.connectorId;
      this._ancestorStack = [];
      active = this._findNode(this._activeConnectorId);
    }
    if (!active) {
      this._requestReload();
      return html`<div class="loading">Loading setup status...</div>`;
    }

    const isOverride = !!(this._selectedGoalId && this._selectedGoalId !== active.activeGoal?.id);
    const displayGoal = isOverride ? this._buildContentForGoal(this._selectedGoalId!, active) : active.activeGoal;
    const selectedGoalNode = isOverride && !displayGoal ? active.goals.find(g => g.id === this._selectedGoalId) : null;

    return html`
      ${this._ancestorStack.map(a => this._renderCollapsedRow(a))}
      <div class="active-panel">
        <div class="active-header">${this._activeConnectorId}</div>
        ${this._submitError ? html`
          <div class="submit-error">
            <span>${this._submitError}</span>
            <button @click=${() => { this._submitError = ''; }}>Dismiss</button>
          </div>
        ` : nothing}
        <div class="goal-sidebar">
          ${this._renderGoalSidebar(active.goals)}
          <div class="content">
            ${this._submitting
                ? html`<div class="submit-overlay"><div class="spinner"></div> Saving...</div>`
                : this._editingCredentials
                    ? this._renderEditCredentialsForm()
                    : this._addingInstance
                        ? this._renderAddInstanceForm()
                        : selectedGoalNode
                            ? this._renderSatisfiedSummary(selectedGoalNode)
                            : this._renderActiveContent(displayGoal)}
          </div>
        </div>
      </div>
    `;
  }
}
