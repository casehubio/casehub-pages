/**
 * Module loading SPI. Browser-safe: no Node APIs here, because yaml-core is bundled
 * into browser builds. The file-system loader lives in the node-only entry
 * `@casehubio/yaml-core/node` (src/node/file-system-module-loader.ts).
 */
import { parse } from 'yaml';
import type { YamlImport, YamlModule, YamlModuleFile } from './types.js';

export type ModuleLoader =
  (imports: YamlImport[], basePath: string) => Record<string, YamlModule>;

export class ModuleNotFoundError extends Error {
  readonly moduleName: string;
  readonly searchPaths: string[];

  constructor(moduleName: string, searchPaths: string[]) {
    super(`Module '${moduleName}' not found. Searched: ${JSON.stringify(searchPaths)}`);
    this.moduleName = moduleName;
    this.searchPaths = [...searchPaths];
  }
}

/** Parses a module YAML file. Shared by loaders; browser-safe (no Node APIs). */
export function parseModuleFile(yaml: string): YamlModuleFile {
  const doc = parse(yaml) as Record<string, unknown>;
  if (!doc['module'] || typeof doc['module'] !== 'object') {
    throw new Error("Module file is missing required 'module:' block");
  }
  const mod = doc['module'] as Record<string, unknown>;
  return {
    module: {
      name: mod['name'] as string,
      parameters: (mod['parameters'] ?? {}) as Record<string, any>,
      outputs: (mod['outputs'] ?? {}) as Record<string, any>,
      ...(typeof mod['extendsModule'] === 'string' ? { extendsModule: mod['extendsModule'] } : {}),
    },
    sections: (doc['sections'] ?? {}) as Record<string, Record<string, unknown>>,
    imports: ((doc['imports'] as unknown[]) ?? []).map((raw: any) => ({
      module: raw.module as string | undefined,
      actions: raw.actions as string | undefined,
      as: raw.as as string,
      condition: raw.if as string | undefined,
      parameters: (raw.parameters ?? {}) as Record<string, string>,
    })),
  };
}
