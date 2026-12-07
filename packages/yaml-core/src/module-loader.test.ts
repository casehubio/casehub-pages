import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { mkdirSync, writeFileSync, rmSync } from 'fs';
import { join } from 'path';
import { tmpdir } from 'os';
import { ModuleNotFoundError } from './module-loader.js';
import { createFileSystemModuleLoader } from './node/file-system-module-loader.js';
import type { ModuleLoader } from './module-loader.js';
import type { YamlImport } from './types.js';

function makeImport(module: string, alias: string, params: Record<string, string> = {}): YamlImport {
  return { module, as: alias, parameters: params };
}

describe('FileSystemModuleLoader', () => {
  let testDir: string;
  let modulesDir: string;
  let loader: ModuleLoader;

  beforeEach(() => {
    testDir = join(tmpdir(), `tck-module-test-${Date.now()}`);
    modulesDir = join(testDir, 'modules');
    mkdirSync(modulesDir, { recursive: true });
    loader = createFileSystemModuleLoader();
  });

  afterEach(() => {
    rmSync(testDir, { recursive: true, force: true });
  });

  it('loads a simple module from modules/ directory', () => {
    writeFileSync(join(modulesDir, 'greeting.yaml'), [
      'module:',
      '  name: greeting',
      '  parameters:',
      '    name:',
      '      type: STRING',
      '      required: true',
      '  outputs: {}',
      'sections:',
      '  components:',
      '    hello:',
      '      type: text',
    ].join('\n'));
    const result = loader([makeImport('greeting', 'g', { name: 'world' })], testDir);
    expect(result['greeting']).toBeDefined();
    expect(result['greeting'].name).toBe('greeting');
    expect(result['greeting'].parameters['name']).toBeDefined();
    expect(result['greeting'].sections['components']).toBeDefined();
  });

  it('deduplicates when same module imported twice', () => {
    writeFileSync(join(modulesDir, 'shared.yaml'), [
      'module:',
      '  name: shared',
      '  parameters: {}',
      '  outputs: {}',
      'sections:',
      '  components:',
      '    widget:',
      '      type: text',
    ].join('\n'));
    const result = loader([
      makeImport('shared', 'a'),
      makeImport('shared', 'b'),
    ], testDir);
    expect(Object.keys(result)).toHaveLength(1);
    expect(result['shared']).toBeDefined();
  });

  it('throws ModuleNotFoundError for missing module', () => {
    try {
      loader([makeImport('nonexistent', 'x')], testDir);
      expect.fail('should have thrown');
    } catch (e) {
      expect(e).toBeInstanceOf(ModuleNotFoundError);
      const err = e as ModuleNotFoundError;
      expect(err.moduleName).toBe('nonexistent');
      expect(err.searchPaths.length).toBeGreaterThan(0);
    }
  });

  it('rejects path traversal with ..', () => {
    expect(() => loader([makeImport('../etc/passwd', 'x')], testDir))
      .toThrow('path traversal');
  });

  it('rejects path traversal with absolute path', () => {
    expect(() => loader([makeImport('/etc/passwd', 'x')], testDir))
      .toThrow('path traversal');
  });

  it('rejects path traversal with backslash', () => {
    expect(() => loader([makeImport('\\windows\\system', 'x')], testDir))
      .toThrow('path traversal');
  });

  it('skips action-only imports (no module field)', () => {
    const actionImport: YamlImport = { actions: 'some-action', as: 'a', parameters: {} };
    const result = loader([actionImport], testDir);
    expect(Object.keys(result)).toHaveLength(0);
  });

  it('resolves module extensions', () => {
    writeFileSync(join(modulesDir, 'base.yaml'), [
      'module:',
      '  name: base',
      '  parameters:',
      '    color:',
      '      type: STRING',
      '      required: true',
      '  outputs: {}',
      'sections:',
      '  components:',
      '    base-widget:',
      '      type: text',
    ].join('\n'));
    writeFileSync(join(modulesDir, 'extended.yaml'), [
      'module:',
      '  name: extended',
      '  extendsModule: base',
      '  parameters:',
      '    size:',
      '      type: STRING',
      '      required: true',
      '  outputs: {}',
      'sections:',
      '  components:',
      '    extra-widget:',
      '      type: text',
    ].join('\n'));
    const result = loader([
      makeImport('base', 'b', { color: 'red' }),
      makeImport('extended', 'e', { color: 'blue', size: 'large' }),
    ], testDir);
    expect(result['extended']).toBeDefined();
    expect(result['extended'].parameters['color']).toBeDefined();
    expect(result['extended'].parameters['size']).toBeDefined();
    expect(result['extended'].sections['components']['base-widget']).toBeDefined();
    expect(result['extended'].sections['components']['extra-widget']).toBeDefined();
  });
});
