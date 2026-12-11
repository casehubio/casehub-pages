[**@casehubio/pages-runtime**](../README.md)

***

[@casehubio/pages-runtime](../README.md) / DynamicPageLoader

# Class: DynamicPageLoader

Defined in: [pages-runtime/src/dynamic-page-loader.ts:12](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/dynamic-page-loader.ts#L12)

## Constructors

### Constructor

> **new DynamicPageLoader**(`client`, `globalDefaults?`, `options?`): `DynamicPageLoader`

Defined in: [pages-runtime/src/dynamic-page-loader.ts:18](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/dynamic-page-loader.ts#L18)

#### Parameters

##### client

[`PageApiClient`](PageApiClient.md)

##### globalDefaults?

`Record`\<`string`, `unknown`\>

##### options?

[`DynamicPageLoaderOptions`](../interfaces/DynamicPageLoaderOptions.md)

#### Returns

`DynamicPageLoader`

## Methods

### fetchIndex()

> **fetchIndex**(): `Promise`\<[`PageMetadata`](../interfaces/PageMetadata.md)[]\>

Defined in: [pages-runtime/src/dynamic-page-loader.ts:24](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/dynamic-page-loader.ts#L24)

#### Returns

`Promise`\<[`PageMetadata`](../interfaces/PageMetadata.md)[]\>

***

### fetchPage()

> **fetchPage**(`name`): `Promise`\<`Component`\<`string`, `Record`\<`string`, `unknown`\>\>\>

Defined in: [pages-runtime/src/dynamic-page-loader.ts:30](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/dynamic-page-loader.ts#L30)

#### Parameters

##### name

`string`

#### Returns

`Promise`\<`Component`\<`string`, `Record`\<`string`, `unknown`\>\>\>

***

### invalidate()

> **invalidate**(`name`): `void`

Defined in: [pages-runtime/src/dynamic-page-loader.ts:41](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/dynamic-page-loader.ts#L41)

#### Parameters

##### name

`string`

#### Returns

`void`

***

### invalidateAll()

> **invalidateAll**(): `void`

Defined in: [pages-runtime/src/dynamic-page-loader.ts:45](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/dynamic-page-loader.ts#L45)

#### Returns

`void`
