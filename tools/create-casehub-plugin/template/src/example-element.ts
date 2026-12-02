import { LitElement, html, css } from "lit";
import { property, state } from "lit/decorators.js";
import type { ConfigurablePanel, DataReceiver } from "@casehubio/pages-component/hosting";
import type { TypedDataSet } from "@casehubio/pages-data";

export class ExampleElement extends LitElement
  implements ConfigurablePanel, DataReceiver {

  static styles = css`
    :host { display: block; padding: 16px; font-family: system-ui; }
    .title { font-size: 1.2em; font-weight: 600; margin-bottom: 8px; }
    .data { font-size: 0.9em; color: var(--pages-neutral-9, #333); }
    .loading { opacity: 0.5; }
    .error { color: var(--pages-danger-9, #e53935); }
  `;

  @state() private _props?: Record<string, unknown>;

  private _loading = false;
  private _dataSet: TypedDataSet | undefined;
  private _error = "";

  @property({ attribute: false })
  get loading(): boolean { return this._loading; }
  set loading(v: boolean) {
    this._loading = v;
    if (v) this._error = "";
    this.requestUpdate();
  }

  @property({ attribute: false })
  get dataSet(): TypedDataSet | undefined { return this._dataSet; }
  set dataSet(v: TypedDataSet | undefined) {
    this._dataSet = v;
    if (v !== undefined) { this._loading = false; this._error = ""; }
    this.requestUpdate();
  }

  @property({ attribute: false })
  get error(): string { return this._error; }
  set error(v: string) {
    this._error = v;
    if (v) { this._dataSet = undefined; this._loading = false; }
    this.requestUpdate();
  }

  configure(props: Record<string, unknown>): void {
    this._props = props;
    this.requestUpdate();
  }

  render() {
    if (this._error) return html`<div class="error">Error: ${this._error}</div>`;
    if (this._loading || !this._dataSet) return html`<div class="loading">Loading…</div>`;

    const title = this._props?.["title"] ?? "Example Plugin";
    const rowCount = this._dataSet.rows?.length ?? 0;

    return html`
      <div class="title">${title}</div>
      <div class="data">${rowCount} rows loaded</div>
    `;
  }
}
