[**@casehubio/yaml-core**](../README.md)

***

[@casehubio/yaml-core](../README.md) / ModuleExpander

# Class: ModuleExpander

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/module-expander.ts:310](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/module-expander.ts#L310)

## Constructors

### Constructor

> **new ModuleExpander**(): `ModuleExpander`

#### Returns

`ModuleExpander`

## Methods

### expand()

> `static` **expand**(`imports`, `availableModules`, `existingSections`, `deferredPrefixes?`): [`ExpandedModule`](../interfaces/ExpandedModule.md)

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/module-expander.ts:311](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/module-expander.ts#L311)

#### Parameters

##### imports

[`YamlImport`](../interfaces/YamlImport.md)[]

##### availableModules

`Record`\<`string`, [`YamlModule`](../interfaces/YamlModule.md)\>

##### existingSections

`Record`\<`string`, `Record`\<`string`, `unknown`\>\>

##### deferredPrefixes?

`Set`\<`string`\>

#### Returns

[`ExpandedModule`](../interfaces/ExpandedModule.md)

***

### expandTyped()

> `static` **expandTyped**\<`T`\>(`imports`, `availableModules`, `existingContent`, `bridge`, `deferredPrefixes?`): [`TypedExpandedModule`](../interfaces/TypedExpandedModule.md)\<`T`\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/module-expander.ts:438](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/module-expander.ts#L438)

#### Type Parameters

##### T

`T`

#### Parameters

##### imports

[`YamlImport`](../interfaces/YamlImport.md)[]

##### availableModules

`Record`\<`string`, [`YamlModule`](../interfaces/YamlModule.md)\>

##### existingContent

`T`

##### bridge

[`ModuleBridge`](../interfaces/ModuleBridge.md)\<`T`\>

##### deferredPrefixes?

`Set`\<`string`\>

#### Returns

[`TypedExpandedModule`](../interfaces/TypedExpandedModule.md)\<`T`\>

***

### outputSource()

> `static` **outputSource**(`moduleOutputs`): [`VariableSource`](../type-aliases/VariableSource.md)

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/module-expander.ts:373](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/module-expander.ts#L373)

#### Parameters

##### moduleOutputs

`Record`\<`string`, `Record`\<`string`, `string`\>\>

#### Returns

[`VariableSource`](../type-aliases/VariableSource.md)

***

### resolveExtensions()

> `static` **resolveExtensions**(`moduleFiles`): `Record`\<`string`, [`YamlModule`](../interfaces/YamlModule.md)\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/module-expander.ts:377](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/module-expander.ts#L377)

#### Parameters

##### moduleFiles

[`YamlModuleFile`](../interfaces/YamlModuleFile.md)[]

#### Returns

`Record`\<`string`, [`YamlModule`](../interfaces/YamlModule.md)\>
