import { pluginsSchema, type FederatedPlugin } from "@casehubio/pages-schema";

export function extractPlugins(rawYaml: Record<string, unknown>): FederatedPlugin[] {
  const rawPlugins = rawYaml["plugins"];
  delete rawYaml["plugins"];
  if (!rawPlugins) return [];

  const parsed = pluginsSchema.parse(rawPlugins);
  return parsed.filter(
    (entry): entry is FederatedPlugin => "url" in entry && "module" in entry,
  );
}
