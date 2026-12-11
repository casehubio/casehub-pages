[**@casehubio/pages-data**](../README.md)

***

[@casehubio/pages-data](../README.md) / EventConnectionOptions

# Interface: EventConnectionOptions

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/sources/event-connection.ts:11](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/sources/event-connection.ts#L11)

## Properties

### batchEvents?

> `readonly` `optional` **batchEvents?**: `boolean`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/sources/event-connection.ts:13](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/sources/event-connection.ts#L13)

***

### config?

> `readonly` `optional` **config?**: [`PushSourceConfig`](PushSourceConfig.md)

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/sources/event-connection.ts:12](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/sources/event-connection.ts#L12)

***

### cursorStorage?

> `readonly` `optional` **cursorStorage?**: `Storage`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/sources/event-connection.ts:14](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/sources/event-connection.ts#L14)

***

### onStatusChange?

> `readonly` `optional` **onStatusChange?**: (`status`, `detail?`) => `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/sources/event-connection.ts:15](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/sources/event-connection.ts#L15)

#### Parameters

##### status

[`ConnectionStatus`](../type-aliases/ConnectionStatus.md)

##### detail?

`StatusChangeDetail`

#### Returns

`void`
