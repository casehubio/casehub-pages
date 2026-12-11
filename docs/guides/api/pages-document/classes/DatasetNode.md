[**@casehubio/pages-document**](../README.md)

***

[@casehubio/pages-document](../README.md) / DatasetNode

# Class: DatasetNode

Defined in: [page-document.ts:790](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L790)

## Constructors

### Constructor

> **new DatasetNode**(`_doc`, `path`): `DatasetNode`

Defined in: [page-document.ts:791](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L791)

#### Parameters

##### \_doc

[`PageDocument`](PageDocument.md)

##### path

readonly (`string` \| `number`)[]

#### Returns

`DatasetNode`

## Properties

### path

> `readonly` **path**: readonly (`string` \| `number`)[]

Defined in: [page-document.ts:793](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L793)

## Accessors

### content

#### Get Signature

> **get** **content**(): `string` \| `undefined`

Defined in: [page-document.ts:810](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L810)

##### Returns

`string` \| `undefined`

***

### name

#### Get Signature

> **get** **name**(): `string` \| `undefined`

Defined in: [page-document.ts:800](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L800)

##### Returns

`string` \| `undefined`

***

### url

#### Get Signature

> **get** **url**(): `string` \| `undefined`

Defined in: [page-document.ts:805](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L805)

##### Returns

`string` \| `undefined`

***

### uuid

#### Get Signature

> **get** **uuid**(): `string`

Defined in: [page-document.ts:796](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L796)

##### Returns

`string`

## Methods

### addColumn()

> **addColumn**(`id`, `type`, `name?`): `void`

Defined in: [page-document.ts:838](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L838)

#### Parameters

##### id

`string`

##### type

`string`

##### name?

`string`

#### Returns

`void`

***

### getColumns()

> **getColumns**(): `object`[]

Defined in: [page-document.ts:824](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L824)

#### Returns

`object`[]

***

### getProperties()

> **getProperties**(): `Record`\<`string`, `unknown`\>

Defined in: [page-document.ts:859](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L859)

#### Returns

`Record`\<`string`, `unknown`\>

***

### getSource()

> **getSource**(): `"url"` \| `"content"` \| `"join"` \| `"serverQuery"` \| `undefined`

Defined in: [page-document.ts:815](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L815)

#### Returns

`"url"` \| `"content"` \| `"join"` \| `"serverQuery"` \| `undefined`

***

### removeColumn()

> **removeColumn**(`index`): `void`

Defined in: [page-document.ts:853](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L853)

#### Parameters

##### index

`number`

#### Returns

`void`

***

### setProperty()

> **setProperty**(`key`, `value`): `void`

Defined in: [page-document.ts:863](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L863)

#### Parameters

##### key

`string`

##### value

`unknown`

#### Returns

`void`
