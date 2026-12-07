import { readFileSync, existsSync } from 'fs';
import { join, normalize } from 'path';
import { parse } from 'yaml';
import type { YamlImport, YamlModule, YamlModuleFile, YamlModuleHeader } from './types.js';
import { ModuleExpander } from './module-expander.js';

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

function parseModuleFile(yaml: string): YamlModuleFile {
  const doc = parse(yaml) as Record<string, unknown>;
  if (!doc['module'] || typeof doc['module'] !== 'object') {
    throw new Error("Module file is missing required 'module:' block");
  }
  const mod = doc['module'] as Record<string, unknown>;
  const header: YamlModuleHeader = {
    name: mod['name'] as string,
    parameters: (mod['parameters'] ?? {}) as Record<string, any>,
    outputs: (mod['outputs'] ?? {}) as Record<string, any>,
  };
  if (mod['extendsModule'] != null) {
    header.extendsModule = mod['extendsModule'] as string;
  }
  return {
    module: header,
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

export function createFileSystemModuleLoader(): ModuleLoader {
  return (imports: YamlImport[], basePath: string): Record<string, YamlModule> => {
    const moduleImports = imports.filter(imp => imp.module != null);
    if (moduleImports.length === 0) return {};

    const moduleDir = join(basePath, 'modules');
    const normalizedModuleDir = normalize(moduleDir);
    const uniqueFiles = new Map<string, YamlModuleFile>();

    for (const imp of moduleImports) {
      const moduleName = imp.module!;
      if (uniqueFiles.has(moduleName)) continue;

      if (moduleName.includes('..') || moduleName.startsWith('/') || moduleName.startsWith('\\')) {
        throw new Error(`Module name '${moduleName}' contains path traversal characters`);
      }

      const filePath = normalize(join(moduleDir, moduleName + '.yaml'));
      if (!filePath.startsWith(normalizedModuleDir)) {
        throw new Error(`Module name '${moduleName}' resolves outside module directory`);
      }

      if (!existsSync(filePath)) {
        throw new ModuleNotFoundError(moduleName, [filePath]);
      }

      const yaml = readFileSync(filePath, 'utf-8');
      uniqueFiles.set(moduleName, parseModuleFile(yaml));
    }

    return ModuleExpander.resolveExtensions([...uniqueFiles.values()]);
  };
}
