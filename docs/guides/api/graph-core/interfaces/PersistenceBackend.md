[**@casehubio/graph-core**](../README.md)

***

[@casehubio/graph-core](../README.md) / PersistenceBackend

# Interface: PersistenceBackend

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/graph-core/src/persistence.ts:16](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-core/src/persistence.ts#L16)

## Methods

### read()

> **read**(`uri`): `Promise`\<[`ReadResult`](../type-aliases/ReadResult.md)\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/graph-core/src/persistence.ts:17](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-core/src/persistence.ts#L17)

#### Parameters

##### uri

`string`

#### Returns

`Promise`\<[`ReadResult`](../type-aliases/ReadResult.md)\>

***

### write()

> **write**(`uri`, `yaml`, `expectedVersion`): `Promise`\<[`WriteResult`](../type-aliases/WriteResult.md)\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/graph-core/src/persistence.ts:18](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-core/src/persistence.ts#L18)

#### Parameters

##### uri

`string`

##### yaml

`string`

##### expectedVersion

`string`

#### Returns

`Promise`\<[`WriteResult`](../type-aliases/WriteResult.md)\>
