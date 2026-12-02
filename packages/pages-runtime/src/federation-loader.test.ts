import { describe, it, expect, vi, beforeEach } from "vitest";

vi.mock("@module-federation/enhanced/runtime", () => ({
  init: vi.fn(),
  loadRemote: vi.fn(),
}));

import { init, loadRemote } from "@module-federation/enhanced/runtime";
import { loadFederatedPlugins, resetFederationState } from "./federation-loader.js";
import { clearPanelRegistry, lookupPanel } from "@casehubio/pages-component/hosting";
import type { FederatedPlugin } from "@casehubio/pages-schema";

const mockInit = vi.mocked(init);
const mockLoadRemote = vi.mocked(loadRemote);

describe("federation-loader", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    clearPanelRegistry();
    resetFederationState();
  });

  it("returns empty array for no plugins", async () => {
    const results = await loadFederatedPlugins([]);
    expect(results).toEqual([]);
    expect(mockInit).not.toHaveBeenCalled();
  });

  it("loads a plugin and calls register()", async () => {
    const registerFn = vi.fn();
    mockLoadRemote.mockResolvedValue({ register: registerFn });

    const plugin: FederatedPlugin = {
      id: "test-plugin",
      url: "https://cdn.example.com/remoteEntry.js",
      module: "./register",
    };

    const results = await loadFederatedPlugins([plugin]);

    expect(mockInit).toHaveBeenCalledOnce();
    expect(mockLoadRemote).toHaveBeenCalledWith(
      "test-plugin/./register",
      expect.objectContaining({
        remoteInfo: { name: "test-plugin", entry: "https://cdn.example.com/remoteEntry.js" },
      })
    );
    expect(registerFn).toHaveBeenCalledOnce();
    expect(results).toEqual([
      { id: "test-plugin", tier: 2, status: "loaded" },
    ]);
  });

  it("fails when register() is missing", async () => {
    mockLoadRemote.mockResolvedValue({});

    const plugin: FederatedPlugin = {
      id: "bad-plugin",
      url: "https://cdn.example.com/remoteEntry.js",
      module: "./register",
    };

    const results = await loadFederatedPlugins([plugin]);

    expect(results[0]!.status).toBe("failed");
    expect(results[0]!.error).toBeDefined();
  });

  it("times out and returns failed status", async () => {
    mockLoadRemote.mockImplementation(
      () => new Promise(() => {})
    );

    const plugin: FederatedPlugin = {
      id: "slow-plugin",
      url: "https://cdn.example.com/remoteEntry.js",
      module: "./register",
    };

    const results = await loadFederatedPlugins([plugin], { timeoutMs: 50 });

    expect(results[0]!.status).toBe("failed");
    expect(results[0]!.error).toBeDefined();
  });

  it("falls back to iframe when federation fails and iframe is declared", async () => {
    mockLoadRemote.mockRejectedValue(new Error("network error"));

    const plugin: FederatedPlugin = {
      id: "fallback-plugin",
      url: "https://cdn.example.com/remoteEntry.js",
      module: "./register",
      iframe: "https://cdn.example.com/iframe/",
    };

    const results = await loadFederatedPlugins([plugin]);

    expect(results[0]!.status).toBe("fallback");
    expect(results[0]!.tier).toBe(3);
    expect(lookupPanel("fallback-plugin")).toBeDefined();
  });

  it("loads multiple plugins in parallel", async () => {
    const reg1 = vi.fn();
    const reg2 = vi.fn();
    mockLoadRemote
      .mockResolvedValueOnce({ register: reg1 })
      .mockResolvedValueOnce({ register: reg2 });

    const plugins: FederatedPlugin[] = [
      { id: "p1", url: "https://a.com/rE.js", module: "./register" },
      { id: "p2", url: "https://b.com/rE.js", module: "./register" },
    ];

    const results = await loadFederatedPlugins(plugins);

    expect(reg1).toHaveBeenCalledOnce();
    expect(reg2).toHaveBeenCalledOnce();
    expect(results).toHaveLength(2);
    expect(results.every(r => r.status === "loaded")).toBe(true);
  });

  it("calls init() only once across multiple loadFederatedPlugins calls", async () => {
    mockLoadRemote.mockResolvedValue({ register: vi.fn() });

    await loadFederatedPlugins([
      { id: "p1", url: "https://a.com/rE.js", module: "./register" },
    ]);
    await loadFederatedPlugins([
      { id: "p2", url: "https://b.com/rE.js", module: "./register" },
    ]);

    expect(mockInit).toHaveBeenCalledOnce();
  });

  it("rejects plugins from non-allowlisted origins", async () => {
    const plugin: FederatedPlugin = {
      id: "blocked",
      url: "https://evil.example.com/remoteEntry.js",
      module: "./register",
    };

    const results = await loadFederatedPlugins([plugin], {
      allowedOrigins: ["https://trusted.example.com"],
    });

    expect(results[0]!.status).toBe("failed");
    expect(mockLoadRemote).not.toHaveBeenCalled();
  });

  it("allows plugins from allowlisted origins", async () => {
    mockLoadRemote.mockResolvedValue({ register: vi.fn() });

    const plugin: FederatedPlugin = {
      id: "allowed",
      url: "https://trusted.example.com/remoteEntry.js",
      module: "./register",
    };

    const results = await loadFederatedPlugins([plugin], {
      allowedOrigins: ["https://trusted.example.com"],
    });

    expect(results[0]!.status).toBe("loaded");
  });

  it("registers error element when federation fails without fallback", async () => {
    mockLoadRemote.mockRejectedValue(new Error("network error"));

    const plugin: FederatedPlugin = {
      id: "no-fallback",
      url: "https://cdn.example.com/remoteEntry.js",
      module: "./register",
    };

    const results = await loadFederatedPlugins([plugin]);

    expect(results[0]!.status).toBe("failed");
    expect(lookupPanel("no-fallback")).toBeDefined();
  });
});
