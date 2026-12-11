[**@casehubio/pages-data**](../README.md)

***

[@casehubio/pages-data](../README.md) / ServerQueryClient

# Class: ServerQueryClient

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/providers/server-query.ts:31](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/providers/server-query.ts#L31)

## Constructors

### Constructor

> **new ServerQueryClient**(`endpoint`, `fetchFn`, `tokenFn?`): `ServerQueryClient`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/providers/server-query.ts:32](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/providers/server-query.ts#L32)

#### Parameters

##### endpoint

`string`

##### fetchFn

\{(`input`, `init?`): `Promise`\<`Response`\>; (`input`, `init?`): `Promise`\<`Response`\>; \}

##### tokenFn?

() => `string` \| `null`

#### Returns

`ServerQueryClient`

## Methods

### query()

> **query**(`lookup`): `Promise`\<\{ `dataset`: [`TypedDataSet`](../interfaces/TypedDataSet.md); `remainingOps`: [`DataSetOp`](../type-aliases/DataSetOp.md)[]; \}\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/providers/server-query.ts:38](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/providers/server-query.ts#L38)

#### Parameters

##### lookup

[`DataSetLookup`](../interfaces/DataSetLookup.md)

#### Returns

`Promise`\<\{ `dataset`: [`TypedDataSet`](../interfaces/TypedDataSet.md); `remainingOps`: [`DataSetOp`](../type-aliases/DataSetOp.md)[]; \}\>
