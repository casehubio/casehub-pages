[**@casehubio/pages-data**](../README.md)

***

[@casehubio/pages-data](../README.md) / InlineProvider

# Class: InlineProvider

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/providers/inline.ts:3](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/providers/inline.ts#L3)

## Implements

- [`DataProvider`](../interfaces/DataProvider.md)

## Constructors

### Constructor

> **new InlineProvider**(`content`): `InlineProvider`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/providers/inline.ts:4](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/providers/inline.ts#L4)

#### Parameters

##### content

`string`

#### Returns

`InlineProvider`

## Methods

### fetch()

> **fetch**(`_request`): `Promise`\<[`FetchResult`](../interfaces/FetchResult.md)\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/providers/inline.ts:6](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/providers/inline.ts#L6)

#### Parameters

##### \_request

[`DataRequest`](../interfaces/DataRequest.md)

#### Returns

`Promise`\<[`FetchResult`](../interfaces/FetchResult.md)\>

#### Implementation of

[`DataProvider`](../interfaces/DataProvider.md).[`fetch`](../interfaces/DataProvider.md#fetch)
