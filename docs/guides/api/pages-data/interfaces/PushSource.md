[**@casehubio/pages-data**](../README.md)

***

[@casehubio/pages-data](../README.md) / PushSource

# Interface: PushSource

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/sources/push-source.ts:13](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/sources/push-source.ts#L13)

## Methods

### close()

> **close**(): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/sources/push-source.ts:21](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/sources/push-source.ts#L21)

#### Returns

`void`

***

### subscribe()

> **subscribe**(`dataSetId`, `def`, `listener`, `onError`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/sources/push-source.ts:14](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/sources/push-source.ts#L14)

#### Parameters

##### dataSetId

[`DataSetId`](../type-aliases/DataSetId.md)

##### def

[`ExternalDataSetDef`](ExternalDataSetDef.md)

##### listener

`DataSetEventListener`

##### onError

(`error`) => `void`

#### Returns

`void`

***

### unsubscribe()

> **unsubscribe**(`dataSetId`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/sources/push-source.ts:20](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/sources/push-source.ts#L20)

#### Parameters

##### dataSetId

[`DataSetId`](../type-aliases/DataSetId.md)

#### Returns

`void`
