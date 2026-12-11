[**@casehubio/pages-document**](../README.md)

***

[@casehubio/pages-document](../README.md) / ComponentNode

# Class: ComponentNode

Defined in: [page-document.ts:474](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L474)

## Constructors

### Constructor

> **new ComponentNode**(`_doc`, `path`): `ComponentNode`

Defined in: [page-document.ts:475](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L475)

#### Parameters

##### \_doc

[`PageDocument`](PageDocument.md)

##### path

readonly (`string` \| `number`)[]

#### Returns

`ComponentNode`

## Properties

### path

> `readonly` **path**: readonly (`string` \| `number`)[]

Defined in: [page-document.ts:477](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L477)

## Accessors

### type

#### Get Signature

> **get** **type**(): `string`

Defined in: [page-document.ts:480](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L480)

##### Returns

`string`

## Methods

### addChild()

> **addChild**(`slot`, `type`, `props?`): `ComponentNode`

Defined in: [page-document.ts:586](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L586)

#### Parameters

##### slot

`string`

##### type

`string`

##### props?

`Record`\<`string`, `unknown`\>

#### Returns

`ComponentNode`

***

### duplicate()

> **duplicate**(): `ComponentNode`

Defined in: [page-document.ts:774](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L774)

#### Returns

`ComponentNode`

***

### getChildren()

> **getChildren**(): [`ContainerChildren`](../interfaces/ContainerChildren.md)

Defined in: [page-document.ts:517](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L517)

#### Returns

[`ContainerChildren`](../interfaces/ContainerChildren.md)

***

### getProperties()

> **getProperties**(): `Record`\<`string`, `unknown`\>

Defined in: [page-document.ts:484](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L484)

#### Returns

`Record`\<`string`, `unknown`\>

***

### getSchema()

> **getSchema**(): `FieldSchema`

Defined in: [page-document.ts:500](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L500)

#### Returns

`FieldSchema`

***

### isContainer()

> **isContainer**(): `boolean`

Defined in: [page-document.ts:511](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L511)

#### Returns

`boolean`

***

### moveToIndex()

> **moveToIndex**(`parent`, `index`): `void`

Defined in: [page-document.ts:759](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L759)

#### Parameters

##### parent

###### path

readonly (`string` \| `number`)[]

###### slot?

`string`

##### index

`number`

#### Returns

`void`

***

### moveToSlot()

> **moveToSlot**(`target`, `index`): `void`

Defined in: [page-document.ts:688](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L688)

#### Parameters

##### target

###### path

readonly (`string` \| `number`)[]

###### slotName

`string`

##### index

`number`

#### Returns

`void`

***

### removeProperty()

> **removeProperty**(`key`): `void`

Defined in: [page-document.ts:494](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L494)

#### Parameters

##### key

`string`

#### Returns

`void`

***

### replaceWith()

> **replaceWith**(`newType`): `ComponentNode`

Defined in: [page-document.ts:655](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L655)

#### Parameters

##### newType

`string`

#### Returns

`ComponentNode`

***

### setProperty()

> **setProperty**(`key`, `value`): `void`

Defined in: [page-document.ts:488](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L488)

#### Parameters

##### key

`string`

##### value

`unknown`

#### Returns

`void`

***

### wrapIn()

> **wrapIn**(`containerType`): `ComponentNode`

Defined in: [page-document.ts:725](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L725)

#### Parameters

##### containerType

`string`

#### Returns

`ComponentNode`
