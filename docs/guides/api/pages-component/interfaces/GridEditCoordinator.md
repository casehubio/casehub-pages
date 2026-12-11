[**@casehubio/pages-component**](../README.md)

***

[@casehubio/pages-component](../README.md) / GridEditCoordinator

# Interface: GridEditCoordinator

Defined in: [pages-component/src/renderer/grid-edit-coordinator.ts:23](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/renderer/grid-edit-coordinator.ts#L23)

## Accessors

### controllers

#### Get Signature

> **get** **controllers**(): `ReadonlySet`\<[`GridEditController`](GridEditController.md)\>

Defined in: [pages-component/src/renderer/grid-edit-coordinator.ts:38](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/renderer/grid-edit-coordinator.ts#L38)

##### Returns

`ReadonlySet`\<[`GridEditController`](GridEditController.md)\>

## Methods

### cancelCrossGridDrag()

> **cancelCrossGridDrag**(): `void`

Defined in: [pages-component/src/renderer/grid-edit-coordinator.ts:372](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/renderer/grid-edit-coordinator.ts#L372)

#### Returns

`void`

***

### completeCrossGridDrag()

> **completeCrossGridDrag**(`clientX`, `clientY`): [`CrossGridEditDetail`](CrossGridEditDetail.md) \| `null`

Defined in: [pages-component/src/renderer/grid-edit-coordinator.ts:298](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/renderer/grid-edit-coordinator.ts#L298)

#### Parameters

##### clientX

`number`

##### clientY

`number`

#### Returns

[`CrossGridEditDetail`](CrossGridEditDetail.md) \| `null`

***

### deepestGridAt()

> **deepestGridAt**(`clientX`, `clientY`): [`GridEditController`](GridEditController.md) \| `null`

Defined in: [pages-component/src/renderer/grid-edit-coordinator.ts:65](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/renderer/grid-edit-coordinator.ts#L65)

#### Parameters

##### clientX

`number`

##### clientY

`number`

#### Returns

[`GridEditController`](GridEditController.md) \| `null`

***

### deregister()

> **deregister**(`controller`): `void`

Defined in: [pages-component/src/renderer/grid-edit-coordinator.ts:47](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/renderer/grid-edit-coordinator.ts#L47)

#### Parameters

##### controller

[`GridEditController`](GridEditController.md)

#### Returns

`void`

***

### getControllerForEl()

> **getControllerForEl**(`gridEl`): [`GridEditController`](GridEditController.md) \| `null`

Defined in: [pages-component/src/renderer/grid-edit-coordinator.ts:53](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/renderer/grid-edit-coordinator.ts#L53)

#### Parameters

##### gridEl

`HTMLElement`

#### Returns

[`GridEditController`](GridEditController.md) \| `null`

***

### getParent()

> **getParent**(`controller`): [`GridEditController`](GridEditController.md) \| `null`

Defined in: [pages-component/src/renderer/grid-edit-coordinator.ts:60](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/renderer/grid-edit-coordinator.ts#L60)

#### Parameters

##### controller

[`GridEditController`](GridEditController.md)

#### Returns

[`GridEditController`](GridEditController.md) \| `null`

***

### handleCrossGridMove()

> **handleCrossGridMove**(`clientX`, `clientY`): `void`

Defined in: [pages-component/src/renderer/grid-edit-coordinator.ts:126](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/renderer/grid-edit-coordinator.ts#L126)

#### Parameters

##### clientX

`number`

##### clientY

`number`

#### Returns

`void`

***

### isChildOfUnpinnedItem()

> **isChildOfUnpinnedItem**(`parent`, `child`): `boolean`

Defined in: [pages-component/src/renderer/grid-edit-coordinator.ts:104](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/renderer/grid-edit-coordinator.ts#L104)

#### Parameters

##### parent

[`GridEditController`](GridEditController.md)

##### child

[`GridEditController`](GridEditController.md)

#### Returns

`boolean`

***

### isPinned()

> **isPinned**(`controller`, `itemId`): `boolean`

Defined in: [pages-component/src/renderer/grid-edit-coordinator.ts:99](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/renderer/grid-edit-coordinator.ts#L99)

#### Parameters

##### controller

[`GridEditController`](GridEditController.md)

##### itemId

`string`

#### Returns

`boolean`

***

### register()

> **register**(`controller`): `void`

Defined in: [pages-component/src/renderer/grid-edit-coordinator.ts:42](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/renderer/grid-edit-coordinator.ts#L42)

#### Parameters

##### controller

[`GridEditController`](GridEditController.md)

#### Returns

`void`

***

### resolveGridPath()

> **resolveGridPath**(`controller`): (`string` \| `number`)[]

Defined in: [pages-component/src/renderer/grid-edit-coordinator.ts:84](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/renderer/grid-edit-coordinator.ts#L84)

#### Parameters

##### controller

[`GridEditController`](GridEditController.md)

#### Returns

(`string` \| `number`)[]

***

### startCrossGridDrag()

> **startCrossGridDrag**(`source`, `itemIndex`, `item`, `intent?`): `void`

Defined in: [pages-component/src/renderer/grid-edit-coordinator.ts:121](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/renderer/grid-edit-coordinator.ts#L121)

#### Parameters

##### source

[`GridEditController`](GridEditController.md)

##### itemIndex

`number`

##### item

[`GridItem`](GridItem.md)

##### intent?

`"displace"` \| `"swap"` = `"swap"`

#### Returns

`void`

***

### togglePin()

> **togglePin**(`controller`, `itemId`): `boolean`

Defined in: [pages-component/src/renderer/grid-edit-coordinator.ts:112](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/renderer/grid-edit-coordinator.ts#L112)

#### Parameters

##### controller

[`GridEditController`](GridEditController.md)

##### itemId

`string`

#### Returns

`boolean`
