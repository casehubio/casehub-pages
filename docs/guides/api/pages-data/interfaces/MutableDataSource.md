[**@casehubio/pages-data**](../README.md)

***

[@casehubio/pages-data](../README.md) / MutableDataSource

# Interface: MutableDataSource

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/types.ts:29](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/types.ts#L29)

## Extends

- [`DataSource`](DataSource.md)

## Methods

### connect()

> **connect**(`sink`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/types.ts:20](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/types.ts#L20)

#### Parameters

##### sink

[`DataSink`](DataSink.md)

#### Returns

`void`

#### Inherited from

[`DataSource`](DataSource.md).[`connect`](DataSource.md#connect)

***

### disconnect()

> **disconnect**(): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/types.ts:21](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/types.ts#L21)

#### Returns

`void`

#### Inherited from

[`DataSource`](DataSource.md).[`disconnect`](DataSource.md#disconnect)

***

### dispatch()

> **dispatch**(`action`): `Promise`\<`void`\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/types.ts:30](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/types.ts#L30)

#### Parameters

##### action

[`DataAction`](../type-aliases/DataAction.md)

#### Returns

`Promise`\<`void`\>
