[**@casehubio/pages-data**](../README.md)

***

[@casehubio/pages-data](../README.md) / EventStreamPool

# Interface: EventStreamPool

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/event-stream/event-stream-pool.ts:6](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/event-stream/event-stream-pool.ts#L6)

## Methods

### acquire()

> **acquire**(`url`, `config`, `batchEvents`, `topics`): `PoolHandle`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/event-stream/event-stream-pool.ts:7](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/event-stream/event-stream-pool.ts#L7)

#### Parameters

##### url

`string`

##### config

[`PushSourceConfig`](PushSourceConfig.md) \| `undefined`

##### batchEvents

`boolean`

##### topics

readonly `string`[]

#### Returns

`PoolHandle`
