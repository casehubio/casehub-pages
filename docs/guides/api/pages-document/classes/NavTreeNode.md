[**@casehubio/pages-document**](../README.md)

***

[@casehubio/pages-document](../README.md) / NavTreeNode

# Class: NavTreeNode

Defined in: [page-document.ts:870](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L870)

## Constructors

### Constructor

> **new NavTreeNode**(`_doc`, `path`): `NavTreeNode`

Defined in: [page-document.ts:871](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L871)

#### Parameters

##### \_doc

[`PageDocument`](PageDocument.md)

##### path

readonly (`string` \| `number`)[]

#### Returns

`NavTreeNode`

## Properties

### path

> `readonly` **path**: readonly (`string` \| `number`)[]

Defined in: [page-document.ts:873](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L873)

## Accessors

### children

#### Get Signature

> **get** **children**(): `NavTreeNode`[]

Defined in: [page-document.ts:891](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L891)

##### Returns

`NavTreeNode`[]

***

### id

#### Get Signature

> **get** **id**(): `string` \| `undefined`

Defined in: [page-document.ts:881](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L881)

##### Returns

`string` \| `undefined`

***

### page

#### Get Signature

> **get** **page**(): `string` \| `undefined`

Defined in: [page-document.ts:886](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L886)

##### Returns

`string` \| `undefined`

***

### type

#### Get Signature

> **get** **type**(): `string` \| `undefined`

Defined in: [page-document.ts:876](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L876)

##### Returns

`string` \| `undefined`

## Methods

### addChild()

> **addChild**(`item`): `NavTreeNode`

Defined in: [page-document.ts:910](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L910)

#### Parameters

##### item

###### id?

`string`

###### page?

`string`

###### type?

`"GROUP"` \| `"ITEM"`

#### Returns

`NavTreeNode`

***

### removeChild()

> **removeChild**(`index`): `void`

Defined in: [page-document.ts:926](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L926)

#### Parameters

##### index

`number`

#### Returns

`void`

***

### setId()

> **setId**(`id`): `void`

Defined in: [page-document.ts:904](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L904)

#### Parameters

##### id

`string`

#### Returns

`void`

***

### setPage()

> **setPage**(`page`): `void`

Defined in: [page-document.ts:898](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L898)

#### Parameters

##### page

`string`

#### Returns

`void`
