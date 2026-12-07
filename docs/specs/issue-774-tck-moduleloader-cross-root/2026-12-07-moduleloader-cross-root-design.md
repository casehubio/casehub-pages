# ModuleLoader Cross-Root Resolution (N4)

**Issue:** #774
**TCK level:** L3
**Effort:** M

## Summary

Port the Java `ModuleLoader` SPI and `FileSystemModuleLoader` implementation to the TS runtime. This closes conformance gap N4 — the TS port currently supports only inline modules declared in the YAML `modules:` block, with no way to load modules from external files.

## Types

### ModuleLoader

```typescript
export type ModuleLoader =
  (imports: YamlImport[], basePath: string) => Record<string, YamlModule>;
```

Synchronous interface (D1). Takes a list of imports and a base path (the directory containing the playbook), returns resolved modules keyed by name. Maps from Java's `ModuleLoader.loadModules(List<YamlImport>, Path)`.

Lives in `packages/yaml-core/src/module-loader.ts` as a new file.

### FileSystemModuleLoader

```typescript
export function createFileSystemModuleLoader(): ModuleLoader
```

Factory function returning a `ModuleLoader` that:

1. Filters imports to those with a `module` field (skips action-only imports)
2. Resolves `modules/<name>.yaml` relative to `basePath` (D2 — filesystem only, no classpath)
3. Path traversal protection: rejects names containing `..`, starting with `/` or `\`; verifies resolved path stays within the modules directory
4. Reads and parses the YAML file into `YamlModuleFile`
5. Deduplicates by module name (same module imported multiple times loads once)
6. Calls `ModuleExpander.resolveExtensions()` on loaded files
7. Throws `ModuleNotFoundError` with searched paths when a module is not found

Lives in `packages/yaml-core/src/module-loader.ts` alongside the type.

### ModuleNotFoundError

```typescript
export class ModuleNotFoundError extends Error {
  readonly moduleName: string;
  readonly searchPaths: string[];
}
```

Maps from Java's `ModuleNotFoundException`.

## Integration

### ExpandOptions (D3)

Add optional `moduleLoader` and `basePath` fields to the internal `ExpandOptions` interface in `expand.ts`:

```typescript
interface ExpandOptions {
  strict?: boolean;
  moduleLoader?: ModuleLoader;
  basePath?: string;
}
```

### expand() Changes

In `expand()`, after parsing inline modules and imports, if `options.moduleLoader` is provided and there are imports referencing modules not in the inline `modules:` block:

1. Identify unresolved module imports — imports with a `module` field whose module name is not in the inline `modules` map
2. Call `moduleLoader(unresolvedImports, basePath)` to load external modules
3. Merge loaded modules into the inline modules map (inline takes precedence on conflict)
4. Continue with existing `ModuleExpander.expand()` flow

This is additive — when no `moduleLoader` is provided, behavior is unchanged.

## Module YAML Parsing

The `FileSystemModuleLoader` needs to parse module YAML files into `YamlModuleFile`. The existing `parseModules()` in `expand.ts` parses inline modules from the `modules:` block (which have a different structure — they're already destructured). Module files have the structure:

```yaml
module:
  name: my-module
  parameters:
    param1:
      type: STRING
      required: true
  outputs:
    out1:
      value: "${var.param1}-result"
sections:
  components:
    widget-${var.param1}:
      type: text
```

A `parseModuleFile(yaml: string): YamlModuleFile` utility function parses this structure. It uses the `yaml` npm package (already a dependency) to parse the YAML string and maps it to the `YamlModuleFile` interface.

## Path Traversal Protection

Matching Java's `FileSystemModuleLoader`:

1. Reject module names containing `..`
2. Reject module names starting with `/` or `\`
3. After resolving `path.join(basePath, 'modules', name + '.yaml')`, verify the normalized path starts with `path.join(basePath, 'modules')` (prevents symlink traversal)

## TCK Fixtures

### L3 Directory Structure

Create `packages/yaml-core/src/test/tck/level-3-intermediate/` with:
- `module-loading.test.yaml` — YAML fixture definitions
- `modules/` subdirectory — external module files for the tests

### Test Cases

1. **load-single-module** — import a module from `modules/`, verify sections are expanded
2. **load-module-with-parameters** — parameterized module, verify parameter substitution
3. **load-module-with-extension** — module extending another, verify inheritance
4. **module-not-found** — reference nonexistent module, expect failure
5. **path-traversal-rejected** — module name with `..`, expect error
6. **inline-and-external-mixed** — some modules inline, some external, verify both work
7. **inline-takes-precedence** — same module name inline and external, inline wins

### Test Infrastructure

The fixture runner needs adaptation for L3 module tests — these require a `basePath` and a `moduleLoader` wired to `runTckTest`. The YAML fixtures reference external module files that live alongside the fixture YAML.

Add `level-3-intermediate` to `LEVEL_DIRS` in `tck-execution.test.ts`:
```typescript
const LEVEL_DIRS: Record<number, string> = {
  1: 'level-1-foundational',
  2: 'level-2-basic-patterns',
  3: 'level-3-intermediate',
  5: 'level-5-expert',
};
```

For L3 fixtures with module loading, wire `createFileSystemModuleLoader()` and pass the fixture directory as `basePath`.

## Exports

Add to `packages/yaml-core/src/index.ts`:
- `ModuleLoader` type
- `createFileSystemModuleLoader` function
- `ModuleNotFoundError` class

## Conformance

Update `docs/conformance.md`:
- Add N4 to Closed Gaps table
- Update L3 status (N4 was the only L3 pending gap — closing it brings L3 to PASS)
- Update test counts

## References

- Java `ModuleLoader.java` — interface
- Java `FileSystemModuleLoader.java` — implementation (filesystem + classpath)
- Java `ModuleNotFoundException.java` — error type
- Java `PlaybookRunnerCore.java:655-674` — wiring
- `packages/yaml-core/src/expand.ts` — expand() entry point, ExpandOptions
- `packages/yaml-core/src/module-expander.ts` — ModuleExpander.expand(), resolveExtensions()
- `packages/yaml-core/src/types.ts:133-161` — YamlModule, YamlModuleFile, YamlImport types
- D1 — sync interface over async
- D2 — filesystem-only, no classpath
- D3 — ExpandOptions integration over separate pre-step
- #773 — prior art (WaitProvider TCK parity, same session)
