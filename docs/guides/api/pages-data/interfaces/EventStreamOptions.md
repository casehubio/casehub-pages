[**@casehubio/pages-data**](../README.md)

***

[@casehubio/pages-data](../README.md) / EventStreamOptions

# Interface: EventStreamOptions\<T\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/event-stream/event-stream.ts:8](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/event-stream/event-stream.ts#L8)

## Type Parameters

### T

`T` = `unknown`

## Properties

### batchEvents?

> `optional` **batchEvents?**: `boolean`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/event-stream/event-stream.ts:12](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/event-stream/event-stream.ts#L12)

***

### config?

> `optional` **config?**: [`PushSourceConfig`](PushSourceConfig.md)

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/event-stream/event-stream.ts:9](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/event-stream/event-stream.ts#L9)

***

### maxBuffer?

> `optional` **maxBuffer?**: `number`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/event-stream/event-stream.ts:10](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/event-stream/event-stream.ts#L10)

***

### onChange?

> `optional` **onChange?**: () => `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/event-stream/event-stream.ts:15](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/event-stream/event-stream.ts#L15)

#### Returns

`void`

***

### onReconnect?

> `optional` **onReconnect?**: (`gaps`) => `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/event-stream/event-stream.ts:16](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/event-stream/event-stream.ts#L16)

#### Parameters

##### gaps

`string`[]

#### Returns

`void`

***

### parse?

> `optional` **parse?**: (`raw`) => `T`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/event-stream/event-stream.ts:13](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/event-stream/event-stream.ts#L13)

#### Parameters

##### raw

`unknown`

#### Returns

`T`

***

### pool?

> `optional` **pool?**: [`EventStreamPool`](EventStreamPool.md)

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/event-stream/event-stream.ts:14](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/event-stream/event-stream.ts#L14)

***

### shared?

> `optional` **shared?**: `boolean`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/event-stream/event-stream.ts:11](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/event-stream/event-stream.ts#L11)
