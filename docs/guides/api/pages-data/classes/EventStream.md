[**@casehubio/pages-data**](../README.md)

***

[@casehubio/pages-data](../README.md) / EventStream

# Class: EventStream\<T\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/event-stream/event-stream.ts:19](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/event-stream/event-stream.ts#L19)

## Type Parameters

### T

`T` = `unknown`

## Constructors

### Constructor

> **new EventStream**\<`T`\>(`url`, `topics`, `options?`): `EventStream`\<`T`\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/event-stream/event-stream.ts:37](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/event-stream/event-stream.ts#L37)

#### Parameters

##### url

`string`

##### topics

`string` \| `string`[]

##### options?

[`EventStreamOptions`](../interfaces/EventStreamOptions.md)\<`T`\>

#### Returns

`EventStream`\<`T`\>

## Accessors

### all

#### Get Signature

> **get** **all**(): readonly `T`[]

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/event-stream/event-stream.ts:58](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/event-stream/event-stream.ts#L58)

##### Returns

readonly `T`[]

***

### latest

#### Get Signature

> **get** **latest**(): `T` \| `undefined`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/event-stream/event-stream.ts:54](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/event-stream/event-stream.ts#L54)

##### Returns

`T` \| `undefined`

***

### status

#### Get Signature

> **get** **status**(): [`ConnectionStatus`](../type-aliases/ConnectionStatus.md)

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/event-stream/event-stream.ts:62](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/event-stream/event-stream.ts#L62)

##### Returns

[`ConnectionStatus`](../type-aliases/ConnectionStatus.md)

## Methods

### connect()

> **connect**(): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/event-stream/event-stream.ts:66](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/event-stream/event-stream.ts#L66)

#### Returns

`void`

***

### disconnect()

> **disconnect**(): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/event-stream/event-stream.ts:141](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/event-stream/event-stream.ts#L141)

#### Returns

`void`
