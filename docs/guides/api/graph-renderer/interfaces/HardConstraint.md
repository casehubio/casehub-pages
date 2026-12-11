[**@casehubio/graph-renderer**](../README.md)

***

[@casehubio/graph-renderer](../README.md) / HardConstraint

# Interface: HardConstraint

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/graph-renderer/src/layout/types.ts:36](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-renderer/src/layout/types.ts#L36)

## Properties

### id

> `readonly` **id**: `string`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/graph-renderer/src/layout/types.ts:37](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-renderer/src/layout/types.ts#L37)

## Methods

### check()

> **check**(`nodes`, `edges`): [`LayoutViolation`](LayoutViolation.md)[]

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/graph-renderer/src/layout/types.ts:38](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-renderer/src/layout/types.ts#L38)

#### Parameters

##### nodes

readonly [`LayoutNode`](LayoutNode.md)[]

##### edges

readonly [`LayoutEdge`](LayoutEdge.md)[]

#### Returns

[`LayoutViolation`](LayoutViolation.md)[]
