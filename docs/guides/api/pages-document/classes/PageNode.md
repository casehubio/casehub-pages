[**@casehubio/pages-document**](../README.md)

***

[@casehubio/pages-document](../README.md) / PageNode

# Class: PageNode

Defined in: [page-document.ts:287](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L287)

## Constructors

### Constructor

> **new PageNode**(`_doc`, `path`): `PageNode`

Defined in: [page-document.ts:288](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L288)

#### Parameters

##### \_doc

[`PageDocument`](PageDocument.md)

##### path

readonly (`string` \| `number`)[]

#### Returns

`PageNode`

## Properties

### path

> `readonly` **path**: readonly (`string` \| `number`)[]

Defined in: [page-document.ts:290](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L290)

## Accessors

### name

#### Get Signature

> **get** **name**(): `string`

Defined in: [page-document.ts:293](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L293)

##### Returns

`string`

#### Set Signature

> **set** **name**(`value`): `void`

Defined in: [page-document.ts:297](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L297)

##### Parameters

###### value

`string`

##### Returns

`void`

## Methods

### addComponent()

> **addComponent**(`type`, `props?`): [`ComponentNode`](ComponentNode.md)

Defined in: [page-document.ts:319](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L319)

#### Parameters

##### type

`string`

##### props?

`Record`\<`string`, `unknown`\>

#### Returns

[`ComponentNode`](ComponentNode.md)

***

### addEmptyItem()

> **addEmptyItem**(`placement`): [`GridItemNode`](GridItemNode.md)

Defined in: [page-document.ts:400](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L400)

#### Parameters

##### placement

`GridPlacement`

#### Returns

[`GridItemNode`](GridItemNode.md)

***

### addItem()

> **addItem**(`placement`, `type`, `props?`): [`GridItemNode`](GridItemNode.md)

Defined in: [page-document.ts:371](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L371)

#### Parameters

##### placement

`GridPlacement`

##### type

`string`

##### props?

`Record`\<`string`, `unknown`\>

#### Returns

[`GridItemNode`](GridItemNode.md)

***

### getComponents()

> **getComponents**(): [`ComponentNode`](ComponentNode.md)[]

Defined in: [page-document.ts:313](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L313)

#### Returns

[`ComponentNode`](ComponentNode.md)[]

***

### getItems()

> **getItems**(): [`GridItemNode`](GridItemNode.md)[]

Defined in: [page-document.ts:360](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L360)

#### Returns

[`GridItemNode`](GridItemNode.md)[]

***

### getLayoutMode()

> **getLayoutMode**(): [`LayoutMode`](../type-aliases/LayoutMode.md)

Defined in: [page-document.ts:303](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L303)

#### Returns

[`LayoutMode`](../type-aliases/LayoutMode.md)

***

### insertChildAt()

> **insertChildAt**(`index`, `type`, `props?`): [`ComponentNode`](ComponentNode.md)

Defined in: [page-document.ts:340](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L340)

#### Parameters

##### index

`number`

##### type

`string`

##### props?

`Record`\<`string`, `unknown`\>

#### Returns

[`ComponentNode`](ComponentNode.md)

***

### insertEmptyItemAt()

> **insertEmptyItemAt**(`index`, `placement`): [`GridItemNode`](GridItemNode.md)

Defined in: [page-document.ts:423](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L423)

#### Parameters

##### index

`number`

##### placement

`GridPlacement`

#### Returns

[`GridItemNode`](GridItemNode.md)

***

### removeChild()

> **removeChild**(`index`): `void`

Defined in: [page-document.ts:456](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L456)

#### Parameters

##### index

`number`

#### Returns

`void`

***

### removeItem()

> **removeItem**(`index`): `void`

Defined in: [page-document.ts:448](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L448)

#### Parameters

##### index

`number`

#### Returns

`void`
