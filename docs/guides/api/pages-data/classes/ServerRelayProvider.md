[**@casehubio/pages-data**](../README.md)

***

[@casehubio/pages-data](../README.md) / ServerRelayProvider

# Class: ServerRelayProvider

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/providers/server-relay.ts:3](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/providers/server-relay.ts#L3)

## Implements

- [`DataProvider`](../interfaces/DataProvider.md)

## Constructors

### Constructor

> **new ServerRelayProvider**(`endpoint`, `fetchFn`, `tokenFn?`): `ServerRelayProvider`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/providers/server-relay.ts:4](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/providers/server-relay.ts#L4)

#### Parameters

##### endpoint

`string`

##### fetchFn

\{(`input`, `init?`): `Promise`\<`Response`\>; (`input`, `init?`): `Promise`\<`Response`\>; \}

##### tokenFn?

() => `string` \| `null`

#### Returns

`ServerRelayProvider`

## Methods

### fetch()

> **fetch**(`request`): `Promise`\<[`FetchResult`](../interfaces/FetchResult.md)\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/providers/server-relay.ts:10](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/providers/server-relay.ts#L10)

#### Parameters

##### request

[`DataRequest`](../interfaces/DataRequest.md)

#### Returns

`Promise`\<[`FetchResult`](../interfaces/FetchResult.md)\>

#### Implementation of

[`DataProvider`](../interfaces/DataProvider.md).[`fetch`](../interfaces/DataProvider.md#fetch)
