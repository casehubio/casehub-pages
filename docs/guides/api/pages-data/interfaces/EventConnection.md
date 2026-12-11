[**@casehubio/pages-data**](../README.md)

***

[@casehubio/pages-data](../README.md) / EventConnection

# Interface: EventConnection

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/sources/event-connection.ts:23](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/sources/event-connection.ts#L23)

## Properties

### connected

> `readonly` **connected**: `boolean`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/sources/event-connection.ts:28](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/sources/event-connection.ts#L28)

***

### status

> `readonly` **status**: [`ConnectionStatus`](../type-aliases/ConnectionStatus.md)

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/sources/event-connection.ts:29](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/sources/event-connection.ts#L29)

## Methods

### close()

> **close**(): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/sources/event-connection.ts:27](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/sources/event-connection.ts#L27)

#### Returns

`void`

***

### listen()

> **listen**(`topics`): `Promise`\<[`ListenAck`](ListenAck.md)\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/sources/event-connection.ts:25](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/sources/event-connection.ts#L25)

#### Parameters

##### topics

`string`[]

#### Returns

`Promise`\<[`ListenAck`](ListenAck.md)\>

***

### send()

> **send**(`message`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/sources/event-connection.ts:24](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/sources/event-connection.ts#L24)

#### Parameters

##### message

`object`

#### Returns

`void`

***

### unlisten()

> **unlisten**(`topics`): `Promise`\<`void`\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/sources/event-connection.ts:26](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/sources/event-connection.ts#L26)

#### Parameters

##### topics

`string`[]

#### Returns

`Promise`\<`void`\>
