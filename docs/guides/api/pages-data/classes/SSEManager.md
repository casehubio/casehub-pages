[**@casehubio/pages-data**](../README.md)

***

[@casehubio/pages-data](../README.md) / SSEManager

# Class: SSEManager

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/sse/sse-manager.ts:35](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/sse/sse-manager.ts#L35)

## Constructors

### Constructor

> **new SSEManager**(): `SSEManager`

#### Returns

`SSEManager`

## Methods

### disconnectAll()

> **disconnectAll**(): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/sse/sse-manager.ts:81](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/sse/sse-manager.ts#L81)

#### Returns

`void`

***

### status()

> **status**(`url`): `"connected"` \| `"reconnecting"` \| `"disconnected"`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/sse/sse-manager.ts:77](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/sse/sse-manager.ts#L77)

#### Parameters

##### url

`string`

#### Returns

`"connected"` \| `"reconnecting"` \| `"disconnected"`

***

### subscribe()

> **subscribe**(`url`, `handler`, `options?`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/sse/sse-manager.ts:40](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/sse/sse-manager.ts#L40)

#### Parameters

##### url

`string`

##### handler

[`SSEHandler`](../type-aliases/SSEHandler.md)

##### options?

[`SSESubscribeOptions`](../interfaces/SSESubscribeOptions.md)

#### Returns

`void`

***

### unsubscribe()

> **unsubscribe**(`url`, `handler`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/sse/sse-manager.ts:62](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/sse/sse-manager.ts#L62)

#### Parameters

##### url

`string`

##### handler

[`SSEHandler`](../type-aliases/SSEHandler.md)

#### Returns

`void`
