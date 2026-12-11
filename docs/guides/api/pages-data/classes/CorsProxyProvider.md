[**@casehubio/pages-data**](../README.md)

***

[@casehubio/pages-data](../README.md) / CorsProxyProvider

# Class: CorsProxyProvider

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/providers/cors-proxy.ts:3](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/providers/cors-proxy.ts#L3)

## Implements

- [`DataProvider`](../interfaces/DataProvider.md)

## Constructors

### Constructor

> **new CorsProxyProvider**(`inner`, `proxyUrl`): `CorsProxyProvider`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/providers/cors-proxy.ts:4](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/providers/cors-proxy.ts#L4)

#### Parameters

##### inner

[`DataProvider`](../interfaces/DataProvider.md)

##### proxyUrl

`string`

#### Returns

`CorsProxyProvider`

## Methods

### fetch()

> **fetch**(`request`): `Promise`\<[`FetchResult`](../interfaces/FetchResult.md)\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/providers/cors-proxy.ts:9](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/providers/cors-proxy.ts#L9)

#### Parameters

##### request

[`DataRequest`](../interfaces/DataRequest.md)

#### Returns

`Promise`\<[`FetchResult`](../interfaces/FetchResult.md)\>

#### Implementation of

[`DataProvider`](../interfaces/DataProvider.md).[`fetch`](../interfaces/DataProvider.md#fetch)
