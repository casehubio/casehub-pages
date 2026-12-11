[**@casehubio/pages-runtime**](../README.md)

***

[@casehubio/pages-runtime](../README.md) / PageApiClient

# Class: PageApiClient

Defined in: [pages-runtime/src/page-api.ts:15](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/page-api.ts#L15)

## Constructors

### Constructor

> **new PageApiClient**(`appId`, `fetchFn?`, `baseUrl?`, `tokenFn?`): `PageApiClient`

Defined in: [pages-runtime/src/page-api.ts:21](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/page-api.ts#L21)

#### Parameters

##### appId

`string`

##### fetchFn?

\{(`input`, `init?`): `Promise`\<`Response`\>; (`input`, `init?`): `Promise`\<`Response`\>; \}

##### baseUrl?

`string`

##### tokenFn?

() => `string` \| `undefined`

#### Returns

`PageApiClient`

## Methods

### create()

> **create**(`page`): `Promise`\<[`PageDocument`](../interfaces/PageDocument.md)\>

Defined in: [pages-runtime/src/page-api.ts:45](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/page-api.ts#L45)

#### Parameters

##### page

###### description?

`string`

###### icon?

`string`

###### labels?

`string`[]

###### name

`string`

###### order?

`number`

###### yaml

`string`

#### Returns

`Promise`\<[`PageDocument`](../interfaces/PageDocument.md)\>

***

### delete()

> **delete**(`name`): `Promise`\<`void`\>

Defined in: [pages-runtime/src/page-api.ts:67](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/page-api.ts#L67)

#### Parameters

##### name

`string`

#### Returns

`Promise`\<`void`\>

***

### get()

> **get**(`name`): `Promise`\<[`PageDocument`](../interfaces/PageDocument.md)\>

Defined in: [pages-runtime/src/page-api.ts:37](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/page-api.ts#L37)

#### Parameters

##### name

`string`

#### Returns

`Promise`\<[`PageDocument`](../interfaces/PageDocument.md)\>

***

### list()

> **list**(`labelFilter?`): `Promise`\<[`PageMetadata`](../interfaces/PageMetadata.md)[]\>

Defined in: [pages-runtime/src/page-api.ts:28](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/page-api.ts#L28)

#### Parameters

##### labelFilter?

`string`

#### Returns

`Promise`\<[`PageMetadata`](../interfaces/PageMetadata.md)[]\>

***

### update()

> **update**(`name`, `changes`, `etag?`): `Promise`\<[`PageDocument`](../interfaces/PageDocument.md)\>

Defined in: [pages-runtime/src/page-api.ts:55](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/page-api.ts#L55)

#### Parameters

##### name

`string`

##### changes

`Partial`\<[`PageDocument`](../interfaces/PageDocument.md)\>

##### etag?

`string`

#### Returns

`Promise`\<[`PageDocument`](../interfaces/PageDocument.md)\>
