[**@casehubio/pages-data**](../README.md)

***

[@casehubio/pages-data](../README.md) / evaluateGenerator

# Function: evaluateGenerator()

> **evaluateGenerator**(`expression`, `columns`, `presetRegistry`): `Promise`\<[`TypedDataSet`](../interfaces/TypedDataSet.md)\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/expression-generator.ts:17](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/expression-generator.ts#L17)

Evaluate a JSONata expression as a row generator (no input data).

This is used for content + expression + accumulate datasets with refreshTime,
where the expression generates new rows on each timer interval.

## Parameters

### expression

`string`

JSONata expression to evaluate

### columns

readonly [`ExternalColumnDef`](../interfaces/ExternalColumnDef.md)[] \| `undefined`

Optional explicit column definitions

### presetRegistry

[`PresetRegistry`](../interfaces/PresetRegistry.md)

Registry for preset expressions

## Returns

`Promise`\<[`TypedDataSet`](../interfaces/TypedDataSet.md)\>

Promise resolving to a TypedDataSet with the generated rows
