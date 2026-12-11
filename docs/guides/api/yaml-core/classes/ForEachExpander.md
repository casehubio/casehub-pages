[**@casehubio/yaml-core**](../README.md)

***

[@casehubio/yaml-core](../README.md) / ForEachExpander

# Class: ForEachExpander

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/foreach-expander.ts:81](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/foreach-expander.ts#L81)

## Constructors

### Constructor

> **new ForEachExpander**(): `ForEachExpander`

#### Returns

`ForEachExpander`

## Methods

### expand()

> `static` **expand**\<`E`\>(`elements`, `iterationGroups`, `resolver`, `adapter`, `maxExpansion`, `valueExpander?`): [`ExpansionResult`](../interfaces/ExpansionResult.md)\<`E`\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/foreach-expander.ts:82](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/foreach-expander.ts#L82)

#### Type Parameters

##### E

`E`

#### Parameters

##### elements

`Map`\<`string`, `E`\>

##### iterationGroups

`Record`\<`string`, [`IterationGroup`](../interfaces/IterationGroup.md)\>

##### resolver

[`VariableResolver`](VariableResolver.md)

##### adapter

[`ForEachAdapter`](../interfaces/ForEachAdapter.md)\<`E`\>

##### maxExpansion

`number`

##### valueExpander?

[`IterationValueExpander`](../type-aliases/IterationValueExpander.md) \| `null` = `null`

#### Returns

[`ExpansionResult`](../interfaces/ExpansionResult.md)\<`E`\>

***

### expandWithCsv()

> `static` **expandWithCsv**\<`E`\>(`elements`, `iterationGroups`, `dataSources`, `resolver`, `adapter`, `maxExpansion`): [`ExpansionResult`](../interfaces/ExpansionResult.md)\<`E`\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/foreach-expander.ts:180](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/foreach-expander.ts#L180)

#### Type Parameters

##### E

`E`

#### Parameters

##### elements

`Map`\<`string`, `E`\>

##### iterationGroups

`Record`\<`string`, [`IterationGroup`](../interfaces/IterationGroup.md)\>

##### dataSources

`Record`\<`string`, [`CsvDataSource`](../interfaces/CsvDataSource.md)\>

##### resolver

[`VariableResolver`](VariableResolver.md)

##### adapter

[`ForEachAdapter`](../interfaces/ForEachAdapter.md)\<`E`\>

##### maxExpansion

`number`

#### Returns

[`ExpansionResult`](../interfaces/ExpansionResult.md)\<`E`\>
