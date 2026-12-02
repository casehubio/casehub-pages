import { describe, it, expect } from "vitest";
import { extractPlugins } from "./extract-plugins.js";

describe("extractPlugins", () => {
  it("extracts federated plugins from raw YAML", () => {
    const raw: Record<string, unknown> = {
      plugins: [
        { id: "gantt", url: "https://cdn.example.com/rE.js", module: "./register" },
      ],
      pages: [{ components: [] }],
    };
    const plugins = extractPlugins(raw);
    expect(plugins).toHaveLength(1);
    expect(plugins[0]!.id).toBe("gantt");
  });

  it("removes plugins key from raw YAML", () => {
    const raw: Record<string, unknown> = {
      plugins: [
        { id: "gantt", url: "https://cdn.example.com/rE.js", module: "./register" },
      ],
      pages: [],
    };
    extractPlugins(raw);
    expect(raw).not.toHaveProperty("plugins");
  });

  it("returns empty array when no plugins key", () => {
    const raw: Record<string, unknown> = { pages: [] };
    expect(extractPlugins(raw)).toEqual([]);
  });

  it("filters out iframe-only entries — returns only federated", () => {
    const raw: Record<string, unknown> = {
      plugins: [
        { id: "fed", url: "https://a.com/rE.js", module: "./register" },
        { id: "ifr", iframe: "https://b.com/" },
      ],
    };
    const plugins = extractPlugins(raw);
    expect(plugins).toHaveLength(1);
    expect(plugins[0]!.id).toBe("fed");
  });

  it("includes dual-tier entries (federation + iframe fallback)", () => {
    const raw: Record<string, unknown> = {
      plugins: [
        {
          id: "dual",
          url: "https://a.com/rE.js",
          module: "./register",
          iframe: "https://a.com/iframe/",
        },
      ],
    };
    const plugins = extractPlugins(raw);
    expect(plugins).toHaveLength(1);
    expect(plugins[0]!.iframe).toBe("https://a.com/iframe/");
  });
});
