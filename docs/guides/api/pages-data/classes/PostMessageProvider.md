[**@casehubio/pages-data**](../README.md)

***

[@casehubio/pages-data](../README.md) / PostMessageProvider

# Class: PostMessageProvider

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/providers/post-message.ts:3](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/providers/post-message.ts#L3)

## Implements

- [`DataProvider`](../interfaces/DataProvider.md)

## Constructors

### Constructor

> **new PostMessageProvider**(`dataSetId`, `timeoutMs?`): `PostMessageProvider`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/providers/post-message.ts:4](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/providers/post-message.ts#L4)

#### Parameters

##### dataSetId

`string`

##### timeoutMs?

`number` = `30_000`

#### Returns

`PostMessageProvider`

## Methods

### fetch()

> **fetch**(): `Promise`\<[`FetchResult`](../interfaces/FetchResult.md)\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/providers/post-message.ts:9](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/providers/post-message.ts#L9)

#### Returns

`Promise`\<[`FetchResult`](../interfaces/FetchResult.md)\>

#### Implementation of

[`DataProvider`](../interfaces/DataProvider.md).[`fetch`](../interfaces/DataProvider.md#fetch)
