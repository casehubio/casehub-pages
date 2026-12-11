[**@casehubio/graph-work-registry**](../README.md)

***

[@casehubio/graph-work-registry](../README.md) / CategoryIndex

# Class: CategoryIndex

Defined in: [category-index.ts:3](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-work-registry/src/category-index.ts#L3)

## Constructors

### Constructor

> **new CategoryIndex**(): `CategoryIndex`

#### Returns

`CategoryIndex`

## Methods

### all()

> **all**(): readonly [`WorkStencilCategory`](../interfaces/WorkStencilCategory.md)[]

Defined in: [category-index.ts:56](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-work-registry/src/category-index.ts#L56)

#### Returns

readonly [`WorkStencilCategory`](../interfaces/WorkStencilCategory.md)[]

***

### allStencils()

> **allStencils**(): readonly [`WorkStencil`](../interfaces/WorkStencil.md)[]

Defined in: [category-index.ts:60](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-work-registry/src/category-index.ts#L60)

#### Returns

readonly [`WorkStencil`](../interfaces/WorkStencil.md)[]

***

### byCategory()

> **byCategory**(`path`): [`WorkStencilCategory`](../interfaces/WorkStencilCategory.md) \| `undefined`

Defined in: [category-index.ts:41](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-work-registry/src/category-index.ts#L41)

#### Parameters

##### path

`string`

#### Returns

[`WorkStencilCategory`](../interfaces/WorkStencilCategory.md) \| `undefined`

***

### rebuild()

> **rebuild**(`stencils`): `void`

Defined in: [category-index.ts:11](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-work-registry/src/category-index.ts#L11)

#### Parameters

##### stencils

readonly [`WorkStencil`](../interfaces/WorkStencil.md)[]

#### Returns

`void`

***

### search()

> **search**(`query`): readonly [`WorkStencil`](../interfaces/WorkStencil.md)[]

Defined in: [category-index.ts:46](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-work-registry/src/category-index.ts#L46)

#### Parameters

##### query

`string`

#### Returns

readonly [`WorkStencil`](../interfaces/WorkStencil.md)[]
