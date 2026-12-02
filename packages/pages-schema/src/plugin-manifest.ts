import { z } from "zod";

export const federatedPluginSchema = z.object({
  id: z.string(),
  url: z.string().url(),
  module: z.string().startsWith("./"),
  iframe: z.string().url().optional(),
});

export const iframeOnlyPluginSchema = z.object({
  id: z.string(),
  iframe: z.string().url(),
});

export const pluginEntrySchema = z.union([
  federatedPluginSchema,
  iframeOnlyPluginSchema,
]);

export const pluginsSchema = z.array(pluginEntrySchema).default([]);

export type FederatedPlugin = z.infer<typeof federatedPluginSchema>;
export type IframeOnlyPlugin = z.infer<typeof iframeOnlyPluginSchema>;
export type PluginEntry = z.infer<typeof pluginEntrySchema>;
