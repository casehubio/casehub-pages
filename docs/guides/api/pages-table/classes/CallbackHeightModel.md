[**@casehubio/pages-table**](../README.md)

***

[@casehubio/pages-table](../README.md) / CallbackHeightModel

# Class: CallbackHeightModel

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-table/src/virtual-scroll-engine.ts:28](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-table/src/virtual-scroll-engine.ts#L28)

## Implements

- [`HeightModel`](../interfaces/HeightModel.md)

## Constructors

### Constructor

> **new CallbackHeightModel**(`heights`): `CallbackHeightModel`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-table/src/virtual-scroll-engine.ts:34](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-table/src/virtual-scroll-engine.ts#L34)

#### Parameters

##### heights

readonly `number`[]

#### Returns

`CallbackHeightModel`

## Properties

### rowCount

> `readonly` **rowCount**: `number`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-table/src/virtual-scroll-engine.ts:30](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-table/src/virtual-scroll-engine.ts#L30)

#### Implementation of

[`HeightModel`](../interfaces/HeightModel.md).[`rowCount`](../interfaces/HeightModel.md#rowcount)

***

### totalHeight

> `readonly` **totalHeight**: `number`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-table/src/virtual-scroll-engine.ts:29](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-table/src/virtual-scroll-engine.ts#L29)

#### Implementation of

[`HeightModel`](../interfaces/HeightModel.md).[`totalHeight`](../interfaces/HeightModel.md#totalheight)

## Methods

### indexAtOffset()

> **indexAtOffset**(`scrollTop`): `number`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-table/src/virtual-scroll-engine.ts:51](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-table/src/virtual-scroll-engine.ts#L51)

#### Parameters

##### scrollTop

`number`

#### Returns

`number`

#### Implementation of

[`HeightModel`](../interfaces/HeightModel.md).[`indexAtOffset`](../interfaces/HeightModel.md#indexatoffset)

***

### offsetAtIndex()

> **offsetAtIndex**(`index`): `number`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-table/src/virtual-scroll-engine.ts:49](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-table/src/virtual-scroll-engine.ts#L49)

#### Parameters

##### index

`number`

#### Returns

`number`

#### Implementation of

[`HeightModel`](../interfaces/HeightModel.md).[`offsetAtIndex`](../interfaces/HeightModel.md#offsetatindex)

***

### rowHeight()

> **rowHeight**(`index`): `number`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-table/src/virtual-scroll-engine.ts:47](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-table/src/virtual-scroll-engine.ts#L47)

#### Parameters

##### index

`number`

#### Returns

`number`

#### Implementation of

[`HeightModel`](../interfaces/HeightModel.md).[`rowHeight`](../interfaces/HeightModel.md#rowheight)
