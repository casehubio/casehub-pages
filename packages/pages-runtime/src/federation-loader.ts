import { init, loadRemote } from "./vendor/module-federation-runtime.js";
import { registerPanel } from "@casehubio/pages-component/hosting";
import type { FederatedPlugin } from "@casehubio/pages-schema";

export interface PluginLoadResult {
  readonly id: string;
  readonly tier: 2 | 3;
  readonly status: "loaded" | "fallback" | "failed";
  readonly error?: unknown;
}

interface PluginRegistrationModule {
  register(): void;
}

export interface FederationLoadOptions {
  timeoutMs?: number;
  allowedOrigins?: string[] | undefined;
}

const DEFAULT_TIMEOUT_MS = 10_000;
let initialized = false;

export function initFederationRuntime(): void {
  if (initialized) return;
  init({ name: "casehub-host", remotes: [] });
  initialized = true;
}

export function resetFederationState(): void {
  initialized = false;
}

export async function loadFederatedPlugins(
  plugins: FederatedPlugin[],
  options?: FederationLoadOptions,
): Promise<PluginLoadResult[]> {
  if (plugins.length === 0) return [];
  initFederationRuntime();
  const timeoutMs = options?.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  const allowedOrigins = options?.allowedOrigins;
  return Promise.all(plugins.map(p => loadSinglePlugin(p, timeoutMs, allowedOrigins)));
}

async function loadSinglePlugin(
  manifest: FederatedPlugin,
  timeoutMs: number,
  allowedOrigins?: string[],
): Promise<PluginLoadResult> {
  if (allowedOrigins) {
    const pluginOrigin = new URL(manifest.url).origin;
    if (!allowedOrigins.includes(pluginOrigin)) {
      const error = new Error(`Plugin ${manifest.id}: origin ${pluginOrigin} not in allowlist`);
      registerErrorElement(manifest.id, error);
      return { id: manifest.id, tier: 2, status: "failed", error };
    }
  }
  try {
    const module = await withTimeout(
      loadRemote<PluginRegistrationModule>(
        `${manifest.id}/${manifest.module}`,
        { remoteInfo: { name: manifest.id, entry: manifest.url } } as never,
      ),
      timeoutMs,
    );
    if (!module?.register) {
      throw new Error(`Plugin ${manifest.id} does not export register()`);
    }
    module.register();
    return { id: manifest.id, tier: 2, status: "loaded" };
  } catch (error) {
    if (manifest.iframe) {
      registerIframeFallback(manifest.id, manifest.iframe);
      return { id: manifest.id, tier: 3, status: "fallback", error };
    }
    registerErrorElement(manifest.id, error);
    return { id: manifest.id, tier: 2, status: "failed", error };
  }
}

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  let timer: ReturnType<typeof setTimeout>;
  const timeoutPromise = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error(`Timeout after ${ms}ms`)), ms);
  });
  return Promise.race([
    promise.finally(() => clearTimeout(timer)),
    timeoutPromise,
  ]).catch((err) => {
    promise.catch(() => {});
    throw err;
  });
}

export function registerIframeFallback(id: string, iframeUrl: string): void {
  const tagName = `pages-plugin-${id}-fallback`;
  if (typeof customElements !== "undefined" && !customElements.get(tagName)) {
    customElements.define(tagName, createFallbackElementClass(iframeUrl));
  }
  registerPanel(id, tagName);
}

function registerErrorElement(id: string, error: unknown): void {
  const tagName = `pages-plugin-${id}-error`;
  if (typeof customElements !== "undefined" && !customElements.get(tagName)) {
    customElements.define(tagName, createErrorElementClass(id, error));
  }
  registerPanel(id, tagName);
}

function createFallbackElementClass(iframeUrl: string) {
  const iframeOrigin = new URL(iframeUrl).origin;
  return class extends HTMLElement {
    private _iframe: HTMLIFrameElement | undefined;

    connectedCallback(): void {
      const shadow = this.attachShadow({ mode: "open" });
      this._iframe = document.createElement("iframe");
      this._iframe.src = iframeUrl;
      this._iframe.style.width = "100%";
      this._iframe.style.height = "100%";
      this._iframe.style.border = "none";
      shadow.appendChild(this._iframe);
    }

    configure(props: Record<string, unknown>): void {
      this._iframe?.contentWindow?.postMessage(
        { type: "INIT", properties: props },
        iframeOrigin,
      );
    }

    set dataSet(ds: unknown) {
      this._iframe?.contentWindow?.postMessage(
        { type: "DATASET", properties: { dataSet: ds } },
        iframeOrigin,
      );
    }

    set loading(_v: boolean) { /* no-op for iframe fallback */ }
    get loading(): boolean { return false; }
    set error(_v: string) { /* no-op for iframe fallback */ }
    get error(): string { return ""; }
  };
}

function createErrorElementClass(pluginId: string, loadError: unknown) {
  return class extends HTMLElement {
    connectedCallback(): void {
      const shadow = this.attachShadow({ mode: "open" });
      const wrapper = document.createElement("div");
      wrapper.style.cssText = "padding:16px;border:1px solid var(--pages-danger-6,#e53935);border-radius:8px;background:var(--pages-danger-1,#fef2f2);color:var(--pages-danger-9,#b71c1c);";
      const title = document.createElement("strong");
      title.textContent = `⚠ Plugin "${pluginId}" failed to load`;
      const detail = document.createElement("p");
      detail.style.cssText = "margin:8px 0 0;font-size:0.85em;opacity:0.8;";
      detail.textContent = loadError instanceof Error ? loadError.message : String(loadError);
      wrapper.appendChild(title);
      wrapper.appendChild(detail);
      shadow.appendChild(wrapper);
    }

    configure(_props: Record<string, unknown>): void { /* no-op */ }
    set dataSet(_ds: unknown) { /* no-op */ }
    set loading(_v: boolean) { /* no-op */ }
    get loading(): boolean { return false; }
    set error(_v: string) { /* no-op */ }
    get error(): string { return ""; }
  };
}
