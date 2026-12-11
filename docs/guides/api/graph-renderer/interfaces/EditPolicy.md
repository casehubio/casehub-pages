[**@casehubio/graph-renderer**](../README.md)

***

[@casehubio/graph-renderer](../README.md) / EditPolicy

# Interface: EditPolicy

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/graph-renderer/src/editing/types.ts:20](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-renderer/src/editing/types.ts#L20)

## Methods

### canConnect()

> **canConnect**(`source`, `target`, `model`, `edgeType?`): `boolean`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/graph-renderer/src/editing/types.ts:21](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-renderer/src/editing/types.ts#L21)

#### Parameters

##### source

`GraphNode`

##### target

`GraphNode`

##### model

`GraphModel`

##### edgeType?

`string`

#### Returns

`boolean`

***

### canDelete()

> **canDelete**(`node`, `model`): `boolean`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/graph-renderer/src/editing/types.ts:24](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-renderer/src/editing/types.ts#L24)

#### Parameters

##### node

`GraphNode`

##### model

`GraphModel`

#### Returns

`boolean`

***

### canSpliceOntoEdge()?

> `optional` **canSpliceOntoEdge**(`edge`, `node`, `model`): `boolean`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/graph-renderer/src/editing/types.ts:26](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-renderer/src/editing/types.ts#L26)

#### Parameters

##### edge

`GraphEdge`

##### node

`GraphNode`

##### model

`GraphModel`

#### Returns

`boolean`

***

### getAddPlacement()?

> `optional` **getAddPlacement**(`nodeType`, `model`): [`AddPlacement`](../type-aliases/AddPlacement.md)

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/graph-renderer/src/editing/types.ts:27](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-renderer/src/editing/types.ts#L27)

#### Parameters

##### nodeType

`string`

##### model

`GraphModel`

#### Returns

[`AddPlacement`](../type-aliases/AddPlacement.md)

***

### getCreatableTypes()

> **getCreatableTypes**(`nearNode`, `model`): [`StencilTypeInfo`](../type-aliases/StencilTypeInfo.md)[]

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/graph-renderer/src/editing/types.ts:23](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-renderer/src/editing/types.ts#L23)

#### Parameters

##### nearNode

`GraphNode` \| `null`

##### model

`GraphModel`

#### Returns

[`StencilTypeInfo`](../type-aliases/StencilTypeInfo.md)[]

***

### getDeleteStrategy()

> **getDeleteStrategy**(`node`, `model`, `deletionSet?`): [`DeleteStrategy`](../type-aliases/DeleteStrategy.md)

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/graph-renderer/src/editing/types.ts:25](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-renderer/src/editing/types.ts#L25)

#### Parameters

##### node

`GraphNode`

##### model

`GraphModel`

##### deletionSet?

`ReadonlySet`\<`string`\>

#### Returns

[`DeleteStrategy`](../type-aliases/DeleteStrategy.md)

***

### getInsertableTypes()

> **getInsertableTypes**(`edge`, `model`): [`StencilTypeInfo`](../type-aliases/StencilTypeInfo.md)[]

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/graph-renderer/src/editing/types.ts:22](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-renderer/src/editing/types.ts#L22)

#### Parameters

##### edge

`GraphEdge`

##### model

`GraphModel`

#### Returns

[`StencilTypeInfo`](../type-aliases/StencilTypeInfo.md)[]
