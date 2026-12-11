[**@casehubio/pages-component**](../README.md)

***

[@casehubio/pages-component](../README.md) / DensityHeatmapProps

# Interface: DensityHeatmapProps

Defined in: [pages-component/src/model/displayer-types.ts:272](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L272)

## Extends

- [`DataComponentCommon`](DataComponentCommon.md)

## Properties

### aggregation?

> `readonly` `optional` **aggregation?**: `"max"` \| `"sum"` \| `"mean"` \| `"count"`

Defined in: [pages-component/src/model/displayer-types.ts:278](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L278)

***

### blur?

> `readonly` `optional` **blur?**: `number`

Defined in: [pages-component/src/model/displayer-types.ts:281](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L281)

***

### columns?

> `readonly` `optional` **columns?**: readonly `ColumnSettings`[]

Defined in: [pages-component/src/model/displayer-types.ts:20](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L20)

#### Inherited from

[`DataComponentCommon`](DataComponentCommon.md).[`columns`](DataComponentCommon.md#columns)

***

### csvExport?

> `readonly` `optional` **csvExport?**: `boolean`

Defined in: [pages-component/src/model/displayer-types.ts:16](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L16)

#### Inherited from

[`DataComponentCommon`](DataComponentCommon.md).[`csvExport`](DataComponentCommon.md#csvexport)

***

### extra?

> `readonly` `optional` **extra?**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [pages-component/src/model/displayer-types.ts:287](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L287)

***

### filter?

> `readonly` `optional` **filter?**: [`FilterSettings`](FilterSettings.md)

Defined in: [pages-component/src/model/displayer-types.ts:21](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L21)

#### Inherited from

[`DataComponentCommon`](DataComponentCommon.md).[`filter`](DataComponentCommon.md#filter)

***

### gradient?

> `readonly` `optional` **gradient?**: readonly `object`[]

Defined in: [pages-component/src/model/displayer-types.ts:276](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L276)

***

### heatmapJs?

> `readonly` `optional` **heatmapJs?**: [`CasehubHeatmapExtension`](CasehubHeatmapExtension.md)

Defined in: [pages-component/src/model/displayer-types.ts:288](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L288)

***

### height?

> `readonly` `optional` **height?**: `string`

Defined in: [pages-component/src/model/displayer-types.ts:13](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L13)

#### Inherited from

[`DataComponentCommon`](DataComponentCommon.md).[`height`](DataComponentCommon.md#height)

***

### intensityExponent?

> `readonly` `optional` **intensityExponent?**: `number`

Defined in: [pages-component/src/model/displayer-types.ts:284](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L284)

***

### lookup

> `readonly` **lookup**: `DataSetLookup`

Defined in: [pages-component/src/model/displayer-types.ts:17](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L17)

#### Inherited from

[`DataComponentCommon`](DataComponentCommon.md).[`lookup`](DataComponentCommon.md#lookup)

***

### maxHeight?

> `readonly` `optional` **maxHeight?**: `number`

Defined in: [pages-component/src/model/displayer-types.ts:15](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L15)

#### Inherited from

[`DataComponentCommon`](DataComponentCommon.md).[`maxHeight`](DataComponentCommon.md#maxheight)

***

### maxOpacity?

> `readonly` `optional` **maxOpacity?**: `number`

Defined in: [pages-component/src/model/displayer-types.ts:282](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L282)

***

### maxWidth?

> `readonly` `optional` **maxWidth?**: `number`

Defined in: [pages-component/src/model/displayer-types.ts:14](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L14)

#### Inherited from

[`DataComponentCommon`](DataComponentCommon.md).[`maxWidth`](DataComponentCommon.md#maxwidth)

***

### minOpacity?

> `readonly` `optional` **minOpacity?**: `number`

Defined in: [pages-component/src/model/displayer-types.ts:283](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L283)

***

### radius?

> `readonly` `optional` **radius?**: `number`

Defined in: [pages-component/src/model/displayer-types.ts:277](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L277)

***

### refresh?

> `readonly` `optional` **refresh?**: [`RefreshSettings`](RefreshSettings.md)

Defined in: [pages-component/src/model/displayer-types.ts:22](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L22)

#### Inherited from

[`DataComponentCommon`](DataComponentCommon.md).[`refresh`](DataComponentCommon.md#refresh)

***

### rowCount?

> `readonly` `optional` **rowCount?**: `number`

Defined in: [pages-component/src/model/displayer-types.ts:18](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L18)

#### Inherited from

[`DataComponentCommon`](DataComponentCommon.md).[`rowCount`](DataComponentCommon.md#rowcount)

***

### rowOffset?

> `readonly` `optional` **rowOffset?**: `number`

Defined in: [pages-component/src/model/displayer-types.ts:19](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L19)

#### Inherited from

[`DataComponentCommon`](DataComponentCommon.md).[`rowOffset`](DataComponentCommon.md#rowoffset)

***

### showLegend?

> `readonly` `optional` **showLegend?**: `boolean`

Defined in: [pages-component/src/model/displayer-types.ts:280](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L280)

***

### showTooltip?

> `readonly` `optional` **showTooltip?**: `boolean`

Defined in: [pages-component/src/model/displayer-types.ts:279](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L279)

***

### title?

> `readonly` `optional` **title?**: `string`

Defined in: [pages-component/src/model/displayer-types.ts:10](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L10)

#### Inherited from

[`DataComponentCommon`](DataComponentCommon.md).[`title`](DataComponentCommon.md#title)

***

### valueColumn?

> `readonly` `optional` **valueColumn?**: `ColumnId`

Defined in: [pages-component/src/model/displayer-types.ts:275](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L275)

***

### valueMax?

> `readonly` `optional` **valueMax?**: `number`

Defined in: [pages-component/src/model/displayer-types.ts:286](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L286)

***

### valueMin?

> `readonly` `optional` **valueMin?**: `number`

Defined in: [pages-component/src/model/displayer-types.ts:285](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L285)

***

### visible?

> `readonly` `optional` **visible?**: `boolean`

Defined in: [pages-component/src/model/displayer-types.ts:11](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L11)

#### Inherited from

[`DataComponentCommon`](DataComponentCommon.md).[`visible`](DataComponentCommon.md#visible)

***

### width?

> `readonly` `optional` **width?**: `string`

Defined in: [pages-component/src/model/displayer-types.ts:12](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L12)

#### Inherited from

[`DataComponentCommon`](DataComponentCommon.md).[`width`](DataComponentCommon.md#width)

***

### xColumn?

> `readonly` `optional` **xColumn?**: `ColumnId`

Defined in: [pages-component/src/model/displayer-types.ts:273](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L273)

***

### yColumn?

> `readonly` `optional` **yColumn?**: `ColumnId`

Defined in: [pages-component/src/model/displayer-types.ts:274](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L274)
