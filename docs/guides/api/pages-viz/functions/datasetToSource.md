[**@casehubio/pages-viz**](../README.md)

***

[@casehubio/pages-viz](../README.md) / datasetToSource

# Function: datasetToSource()

> **datasetToSource**(`dataset`, `propsColumns?`): `Promise`\<(`string` \| `number` \| `Date` \| `null`)[][]\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-viz/src/charts/option-pipeline.ts:13](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-viz/src/charts/option-pipeline.ts#L13)

Stage 1: Convert TypedDataSet to ECharts dataset.source format.

Returns an array-of-arrays where:
- First row contains display names (resolved via resolveColumnName)
- Subsequent rows contain raw values (via cellToRaw)

## Parameters

### dataset

`TypedDataSet`

### propsColumns?

readonly `ColumnSettings`[]

## Returns

`Promise`\<(`string` \| `number` \| `Date` \| `null`)[][]\>
