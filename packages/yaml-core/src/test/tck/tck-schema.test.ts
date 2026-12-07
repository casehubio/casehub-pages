import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { parse } from 'yaml';
import { Walker, stepSuccess } from '../../step/walker.js';
import type { Catalog, CatalogEntry, Action } from '../../step/walker.js';

const __dirname_resolved = dirname(fileURLToPath(import.meta.url));
const TCK_DIR = join(__dirname_resolved, 'schema-acceptance');

const noopAction: Action = {
  execute: () => Promise.resolve(stepSuccess({})),
};

function makeEntry(name: string): CatalogEntry {
  return {
    qualifiedName: name,
    definition: { name, inputs: {}, outputs: {} },
    action: noopAction,
  };
}

const stubCatalog: Catalog = {
  resolve: (name: string) => makeEntry(name),
  availableActions: () => new Set<string>(),
};

describe('TCK schema-acceptance', () => {
  let fixtures: string[];
  try {
    fixtures = readdirSync(TCK_DIR).filter(f => f.endsWith('.test.yaml'));
  } catch {
    fixtures = [];
  }

  for (const fixture of fixtures) {
    describe(fixture, () => {
      const content = readFileSync(join(TCK_DIR, fixture), 'utf-8');
      const doc = parse(content);

      for (const test of doc.tests ?? []) {
        it(test.name, () => {
          expect(() => Walker.resolve(test.steps, stubCatalog)).not.toThrow();
        });
      }
    });
  }
});
