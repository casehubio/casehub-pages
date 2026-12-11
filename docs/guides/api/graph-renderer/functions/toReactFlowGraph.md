[**@casehubio/graph-renderer**](../README.md)

***

[@casehubio/graph-renderer](../README.md) / toReactFlowGraph

# Function: toReactFlowGraph()

> **toReactFlowGraph**(`model`, `layout?`, `decorations?`, `layoutDirection?`, `isDrillable?`): `object`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/graph-renderer/src/mapping.ts:416](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-renderer/src/mapping.ts#L416)

## Parameters

### model

`GraphModel`

### layout?

[`ElkLayoutResult`](../interfaces/ElkLayoutResult.md)

### decorations?

`ReadonlyMap`\<`string`, `NodeDecoration`\>

### layoutDirection?

`string`

### isDrillable?

(`nodeId`, `model`) => `boolean`

## Returns

`object`

### edges

> **edges**: `Edge`[]

### nodes

> **nodes**: `Node`[]
