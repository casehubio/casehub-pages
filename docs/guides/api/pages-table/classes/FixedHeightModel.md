[**@casehubio/pages-table**](../README.md)

***

[@casehubio/pages-table](../README.md) / FixedHeightModel

# Class: FixedHeightModel

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-table/src/virtual-scroll-engine.ts:16](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-table/src/virtual-scroll-engine.ts#L16)

## Implements

- [`HeightModel`](../interfaces/HeightModel.md)

## Constructors

### Constructor

> **new FixedHeightModel**(`rowCount`, `_height`): `FixedHeightModel`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-table/src/virtual-scroll-engine.ts:18](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-table/src/virtual-scroll-engine.ts#L18)

#### Parameters

##### rowCount

`number`

##### \_height

`number`

#### Returns

`FixedHeightModel`

## Properties

### rowCount

> `readonly` **rowCount**: `number`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-table/src/virtual-scroll-engine.ts:18](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-table/src/virtual-scroll-engine.ts#L18)

#### Implementation of

[`HeightModel`](../interfaces/HeightModel.md).[`rowCount`](../interfaces/HeightModel.md#rowcount)

***

### totalHeight

> `readonly` **totalHeight**: `number`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-table/src/virtual-scroll-engine.ts:17](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-table/src/virtual-scroll-engine.ts#L17)

#### Implementation of

[`HeightModel`](../interfaces/HeightModel.md).[`totalHeight`](../interfaces/HeightModel.md#totalheight)

## Methods

### indexAtOffset()

> **indexAtOffset**(`scrollTop`): `number`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-table/src/virtual-scroll-engine.ts:23](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-table/src/virtual-scroll-engine.ts#L23)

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

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-table/src/virtual-scroll-engine.ts:22](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-table/src/virtual-scroll-engine.ts#L22)

#### Parameters

##### index

`number`

#### Returns

`number`

#### Implementation of

[`HeightModel`](../interfaces/HeightModel.md).[`offsetAtIndex`](../interfaces/HeightModel.md#offsetatindex)

***

### rowHeight()

> **rowHeight**(`_index`): `number`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-table/src/virtual-scroll-engine.ts:21](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-table/src/virtual-scroll-engine.ts#L21)

#### Parameters

##### \_index

`number`

#### Returns

`number`

#### Implementation of

[`HeightModel`](../interfaces/HeightModel.md).[`rowHeight`](../interfaces/HeightModel.md#rowheight)
