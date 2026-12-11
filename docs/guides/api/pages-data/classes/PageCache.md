[**@casehubio/pages-data**](../README.md)

***

[@casehubio/pages-data](../README.md) / PageCache

# Class: PageCache

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/page-cache.ts:20](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/page-cache.ts#L20)

## Constructors

### Constructor

> **new PageCache**(`maxSize`): `PageCache`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/page-cache.ts:25](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/page-cache.ts#L25)

#### Parameters

##### maxSize

`number`

#### Returns

`PageCache`

## Accessors

### size

#### Get Signature

> **get** **size**(): `number`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/page-cache.ts:58](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/page-cache.ts#L58)

##### Returns

`number`

## Methods

### clear()

> **clear**(): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/page-cache.ts:53](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/page-cache.ts#L53)

#### Returns

`void`

***

### get()

> **get**(`key`): [`CachedPage`](../interfaces/CachedPage.md) \| `undefined`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/page-cache.ts:29](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/page-cache.ts#L29)

#### Parameters

##### key

[`PageCacheKey`](../interfaces/PageCacheKey.md)

#### Returns

[`CachedPage`](../interfaces/CachedPage.md) \| `undefined`

***

### store()

> **store**(`key`, `page`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/page-cache.ts:40](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/page-cache.ts#L40)

#### Parameters

##### key

[`PageCacheKey`](../interfaces/PageCacheKey.md)

##### page

[`CachedPage`](../interfaces/CachedPage.md)

#### Returns

`void`
