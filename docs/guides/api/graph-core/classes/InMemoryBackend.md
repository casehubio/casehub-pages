[**@casehubio/graph-core**](../README.md)

***

[@casehubio/graph-core](../README.md) / InMemoryBackend

# Class: InMemoryBackend

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/graph-core/src/persistence.ts:26](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-core/src/persistence.ts#L26)

## Implements

- [`PersistenceBackend`](../interfaces/PersistenceBackend.md)

## Constructors

### Constructor

> **new InMemoryBackend**(): `InMemoryBackend`

#### Returns

`InMemoryBackend`

## Methods

### read()

> **read**(`uri`): `Promise`\<[`ReadResult`](../type-aliases/ReadResult.md)\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/graph-core/src/persistence.ts:29](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-core/src/persistence.ts#L29)

#### Parameters

##### uri

`string`

#### Returns

`Promise`\<[`ReadResult`](../type-aliases/ReadResult.md)\>

#### Implementation of

[`PersistenceBackend`](../interfaces/PersistenceBackend.md).[`read`](../interfaces/PersistenceBackend.md#read)

***

### write()

> **write**(`uri`, `yaml`, `expectedVersion`): `Promise`\<[`WriteResult`](../type-aliases/WriteResult.md)\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/graph-core/src/persistence.ts:37](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-core/src/persistence.ts#L37)

#### Parameters

##### uri

`string`

##### yaml

`string`

##### expectedVersion

`string`

#### Returns

`Promise`\<[`WriteResult`](../type-aliases/WriteResult.md)\>

#### Implementation of

[`PersistenceBackend`](../interfaces/PersistenceBackend.md).[`write`](../interfaces/PersistenceBackend.md#write)
