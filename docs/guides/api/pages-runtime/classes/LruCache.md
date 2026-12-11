[**@casehubio/pages-runtime**](../README.md)

***

[@casehubio/pages-runtime](../README.md) / LruCache

# Class: LruCache\<K, V\>

Defined in: [pages-runtime/src/lru-cache.ts:10](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/lru-cache.ts#L10)

## Type Parameters

### K

`K`

### V

`V`

## Constructors

### Constructor

> **new LruCache**\<`K`, `V`\>(`maxSize`, `options?`): `LruCache`\<`K`, `V`\>

Defined in: [pages-runtime/src/lru-cache.ts:15](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/lru-cache.ts#L15)

#### Parameters

##### maxSize

`number`

##### options?

[`LruCacheOptions`](../interfaces/LruCacheOptions.md)

#### Returns

`LruCache`\<`K`, `V`\>

## Accessors

### size

#### Get Signature

> **get** **size**(): `number`

Defined in: [pages-runtime/src/lru-cache.ts:21](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/lru-cache.ts#L21)

##### Returns

`number`

## Methods

### clear()

> **clear**(): `void`

Defined in: [pages-runtime/src/lru-cache.ts:60](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/lru-cache.ts#L60)

#### Returns

`void`

***

### delete()

> **delete**(`key`): `void`

Defined in: [pages-runtime/src/lru-cache.ts:56](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/lru-cache.ts#L56)

#### Parameters

##### key

`K`

#### Returns

`void`

***

### get()

> **get**(`key`): `V` \| `undefined`

Defined in: [pages-runtime/src/lru-cache.ts:25](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/lru-cache.ts#L25)

#### Parameters

##### key

`K`

#### Returns

`V` \| `undefined`

***

### has()

> **has**(`key`): `boolean`

Defined in: [pages-runtime/src/lru-cache.ts:37](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/lru-cache.ts#L37)

#### Parameters

##### key

`K`

#### Returns

`boolean`

***

### set()

> **set**(`key`, `value`): `void`

Defined in: [pages-runtime/src/lru-cache.ts:47](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/lru-cache.ts#L47)

#### Parameters

##### key

`K`

##### value

`V`

#### Returns

`void`
