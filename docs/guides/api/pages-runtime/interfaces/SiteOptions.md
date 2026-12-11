[**@casehubio/pages-runtime**](../README.md)

***

[@casehubio/pages-runtime](../README.md) / SiteOptions

# Interface: SiteOptions

Defined in: [pages-runtime/src/site.ts:137](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/site.ts#L137)

## Properties

### adapters?

> `readonly` `optional` **adapters?**: `Readonly`\<`Record`\<`string`, `SaveAdapter`\>\>

Defined in: [pages-runtime/src/site.ts:142](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/site.ts#L142)

***

### appId?

> `readonly` `optional` **appId?**: `string`

Defined in: [pages-runtime/src/site.ts:152](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/site.ts#L152)

***

### baseUrl?

> `readonly` `optional` **baseUrl?**: `string`

Defined in: [pages-runtime/src/site.ts:140](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/site.ts#L140)

***

### devAuth?

> `readonly` `optional` **devAuth?**: [`DevAuthConfig`](DevAuthConfig.md)

Defined in: [pages-runtime/src/site.ts:147](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/site.ts#L147)

***

### editMode?

> `readonly` `optional` **editMode?**: `boolean`

Defined in: [pages-runtime/src/site.ts:150](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/site.ts#L150)

***

### fetch?

> `readonly` `optional` **fetch?**: \{(`input`, `init?`): `Promise`\<`Response`\>; (`input`, `init?`): `Promise`\<`Response`\>; \}

Defined in: [pages-runtime/src/site.ts:139](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/site.ts#L139)

#### Call Signature

> (`input`, `init?`): `Promise`\<`Response`\>

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Window/fetch)

##### Parameters

###### input

`RequestInfo` \| `URL`

###### init?

`RequestInit`

##### Returns

`Promise`\<`Response`\>

#### Call Signature

> (`input`, `init?`): `Promise`\<`Response`\>

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Window/fetch)

##### Parameters

###### input

`string` \| `Request` \| `URL`

###### init?

`RequestInit`

##### Returns

`Promise`\<`Response`\>

***

### layout?

> `readonly` `optional` **layout?**: `LayoutState`

Defined in: [pages-runtime/src/site.ts:143](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/site.ts#L143)

***

### layoutKey?

> `readonly` `optional` **layoutKey?**: `string`

Defined in: [pages-runtime/src/site.ts:145](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/site.ts#L145)

***

### layoutSaveDelayMs?

> `readonly` `optional` **layoutSaveDelayMs?**: `number`

Defined in: [pages-runtime/src/site.ts:146](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/site.ts#L146)

***

### layoutStore?

> `readonly` `optional` **layoutStore?**: [`LayoutStore`](LayoutStore.md)

Defined in: [pages-runtime/src/site.ts:144](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/site.ts#L144)

***

### onYamlChange?

> `readonly` `optional` **onYamlChange?**: (`yaml`) => `void`

Defined in: [pages-runtime/src/site.ts:151](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/site.ts#L151)

#### Parameters

##### yaml

`string`

#### Returns

`void`

***

### permissions?

> `readonly` `optional` **permissions?**: `PermissionContext`

Defined in: [pages-runtime/src/site.ts:138](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/site.ts#L138)

***

### providerConfig?

> `readonly` `optional` **providerConfig?**: `DataProviderConfig`

Defined in: [pages-runtime/src/site.ts:141](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/site.ts#L141)

***

### themeName?

> `readonly` `optional` **themeName?**: `string`

Defined in: [pages-runtime/src/site.ts:148](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/site.ts#L148)

***

### zoneEngine?

> `readonly` `optional` **zoneEngine?**: [`ZoneLayoutEngine`](ZoneLayoutEngine.md)

Defined in: [pages-runtime/src/site.ts:149](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/site.ts#L149)
