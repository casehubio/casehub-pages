[**@casehubio/pages-document**](../README.md)

***

[@casehubio/pages-document](../README.md) / GridItemNode

# Class: GridItemNode

Defined in: [page-document.ts:934](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L934)

## Constructors

### Constructor

> **new GridItemNode**(`_doc`, `path`): `GridItemNode`

Defined in: [page-document.ts:935](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L935)

#### Parameters

##### \_doc

[`PageDocument`](PageDocument.md)

##### path

readonly (`string` \| `number`)[]

#### Returns

`GridItemNode`

## Properties

### path

> `readonly` **path**: readonly (`string` \| `number`)[]

Defined in: [page-document.ts:937](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L937)

## Accessors

### type

#### Get Signature

> **get** **type**(): `string` \| `undefined`

Defined in: [page-document.ts:997](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L997)

##### Returns

`string` \| `undefined`

## Methods

### duplicate()

> **duplicate**(): `void`

Defined in: [page-document.ts:1040](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L1040)

#### Returns

`void`

***

### getComponent()

> **getComponent**(): [`ComponentNode`](ComponentNode.md) \| `undefined`

Defined in: [page-document.ts:985](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L985)

#### Returns

[`ComponentNode`](ComponentNode.md) \| `undefined`

***

### getPlacement()

> **getPlacement**(): `GridPlacement`

Defined in: [page-document.ts:940](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L940)

#### Returns

`GridPlacement`

***

### getProperties()

> **getProperties**(): `Record`\<`string`, `unknown`\>

Defined in: [page-document.ts:999](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L999)

#### Returns

`Record`\<`string`, `unknown`\>

***

### moveToIndex()

> **moveToIndex**(`newIndex`): `void`

Defined in: [page-document.ts:1027](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L1027)

#### Parameters

##### newIndex

`number`

#### Returns

`void`

***

### setComponent()

> **setComponent**(`type`, `props?`): [`ComponentNode`](ComponentNode.md)

Defined in: [page-document.ts:1003](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L1003)

#### Parameters

##### type

`string`

##### props?

`Record`\<`string`, `unknown`\>

#### Returns

[`ComponentNode`](ComponentNode.md)

***

### setPlacement()

> **setPlacement**(`p`): `void`

Defined in: [page-document.ts:965](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L965)

#### Parameters

##### p

`GridPlacement`

#### Returns

`void`

***

### setProperty()

> **setProperty**(`key`, `value`): `void`

Defined in: [page-document.ts:1023](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L1023)

#### Parameters

##### key

`string`

##### value

`unknown`

#### Returns

`void`
