import type { Catalog, CatalogEntry } from './walker.js';
import type { PlaybookLevelRegistry } from './playbook-level.js';

export class LevelFilteredCatalog implements Catalog {
  private readonly delegate: Catalog;
  private readonly allowedCapabilities: ReadonlySet<string>;

  constructor(delegate: Catalog, allowedCapabilities: ReadonlySet<string>) {
    this.delegate = delegate;
    this.allowedCapabilities = new Set(allowedCapabilities);
  }

  static forLevel(
    delegate: Catalog,
    levels: PlaybookLevelRegistry,
    levelName: string,
  ): LevelFilteredCatalog {
    const level = levels.resolveOrThrow(levelName);
    return new LevelFilteredCatalog(delegate, level.capabilities);
  }

  resolveInferred(actionName: string): CatalogEntry | undefined {
    if (!this.delegate.resolveInferred) return undefined;
    const entry = this.delegate.resolveInferred(actionName);
    if (!entry) return undefined;
    return this.allowedCapabilities.has(entry.definition.capability ?? '') ? entry : undefined;
  }

  resolve(actionName: string): CatalogEntry | undefined {
    const entry = this.delegate.resolve(actionName);
    if (!entry) return undefined;
    return this.allowedCapabilities.has(entry.definition.capability ?? '') ? entry : undefined;
  }

  availableActions(): Set<string> {
    const result = new Set<string>();
    for (const name of this.delegate.availableActions()) {
      const entry = this.delegate.resolve(name);
      if (entry && this.allowedCapabilities.has(entry.definition.capability ?? '')) {
        result.add(name);
      }
    }
    return result;
  }

  availableDomains(): Set<string> {
    const domains = new Set<string>();
    for (const name of this.availableActions()) {
      const entry = this.resolve(name);
      if (entry?.definition.domain) {
        domains.add(entry.definition.domain);
      }
    }
    return domains;
  }

  actionsInDomain(domain: string): Set<string> {
    const result = new Set<string>();
    for (const name of this.availableActions()) {
      const entry = this.resolve(name);
      if (entry?.definition.domain === domain) {
        result.add(name);
      }
    }
    return result;
  }
}
