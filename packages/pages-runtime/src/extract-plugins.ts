import { pluginsSchema, type FederatedPlugin, type IframeOnlyPlugin, type PluginEntry } from "@casehubio/pages-schema";

export interface ExtractedPlugins {
  readonly federated: FederatedPlugin[];
  readonly iframeOnly: IframeOnlyPlugin[];
}

export function extractPlugins(rawYaml: Record<string, unknown>): ExtractedPlugins {
  const rawPlugins = rawYaml["plugins"];
  delete rawYaml["plugins"];
  if (!rawPlugins) return { federated: [], iframeOnly: [] };

  const parsed = pluginsSchema.parse(rawPlugins);
  const federated: FederatedPlugin[] = [];
  const iframeOnly: IframeOnlyPlugin[] = [];
  for (const entry of parsed) {
    if ("url" in entry && "module" in entry) {
      federated.push(entry as FederatedPlugin);
    } else {
      iframeOnly.push(entry as IframeOnlyPlugin);
    }
  }
  return { federated, iframeOnly };
}
