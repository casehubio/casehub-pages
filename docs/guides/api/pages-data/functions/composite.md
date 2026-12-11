[**@casehubio/pages-data**](../README.md)

***

[@casehubio/pages-data](../README.md) / composite

# Function: composite()

> **composite**(`initial`, `live`): [`DataSource`](../interfaces/DataSource.md)

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/sources/composite-source.ts:13](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/sources/composite-source.ts#L13)

Combines an initial source (typically REST) with a live source (typically SSE
or WebSocket). On connect, the initial source is connected first. After it
emits its first `snapshot` event, the composite forwards that snapshot to the
outer sink, disconnects the initial source, and connects the live source.

Non-snapshot events from the initial source are silently ignored — only the
first snapshot triggers the handoff. If the initial source errors, the live
source is never connected and the error is forwarded to the outer sink.

## Parameters

### initial

[`DataSource`](../interfaces/DataSource.md)

### live

[`DataSource`](../interfaces/DataSource.md)

## Returns

[`DataSource`](../interfaces/DataSource.md)
