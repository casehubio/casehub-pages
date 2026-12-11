[**@casehubio/pages-table**](../README.md)

***

[@casehubio/pages-table](../README.md) / MeasuredHeightModel

# Class: MeasuredHeightModel

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-table/src/virtual-scroll-engine.ts:65](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-table/src/virtual-scroll-engine.ts#L65)

## Implements

- [`HeightModel`](../interfaces/HeightModel.md)

## Constructors

### Constructor

> **new MeasuredHeightModel**(`count`): `MeasuredHeightModel`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-table/src/virtual-scroll-engine.ts:72](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-table/src/virtual-scroll-engine.ts#L72)

#### Parameters

##### count

`number`

#### Returns

`MeasuredHeightModel`

## Accessors

### rowCount

#### Get Signature

> **get** **rowCount**(): `number`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-table/src/virtual-scroll-engine.ts:74](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-table/src/virtual-scroll-engine.ts#L74)

##### Returns

`number`

#### Implementation of

[`HeightModel`](../interfaces/HeightModel.md).[`rowCount`](../interfaces/HeightModel.md#rowcount)

***

### totalHeight

#### Get Signature

> **get** **totalHeight**(): `number`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-table/src/virtual-scroll-engine.ts:76](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-table/src/virtual-scroll-engine.ts#L76)

##### Returns

`number`

#### Implementation of

[`HeightModel`](../interfaces/HeightModel.md).[`totalHeight`](../interfaces/HeightModel.md#totalheight)

## Methods

### extend()

> **extend**(`newCount`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-table/src/virtual-scroll-engine.ts:124](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-table/src/virtual-scroll-engine.ts#L124)

#### Parameters

##### newCount

`number`

#### Returns

`void`

***

### indexAtOffset()

> **indexAtOffset**(`scrollTop`): `number`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-table/src/virtual-scroll-engine.ts:90](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-table/src/virtual-scroll-engine.ts#L90)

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

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-table/src/virtual-scroll-engine.ts:85](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-table/src/virtual-scroll-engine.ts#L85)

#### Parameters

##### index

`number`

#### Returns

`number`

#### Implementation of

[`HeightModel`](../interfaces/HeightModel.md).[`offsetAtIndex`](../interfaces/HeightModel.md#offsetatindex)

***

### recordHeight()

> **recordHeight**(`index`, `height`, `key?`): `boolean`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-table/src/virtual-scroll-engine.ts:103](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-table/src/virtual-scroll-engine.ts#L103)

#### Parameters

##### index

`number`

##### height

`number`

##### key?

`string`

#### Returns

`boolean`

***

### remap()

> **remap**(`keyToNewIndex`, `newCount`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-table/src/virtual-scroll-engine.ts:113](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-table/src/virtual-scroll-engine.ts#L113)

#### Parameters

##### keyToNewIndex

`Map`\<`string`, `number`\>

##### newCount

`number`

#### Returns

`void`

***

### reset()

> **reset**(`newCount`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-table/src/virtual-scroll-engine.ts:129](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-table/src/virtual-scroll-engine.ts#L129)

#### Parameters

##### newCount

`number`

#### Returns

`void`

***

### rowHeight()

> **rowHeight**(`index`): `number`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-table/src/virtual-scroll-engine.ts:81](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-table/src/virtual-scroll-engine.ts#L81)

#### Parameters

##### index

`number`

#### Returns

`number`

#### Implementation of

[`HeightModel`](../interfaces/HeightModel.md).[`rowHeight`](../interfaces/HeightModel.md#rowheight)
