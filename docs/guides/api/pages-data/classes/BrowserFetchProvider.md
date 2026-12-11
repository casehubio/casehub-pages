[**@casehubio/pages-data**](../README.md)

***

[@casehubio/pages-data](../README.md) / BrowserFetchProvider

# Class: BrowserFetchProvider

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/providers/browser-fetch.ts:3](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/providers/browser-fetch.ts#L3)

## Implements

- [`DataProvider`](../interfaces/DataProvider.md)

## Constructors

### Constructor

> **new BrowserFetchProvider**(`fetchFn?`, `baseUrl?`): `BrowserFetchProvider`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/providers/browser-fetch.ts:7](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/providers/browser-fetch.ts#L7)

#### Parameters

##### fetchFn?

\{(`input`, `init?`): `Promise`\<`Response`\>; (`input`, `init?`): `Promise`\<`Response`\>; \}

##### baseUrl?

`string`

#### Returns

`BrowserFetchProvider`

## Methods

### fetch()

> **fetch**(`request`): `Promise`\<[`FetchResult`](../interfaces/FetchResult.md)\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/providers/browser-fetch.ts:12](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/providers/browser-fetch.ts#L12)

#### Parameters

##### request

[`DataRequest`](../interfaces/DataRequest.md)

#### Returns

`Promise`\<[`FetchResult`](../interfaces/FetchResult.md)\>

#### Implementation of

[`DataProvider`](../interfaces/DataProvider.md).[`fetch`](../interfaces/DataProvider.md#fetch)
