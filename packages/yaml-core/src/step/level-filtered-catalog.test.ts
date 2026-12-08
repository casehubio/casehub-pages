import { describe, it, expect } from 'vitest';
import { LevelFilteredCatalog } from './level-filtered-catalog.js';
import { MapPlaybookLevelRegistry } from './playbook-level.js';
import type { Catalog, CatalogEntry, Action } from './walker.js';
import type { Definition } from './types.js';

function entry(name: string, capability: string, domain?: string): CatalogEntry {
  const definition: Definition = {
    name,
    inputs: {},
    outputs: {},
    capability,
    ...(domain !== undefined ? { domain } : {}),
  };
  const action: Action = {
    execute: async () => ({ kind: 'success', output: {}, executionMetadata: {} }),
  };
  return { qualifiedName: name, definition, action };
}

class SimpleCatalog implements Catalog {
  private readonly entries = new Map<string, CatalogEntry>();

  add(e: CatalogEntry): void {
    this.entries.set(e.qualifiedName, e);
  }

  resolve(actionName: string): CatalogEntry | undefined {
    return this.entries.get(actionName);
  }

  availableActions(): Set<string> {
    return new Set(this.entries.keys());
  }
}

describe('LevelFilteredCatalog', () => {
  it('filters by level capabilities', () => {
    const base = new SimpleCatalog();
    base.add(entry('log', 'steps'));
    base.add(entry('par', 'concurrency'));

    const levels = new MapPlaybookLevelRegistry();
    const filtered = LevelFilteredCatalog.forLevel(base, levels, 'foundational');

    expect(filtered.resolve('log')).toBeDefined();
    expect(filtered.resolve('par')).toBeUndefined();
    expect(filtered.availableActions().has('log')).toBe(true);
    expect(filtered.availableActions().has('par')).toBe(false);
  });

  it('intermediate includes concurrency', () => {
    const base = new SimpleCatalog();
    base.add(entry('log', 'steps'));
    base.add(entry('par', 'concurrency'));

    const levels = new MapPlaybookLevelRegistry();
    const filtered = LevelFilteredCatalog.forLevel(base, levels, 'intermediate');

    expect(filtered.resolve('log')).toBeDefined();
    expect(filtered.resolve('par')).toBeDefined();
  });

  it('unknown level throws', () => {
    const base = new SimpleCatalog();
    const levels = new MapPlaybookLevelRegistry();
    expect(() => LevelFilteredCatalog.forLevel(base, levels, 'nonexistent')).toThrow();
  });

  it('available actions filtered', () => {
    const base = new SimpleCatalog();
    base.add(entry('a', 'steps'));
    base.add(entry('b', 'orchestration'));
    base.add(entry('c', 'decorators'));

    const levels = new MapPlaybookLevelRegistry();
    const filtered = LevelFilteredCatalog.forLevel(base, levels, 'foundational');

    expect(filtered.availableActions()).toEqual(new Set(['a']));
  });

  it('delegates resolveInferred with filtering', () => {
    const base = new SimpleCatalog();
    base.add(entry('log', 'steps'));
    base.add(entry('par', 'concurrency'));
    base.resolveInferred = (name: string) => base.resolve(name);

    const levels = new MapPlaybookLevelRegistry();
    const filtered = LevelFilteredCatalog.forLevel(base, levels, 'foundational');

    expect(filtered.resolveInferred('log')).toBeDefined();
    expect(filtered.resolveInferred('par')).toBeUndefined();
  });

  it('resolveInferred returns undefined when delegate lacks it', () => {
    const base = new SimpleCatalog();
    base.add(entry('log', 'steps'));

    const levels = new MapPlaybookLevelRegistry();
    const filtered = LevelFilteredCatalog.forLevel(base, levels, 'foundational');

    expect(filtered.resolveInferred('log')).toBeUndefined();
  });

  it('domain queries respect level filtering', () => {
    const base = new SimpleCatalog();
    base.add(entry('log', 'steps', 'observability'));
    base.add(entry('par', 'concurrency', 'orchestration'));
    base.add(entry('trace', 'steps', 'observability'));

    const levels = new MapPlaybookLevelRegistry();
    const filtered = LevelFilteredCatalog.forLevel(base, levels, 'foundational');

    expect(filtered.availableDomains()).toEqual(new Set(['observability']));
    expect(filtered.actionsInDomain('observability')).toEqual(new Set(['log', 'trace']));
    expect(filtered.actionsInDomain('orchestration')).toEqual(new Set());
  });
});
