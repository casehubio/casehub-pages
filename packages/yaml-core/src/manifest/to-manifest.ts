import type { Definition, Parameter } from '../step/types.js';
import type { PluginManifest } from './schema.js';
import type { ParameterType } from '../types.js';

const PARAM_TYPE_MAP: Record<ParameterType, string> = {
  STRING: 'string',
  INTEGER: 'integer',
  NUMBER: 'number',
  BOOLEAN: 'boolean',
  ARRAY: 'array',
  OBJECT: 'object',
  EXPRESSION: 'string',
};

export function parametersToSchema(
  params: Record<string, Parameter> | null | undefined,
): Record<string, unknown> | null {
  if (!params || Object.keys(params).length === 0) return null;
  const properties: Record<string, unknown> = {};
  for (const [name, p] of Object.entries(params)) {
    properties[name] = {
      type: PARAM_TYPE_MAP[p.type],
      ...(p.description ? { description: p.description } : {}),
    };
  }
  return { type: 'object', properties };
}

export function toManifest(def: Definition): PluginManifest {
  const tags: string[] = [];
  if (def.capability) tags.push(`capability:${def.capability}`);
  if (def.domain) tags.push(`domain:${def.domain}`);

  return {
    identity: {
      name: def.name,
      version: '0',
      coordinates: null,
    },
    capabilities: {
      provides: [{ namespace: 'step.primitive', name: def.name, constraint: null }],
      requires: [],
    },
    discoverability: {
      description: def.description ?? null,
      intentPatterns: [],
      tags,
      inputSchema: parametersToSchema(def.inputs),
      outputSchema: parametersToSchema(def.outputs),
    },
    content: {
      mode: 'REFERENCED',
      format: 'java-plugin',
      location: null,
    },
    lifecycle: {
      status: 'ACTIVE',
      supersededBy: null,
    },
  };
}
