import { describe, it, expect } from 'vitest';
import { createCatalogListHandler } from './catalog-list-handler.js';
import type { Catalog, CatalogEntry, Action } from '@casehubio/yaml-core/step';
import { stepSuccess } from '@casehubio/yaml-core/step';

function mockCatalog(entries: Record<string, CatalogEntry>): Catalog {
  return {
    resolve: (name) => entries[name],
    availableActions: () => new Set(Object.keys(entries)),
  };
}

function entry(name: string, portability = 'ts' as string): CatalogEntry {
  const action: Action = { execute: async () => stepSuccess({}) };
  return {
    qualifiedName: name,
    definition: {
      name,
      description: `desc-${name}`,
      inputs: { x: { type: 'STRING', required: true } },
      outputs: {},
      portability: portability as 'ts',
    },
    action,
  };
}

describe('createCatalogListHandler', () => {
  it('list returns all actions as summaries', () => {
    const handler = createCatalogListHandler(mockCatalog({ a: entry('a'), b: entry('b', 'universal') }));
    const summaries = handler.list();
    expect(summaries).toHaveLength(2);
    expect(summaries.find(s => s.name === 'a')!.portability).toBe('ts');
    expect(summaries.find(s => s.name === 'b')!.portability).toBe('universal');
  });

  it('list includes input/output counts', () => {
    const handler = createCatalogListHandler(mockCatalog({ a: entry('a') }));
    const summaries = handler.list();
    expect(summaries[0]!.inputCount).toBe(1);
    expect(summaries[0]!.outputCount).toBe(0);
  });

  it('detail returns full info for known action', () => {
    const handler = createCatalogListHandler(mockCatalog({ a: entry('a') }));
    const detail = handler.detail('a');
    expect(detail).not.toBeNull();
    expect(detail!.name).toBe('a');
    expect(detail!.inputs['x']!.type).toBe('STRING');
    expect(detail!.inputs['x']!.required).toBe(true);
  });

  it('detail returns null for unknown action', () => {
    const handler = createCatalogListHandler(mockCatalog({}));
    expect(handler.detail('nope')).toBeNull();
  });

  it('detail includes portability', () => {
    const handler = createCatalogListHandler(mockCatalog({ a: entry('a', 'universal') }));
    const detail = handler.detail('a');
    expect(detail!.portability).toBe('universal');
  });

  it('list includes manifest constructed from definition', () => {
    const handler = createCatalogListHandler(mockCatalog({ a: entry('a') }));
    const summaries = handler.list();
    expect(summaries[0]!.manifest).toBeDefined();
    expect(summaries[0]!.manifest.identity.name).toBe('a');
    expect(summaries[0]!.manifest.capabilities.provides[0]!.namespace).toBe('step.primitive');
  });

  it('detail includes manifest constructed from definition', () => {
    const handler = createCatalogListHandler(mockCatalog({ a: entry('a') }));
    const detail = handler.detail('a');
    expect(detail!.manifest).toBeDefined();
    expect(detail!.manifest.identity.name).toBe('a');
  });

  it('list uses entry manifest when present', () => {
    const e = entry('a');
    e.manifest = {
      identity: { name: 'a', version: '1.0', coordinates: null },
      capabilities: { provides: [{ namespace: 'step.primitive', name: 'a', constraint: null }], requires: [] },
      discoverability: { description: 'custom', intentPatterns: [], tags: ['custom:tag'], inputSchema: null, outputSchema: null },
      content: { mode: 'REFERENCED', format: 'java-plugin', location: null },
      lifecycle: { status: 'ACTIVE', supersededBy: null },
    };
    const handler = createCatalogListHandler(mockCatalog({ a: e }));
    const summaries = handler.list();
    expect(summaries[0]!.manifest.identity.version).toBe('1.0');
    expect(summaries[0]!.manifest.discoverability.tags).toContain('custom:tag');
  });
});
