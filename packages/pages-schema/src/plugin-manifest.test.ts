import { describe, it, expect } from "vitest";
import { pluginsSchema, pluginEntrySchema } from "./plugin-manifest.js";

describe("plugin-manifest", () => {
  describe("federated plugin", () => {
    it("parses valid federation-only entry", () => {
      const result = pluginEntrySchema.parse({
        id: "gantt-chart",
        url: "https://cdn.example.com/gantt/remoteEntry.js",
        module: "./register",
      });
      expect(result).toEqual({
        id: "gantt-chart",
        url: "https://cdn.example.com/gantt/remoteEntry.js",
        module: "./register",
      });
    });

    it("parses dual-tier entry with iframe fallback", () => {
      const result = pluginEntrySchema.parse({
        id: "heatmap",
        url: "https://plugins.casehub.io/heatmap/remoteEntry.js",
        module: "./register",
        iframe: "https://plugins.casehub.io/heatmap/iframe/",
      });
      expect(result.id).toBe("heatmap");
      expect(result).toHaveProperty("iframe");
    });

    it("rejects module not starting with ./", () => {
      expect(() =>
        pluginEntrySchema.parse({
          id: "bad",
          url: "https://cdn.example.com/remoteEntry.js",
          module: "register",
        })
      ).toThrow();
    });

    it("rejects invalid url", () => {
      expect(() =>
        pluginEntrySchema.parse({
          id: "bad",
          url: "not-a-url",
          module: "./register",
        })
      ).toThrow();
    });
  });

  describe("iframe-only plugin", () => {
    it("parses valid iframe-only entry", () => {
      const result = pluginEntrySchema.parse({
        id: "legacy",
        iframe: "https://legacy.example.com/widget/",
      });
      expect(result).toEqual({
        id: "legacy",
        iframe: "https://legacy.example.com/widget/",
      });
    });

    it("rejects entry with no url and no iframe", () => {
      expect(() =>
        pluginEntrySchema.parse({ id: "empty" })
      ).toThrow();
    });
  });

  describe("pluginsSchema array", () => {
    it("defaults to empty array", () => {
      expect(pluginsSchema.parse(undefined)).toEqual([]);
    });

    it("parses mixed array", () => {
      const result = pluginsSchema.parse([
        { id: "fed", url: "https://a.com/rE.js", module: "./register" },
        { id: "ifr", iframe: "https://b.com/" },
      ]);
      expect(result).toHaveLength(2);
    });
  });
});
