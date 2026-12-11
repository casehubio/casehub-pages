[**@casehubio/pages-table**](../README.md)

***

[@casehubio/pages-table](../README.md) / flattenTree

# Function: flattenTree()

> **flattenTree**(`rows`, `getChildren`, `expandedIds`, `getRowId`, `depth?`): [`TreeRow`](../interfaces/TreeRow.md)[]

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-table/src/tree.ts:10](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-table/src/tree.ts#L10)

## Parameters

### rows

readonly `TypedRow`[]

### getChildren

(`row`) => readonly `TypedRow`[]

### expandedIds

`ReadonlySet`\<`string`\>

### getRowId

(`row`) => `string`

### depth?

`number` = `0`

## Returns

[`TreeRow`](../interfaces/TreeRow.md)[]
