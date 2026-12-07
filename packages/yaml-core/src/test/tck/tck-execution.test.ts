import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { parse } from 'yaml';
import type { Catalog, CatalogEntry, Action, Result } from '../../step/walker.js';
import { Walker, stepSuccess, MapServiceRegistry } from '../../step/walker.js';
import { StructuralEvaluator } from '../../step/structural-evaluator.js';
import type { Context } from '../../step/decorator-chain.js';
import { DefaultScenarioScope } from '../../orchestration/scenario-scope.js';
import { VariableResolver } from '../../variable-resolver.js';
import { createAssertPlugin } from '../plugins/assert-plugin.js';
import { createAssertThatPlugin } from '../plugins/assert-that-plugin.js';
import type { Definition } from '../../step/types.js';
import type { ObjectVariableSource } from '../../types.js';

const __dirname_resolved = dirname(fileURLToPath(import.meta.url));

const logDefinition: Definition = {
  name: 'log',
  inputs: { message: { type: 'STRING', required: true } },
  outputs: {},
  absorbSiblings: true,
};

const logAction: Action = {
  async execute(params: Record<string, unknown>): Promise<Result> {
    const message = String(params['message'] ?? params['_subject'] ?? '');
    return stepSuccess({ message });
  },
};

function createLogEntry(): CatalogEntry {
  return { qualifiedName: 'log', definition: logDefinition, action: logAction };
}

class TckCatalog implements Catalog {
  private readonly entries: Map<string, CatalogEntry>;

  constructor() {
    this.entries = new Map([
      ['log', createLogEntry()],
      ['assert', createAssertPlugin()],
      ['assertThat', createAssertThatPlugin()],
    ]);
  }

  resolve(actionName: string): CatalogEntry | undefined {
    return this.entries.get(actionName);
  }

  availableActions(): Set<string> {
    return new Set(this.entries.keys());
  }
}

function buildVarResolver(vars: Record<string, unknown>): VariableResolver {
  const varSource: ObjectVariableSource = {
    resolve(name: string): unknown {
      const dot = name.indexOf('.');
      if (dot >= 0) {
        const topKey = name.substring(0, dot);
        const subKey = name.substring(dot + 1);
        const topVal = vars[topKey];
        if (topVal !== null && typeof topVal === 'object') {
          return (topVal as Record<string, unknown>)[subKey];
        }
        return undefined;
      }
      const val = vars[name];
      return val !== undefined ? String(val) : undefined;
    },
    allowContainerReturn() { return true; },
  };

  return new VariableResolver({}, new Set()).withObjectScope('var', varSource);
}

async function runTckTest(
  steps: Record<string, unknown>[],
  vars: Record<string, unknown> = {},
): Promise<Result> {
  const catalog = new TckCatalog();
  const resolved = Walker.resolve(steps, catalog);
  const evaluator = new StructuralEvaluator();
  const scope = new DefaultScenarioScope();
  const services = new MapServiceRegistry();

  let resolver = buildVarResolver(vars);
  let lastResult: Result = stepSuccess({});

  for (const step of resolved) {
    const ctx: Context = {
      params: {},
      services,
      scope,
      stepName: step.name ?? 'anonymous',
      resolver,
    };

    lastResult = await evaluator.evaluate(step, ctx);

    if (lastResult.kind === 'success' && 'decorators' in step) {
      const captureVal = (step.decorators as Record<string, unknown>)['capture'];
      if (captureVal != null) {
        const captureName = String(captureVal);
        const capturedOutput = lastResult.output;
        resolver = resolver.withObjectScope(captureName, capturedOutput);
      }
    }

    if (lastResult.kind === 'failure') break;
  }

  return lastResult;
}

const LEVEL_DIRS: Record<number, string> = {
  1: 'level-1-foundational',
  2: 'level-2-basic-patterns',
};

function discoverFixtures(maxLevel: number): Array<{ name: string; level: number; path: string }> {
  const fixtures: Array<{ name: string; level: number; path: string }> = [];
  for (let level = 1; level <= maxLevel; level++) {
    const dirName = LEVEL_DIRS[level];
    if (!dirName) continue;
    const dir = join(__dirname_resolved, dirName);
    try {
      const files = readdirSync(dir).filter(f => f.endsWith('.test.yaml'));
      for (const file of files) {
        const content = readFileSync(join(dir, file), 'utf-8');
        const doc = parse(content);
        fixtures.push({ name: doc.name ?? file, level, path: join(dir, file) });
      }
    } catch {
      // Directory may not exist
    }
  }
  return fixtures;
}

describe('TCK execution', () => {
  const fixtures = discoverFixtures(2);

  for (const fixture of fixtures) {
    describe(`L${fixture.level}: ${fixture.name}`, () => {
      const content = readFileSync(fixture.path, 'utf-8');
      const doc = parse(content);

      for (const test of doc.tests ?? []) {
        it(test.name, async () => {
          const result = await runTckTest(test.steps, doc.vars ?? {});
          expect(result.kind).toBe('success');
        });
      }
    });
  }
});
