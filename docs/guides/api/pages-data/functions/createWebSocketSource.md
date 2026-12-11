[**@casehubio/pages-data**](../README.md)

***

[@casehubio/pages-data](../README.md) / createWebSocketSource

# Function: createWebSocketSource()

> **createWebSocketSource**(`baseUrl`, `config?`, `WSConstructor?`): [`PushSource`](../interfaces/PushSource.md)

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/sources/websocket-source.ts:8](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/sources/websocket-source.ts#L8)

## Parameters

### baseUrl

`string`

### config?

[`PushSourceConfig`](../interfaces/PushSourceConfig.md)

### WSConstructor?

\{new (`url`, `protocols?`): `WebSocket`; `CLOSED`: `3`; `CLOSING`: `2`; `CONNECTING`: `0`; `OPEN`: `1`; `prototype`: `WebSocket`; \}

#### CLOSED

`3`

#### CLOSING

`2`

#### CONNECTING

`0`

#### OPEN

`1`

#### prototype

`WebSocket`

## Returns

[`PushSource`](../interfaces/PushSource.md)
