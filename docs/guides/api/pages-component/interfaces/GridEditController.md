[**@casehubio/pages-component**](../README.md)

***

[@casehubio/pages-component](../README.md) / GridEditController

# Interface: GridEditController

Defined in: [pages-component/src/renderer/grid-edit-controller.ts:31](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/renderer/grid-edit-controller.ts#L31)

## Properties

### active

> `readonly` **active**: `boolean`

Defined in: [pages-component/src/renderer/grid-edit-controller.ts:37](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/renderer/grid-edit-controller.ts#L37)

***

### columns

> `readonly` **columns**: `number`

Defined in: [pages-component/src/renderer/grid-edit-controller.ts:34](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/renderer/grid-edit-controller.ts#L34)

***

### gap

> `readonly` **gap**: `number`

Defined in: [pages-component/src/renderer/grid-edit-controller.ts:36](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/renderer/grid-edit-controller.ts#L36)

***

### gridEl

> `readonly` **gridEl**: `HTMLElement`

Defined in: [pages-component/src/renderer/grid-edit-controller.ts:32](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/renderer/grid-edit-controller.ts#L32)

***

### items

> `readonly` **items**: readonly [`GridItem`](GridItem.md)[]

Defined in: [pages-component/src/renderer/grid-edit-controller.ts:33](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/renderer/grid-edit-controller.ts#L33)

***

### mode

> `readonly` **mode**: [`EditorMode`](../type-aliases/EditorMode.md)

Defined in: [pages-component/src/renderer/grid-edit-controller.ts:38](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/renderer/grid-edit-controller.ts#L38)

***

### rowHeight

> `readonly` **rowHeight**: `number`

Defined in: [pages-component/src/renderer/grid-edit-controller.ts:35](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/renderer/grid-edit-controller.ts#L35)

## Methods

### acceptForeignItem()

> **acceptForeignItem**(`item`, `placement`): `void`

Defined in: [pages-component/src/renderer/grid-edit-controller.ts:45](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/renderer/grid-edit-controller.ts#L45)

#### Parameters

##### item

[`GridItem`](GridItem.md)

##### placement

[`GridPlacement`](../type-aliases/GridPlacement.md)

#### Returns

`void`

***

### clearForeignItem()

> **clearForeignItem**(): `void`

Defined in: [pages-component/src/renderer/grid-edit-controller.ts:46](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/renderer/grid-edit-controller.ts#L46)

#### Returns

`void`

***

### clearInteractionState()

> **clearInteractionState**(): `void`

Defined in: [pages-component/src/renderer/grid-edit-controller.ts:48](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/renderer/grid-edit-controller.ts#L48)

#### Returns

`void`

***

### dispose()

> **dispose**(): `void`

Defined in: [pages-component/src/renderer/grid-edit-controller.ts:43](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/renderer/grid-edit-controller.ts#L43)

#### Returns

`void`

***

### enter()

> **enter**(): `void`

Defined in: [pages-component/src/renderer/grid-edit-controller.ts:39](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/renderer/grid-edit-controller.ts#L39)

#### Returns

`void`

***

### enterMerge()

> **enterMerge**(`rootId`): `void`

Defined in: [pages-component/src/renderer/grid-edit-controller.ts:41](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/renderer/grid-edit-controller.ts#L41)

#### Parameters

##### rootId

`string`

#### Returns

`void`

***

### exit()

> **exit**(): `void`

Defined in: [pages-component/src/renderer/grid-edit-controller.ts:40](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/renderer/grid-edit-controller.ts#L40)

#### Returns

`void`

***

### exitMerge()

> **exitMerge**(): `void`

Defined in: [pages-component/src/renderer/grid-edit-controller.ts:42](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/renderer/grid-edit-controller.ts#L42)

#### Returns

`void`

***

### releaseItem()

> **releaseItem**(`index`): `void`

Defined in: [pages-component/src/renderer/grid-edit-controller.ts:44](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/renderer/grid-edit-controller.ts#L44)

#### Parameters

##### index

`number`

#### Returns

`void`

***

### setDragGhostVisible()

> **setDragGhostVisible**(`visible`): `void`

Defined in: [pages-component/src/renderer/grid-edit-controller.ts:47](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/renderer/grid-edit-controller.ts#L47)

#### Parameters

##### visible

`boolean`

#### Returns

`void`
