[**@casehubio/pages-data**](../README.md)

***

[@casehubio/pages-data](../README.md) / WsTriggerPool

# Class: WsTriggerPool

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/sources/ws-trigger-pool.ts:20](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/sources/ws-trigger-pool.ts#L20)

## Constructors

### Constructor

> **new WsTriggerPool**(`wsImpl?`): `WsTriggerPool`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/sources/ws-trigger-pool.ts:24](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/sources/ws-trigger-pool.ts#L24)

#### Parameters

##### wsImpl?

\{new (`url`, `protocols?`): `WebSocket`; `CLOSED`: `3`; `CLOSING`: `2`; `CONNECTING`: `0`; `OPEN`: `1`; `prototype`: `WebSocket`; \}

###### CLOSED

`3`

###### CLOSING

`2`

###### CONNECTING

`0`

###### OPEN

`1`

###### prototype

`WebSocket`

#### Returns

`WsTriggerPool`

## Methods

### disconnectAll()

> **disconnectAll**(): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/sources/ws-trigger-pool.ts:46](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/sources/ws-trigger-pool.ts#L46)

#### Returns

`void`

***

### subscribe()

> **subscribe**(`url`, `handler`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/sources/ws-trigger-pool.ts:28](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/sources/ws-trigger-pool.ts#L28)

#### Parameters

##### url

`string`

##### handler

[`WsTriggerHandler`](../type-aliases/WsTriggerHandler.md)

#### Returns

`void`

***

### unsubscribe()

> **unsubscribe**(`url`, `handler`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/sources/ws-trigger-pool.ts:37](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/sources/ws-trigger-pool.ts#L37)

#### Parameters

##### url

`string`

##### handler

[`WsTriggerHandler`](../type-aliases/WsTriggerHandler.md)

#### Returns

`void`
