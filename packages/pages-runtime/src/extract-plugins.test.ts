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
    const { federated } = extractPlugins(raw);
    expect(federated).toHaveLength(1);
    expect(federated[0]!.id).toBe("gantt");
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

  it("returns empty arrays when no plugins key", () => {
    const raw: Record<string, unknown> = { pages: [] };
    const result = extractPlugins(raw);
    expect(result.federated).toEqual([]);
    expect(result.iframeOnly).toEqual([]);
  });

  it("separates federated and iframe-only entries", () => {
    const raw: Record<string, unknown> = {
      plugins: [
        { id: "fed", url: "https://a.com/rE.js", module: "./register" },
        { id: "ifr", iframe: "https://b.com/" },
      ],
    };
    const { federated, iframeOnly } = extractPlugins(raw);
    expect(federated).toHaveLength(1);
    expect(federated[0]!.id).toBe("fed");
    expect(iframeOnly).toHaveLength(1);
    expect(iframeOnly[0]!.id).toBe("ifr");
  });

  it("includes dual-tier entries in federated", () => {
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
    const { federated, iframeOnly } = extractPlugins(raw);
    expect(federated).toHaveLength(1);
    expect(federated[0]!.iframe).toBe("https://a.com/iframe/");
    expect(iframeOnly).toHaveLength(0);
  });
});
