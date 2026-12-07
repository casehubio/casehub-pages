import { readFileSync, existsSync } from 'fs';
import { join, normalize } from 'path';
import type { YamlImport, YamlModule, YamlModuleFile } from '../types.js';
import { ModuleExpander } from '../module-expander.js';
import { ModuleNotFoundError, parseModuleFile, type ModuleLoader } from '../module-loader.js';

/**
 * Node-only {@link ModuleLoader} that reads `modules/<name>.yaml` under the base path.
 * Exposed via `@casehubio/yaml-core/node` so browser bundles never pull in `fs`/`path`.
 */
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
