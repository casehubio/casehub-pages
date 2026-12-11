[**@casehubio/yaml-core**](../README.md)

***

[@casehubio/yaml-core](../README.md) / ImportExpander

# Class: ImportExpander

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/import-expander.ts:53](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/import-expander.ts#L53)

## Constructors

### Constructor

> **new ImportExpander**(): `ImportExpander`

#### Returns

`ImportExpander`

## Methods

### expand()

> `static` **expand**(`imports`, `iterationGroups`, `dataSources`): [`YamlImport`](../interfaces/YamlImport.md)[]

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/import-expander.ts:54](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/import-expander.ts#L54)

#### Parameters

##### imports

[`YamlImport`](../interfaces/YamlImport.md)[]

##### iterationGroups

`Record`\<`string`, [`IterationGroup`](../interfaces/IterationGroup.md)\>

##### dataSources

`Record`\<`string`, [`CsvDataSource`](../interfaces/CsvDataSource.md)\>

#### Returns

[`YamlImport`](../interfaces/YamlImport.md)[]
