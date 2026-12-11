[**@casehubio/graph-renderer**](../README.md)

***

[@casehubio/graph-renderer](../README.md) / LayoutRule

# Interface: LayoutRule

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/graph-renderer/src/layout/types.ts:24](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-renderer/src/layout/types.ts#L24)

## Properties

### group?

> `readonly` `optional` **group?**: `string`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/graph-renderer/src/layout/types.ts:27](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-renderer/src/layout/types.ts#L27)

***

### guarantees?

> `readonly` `optional` **guarantees?**: readonly `string`[]

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/graph-renderer/src/layout/types.ts:31](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-renderer/src/layout/types.ts#L31)

***

### id

> `readonly` **id**: `string`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/graph-renderer/src/layout/types.ts:25](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-renderer/src/layout/types.ts#L25)

***

### phase

> `readonly` **phase**: `"sizing"` \| `"internal-layout"` \| `"container-positioning"` \| `"edge-routing"`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/graph-renderer/src/layout/types.ts:26](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-renderer/src/layout/types.ts#L26)

***

### priority

> `readonly` **priority**: `number`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/graph-renderer/src/layout/types.ts:28](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-renderer/src/layout/types.ts#L28)

***

### requires?

> `readonly` `optional` **requires?**: readonly `string`[]

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/graph-renderer/src/layout/types.ts:30](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-renderer/src/layout/types.ts#L30)

***

### scope

> `readonly` **scope**: `"global"` \| `"container"` \| `"edge"`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/graph-renderer/src/layout/types.ts:29](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-renderer/src/layout/types.ts#L29)

## Methods

### apply()

> **apply**(`nodes`, `edges`, `facts`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/graph-renderer/src/layout/types.ts:33](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-renderer/src/layout/types.ts#L33)

#### Parameters

##### nodes

[`LayoutNode`](LayoutNode.md)[]

##### edges

[`LayoutEdge`](LayoutEdge.md)[]

##### facts

[`FactBase`](FactBase.md)

#### Returns

`void`

***

### precondition()

> **precondition**(`facts`): `boolean`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/graph-renderer/src/layout/types.ts:32](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-renderer/src/layout/types.ts#L32)

#### Parameters

##### facts

[`FactBase`](FactBase.md)

#### Returns

`boolean`
