[**@casehubio/pages-runtime**](../README.md)

***

[@casehubio/pages-runtime](../README.md) / LiveSite

# Interface: LiveSite

Defined in: [pages-runtime/src/site.ts:129](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/site.ts#L129)

## Extends

- `Site`

## Properties

### layout

> `readonly` **layout**: `LayoutState`

Defined in: [pages-runtime/src/site.ts:133](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/site.ts#L133)

***

### root

> `readonly` **root**: `Component`

Defined in: pages-ui/dist/model/page-types.d.ts:29

#### Inherited from

`Site.root`

***

### state

> `readonly` **state**: `ViewState`

Defined in: pages-ui/dist/model/page-types.d.ts:32

#### Inherited from

`Site.state`

## Methods

### activateDockPanel()

> **activateDockPanel**(`key`): `boolean`

Defined in: [pages-runtime/src/site.ts:134](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/site.ts#L134)

#### Parameters

##### key

`string`

#### Returns

`boolean`

***

### dataset()

> **dataset**(`id`, `fromPage?`): `ExternalDataSetDef` \| `null`

Defined in: pages-ui/dist/model/page-types.d.ts:31

#### Parameters

##### id

`DataSetId`

##### fromPage?

`string`

#### Returns

`ExternalDataSetDef` \| `null`

#### Inherited from

`Site.dataset`

***

### dispose()

> **dispose**(): `void`

Defined in: [pages-runtime/src/site.ts:132](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/site.ts#L132)

#### Returns

`void`

***

### navigate()

> **navigate**(`path`): `void`

Defined in: [pages-runtime/src/site.ts:130](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/site.ts#L130)

#### Parameters

##### path

`string`

#### Returns

`void`

***

### page()

> **page**(`path`): `Component`\<`string`, `Record`\<`string`, `unknown`\>\> \| `null`

Defined in: pages-ui/dist/model/page-types.d.ts:30

#### Parameters

##### path

`string`

#### Returns

`Component`\<`string`, `Record`\<`string`, `unknown`\>\> \| `null`

#### Inherited from

`Site.page`

***

### setTheme()

> **setTheme**(`mode`): `void`

Defined in: [pages-runtime/src/site.ts:131](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/site.ts#L131)

#### Parameters

##### mode

`"light"` \| `"dark"`

#### Returns

`void`
