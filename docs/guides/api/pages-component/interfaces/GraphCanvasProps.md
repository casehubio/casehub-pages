[**@casehubio/pages-component**](../README.md)

***

[@casehubio/pages-component](../README.md) / GraphCanvasProps

# Interface: GraphCanvasProps

Defined in: [pages-component/src/model/displayer-types.ts:326](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L326)

## Extends

- [`DataComponentCommon`](DataComponentCommon.md)

## Properties

### algorithm?

> `readonly` `optional` **algorithm?**: `"force"` \| `"layered"` \| `"tree"` \| `"radial"` \| `"stress"`

Defined in: [pages-component/src/model/displayer-types.ts:337](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L337)

***

### columns?

> `readonly` `optional` **columns?**: readonly `ColumnSettings`[]

Defined in: [pages-component/src/model/displayer-types.ts:20](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L20)

#### Inherited from

[`DataComponentCommon`](DataComponentCommon.md).[`columns`](DataComponentCommon.md#columns)

***

### connectionsEnabled?

> `readonly` `optional` **connectionsEnabled?**: `boolean`

Defined in: [pages-component/src/model/displayer-types.ts:339](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L339)

***

### containerPadding?

> `readonly` `optional` **containerPadding?**: `number`

Defined in: [pages-component/src/model/displayer-types.ts:338](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L338)

***

### csvExport?

> `readonly` `optional` **csvExport?**: `boolean`

Defined in: [pages-component/src/model/displayer-types.ts:16](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L16)

#### Inherited from

[`DataComponentCommon`](DataComponentCommon.md).[`csvExport`](DataComponentCommon.md#csvexport)

***

### directed?

> `readonly` `optional` **directed?**: `boolean`

Defined in: [pages-component/src/model/displayer-types.ts:334](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L334)

***

### direction?

> `readonly` `optional` **direction?**: `"DOWN"` \| `"RIGHT"` \| `"LEFT"` \| `"UP"`

Defined in: [pages-component/src/model/displayer-types.ts:335](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L335)

***

### edgeAnimated?

> `readonly` `optional` **edgeAnimated?**: `boolean`

Defined in: [pages-component/src/model/displayer-types.ts:345](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L345)

***

### edgeType?

> `readonly` `optional` **edgeType?**: `"default"` \| `"straight"` \| `"step"` \| `"smoothstep"`

Defined in: [pages-component/src/model/displayer-types.ts:344](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L344)

***

### elk?

> `readonly` `optional` **elk?**: [`CasehubElkExtension`](CasehubElkExtension.md)

Defined in: [pages-component/src/model/displayer-types.ts:348](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L348)

***

### extra?

> `readonly` `optional` **extra?**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [pages-component/src/model/displayer-types.ts:346](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L346)

***

### filter?

> `readonly` `optional` **filter?**: [`FilterSettings`](FilterSettings.md)

Defined in: [pages-component/src/model/displayer-types.ts:21](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L21)

#### Inherited from

[`DataComponentCommon`](DataComponentCommon.md).[`filter`](DataComponentCommon.md#filter)

***

### fitView?

> `readonly` `optional` **fitView?**: `boolean`

Defined in: [pages-component/src/model/displayer-types.ts:340](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L340)

***

### height?

> `readonly` `optional` **height?**: `string`

Defined in: [pages-component/src/model/displayer-types.ts:13](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L13)

#### Inherited from

[`DataComponentCommon`](DataComponentCommon.md).[`height`](DataComponentCommon.md#height)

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

### maxWidth?

> `readonly` `optional` **maxWidth?**: `number`

Defined in: [pages-component/src/model/displayer-types.ts:14](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L14)

#### Inherited from

[`DataComponentCommon`](DataComponentCommon.md).[`maxWidth`](DataComponentCommon.md#maxwidth)

***

### maxZoom?

> `readonly` `optional` **maxZoom?**: `number`

Defined in: [pages-component/src/model/displayer-types.ts:343](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L343)

***

### minZoom?

> `readonly` `optional` **minZoom?**: `number`

Defined in: [pages-component/src/model/displayer-types.ts:342](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L342)

***

### nodeColorColumn?

> `readonly` `optional` **nodeColorColumn?**: `ColumnId`

Defined in: [pages-component/src/model/displayer-types.ts:330](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L330)

***

### nodeColorMap?

> `readonly` `optional` **nodeColorMap?**: `Record`\<`string`, `string`\>

Defined in: [pages-component/src/model/displayer-types.ts:331](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L331)

***

### nodeLabelColumn?

> `readonly` `optional` **nodeLabelColumn?**: `ColumnId`

Defined in: [pages-component/src/model/displayer-types.ts:329](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L329)

***

### nodesDraggable?

> `readonly` `optional` **nodesDraggable?**: `boolean`

Defined in: [pages-component/src/model/displayer-types.ts:341](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L341)

***

### nodeSizeColumn?

> `readonly` `optional` **nodeSizeColumn?**: `ColumnId`

Defined in: [pages-component/src/model/displayer-types.ts:332](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L332)

***

### reactFlow?

> `readonly` `optional` **reactFlow?**: [`CasehubReactFlowExtension`](CasehubReactFlowExtension.md)

Defined in: [pages-component/src/model/displayer-types.ts:347](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L347)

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

### sourceColumn?

> `readonly` `optional` **sourceColumn?**: `ColumnId`

Defined in: [pages-component/src/model/displayer-types.ts:327](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L327)

***

### spacing?

> `readonly` `optional` **spacing?**: `number`

Defined in: [pages-component/src/model/displayer-types.ts:336](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L336)

***

### targetColumn?

> `readonly` `optional` **targetColumn?**: `ColumnId`

Defined in: [pages-component/src/model/displayer-types.ts:328](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L328)

***

### title?

> `readonly` `optional` **title?**: `string`

Defined in: [pages-component/src/model/displayer-types.ts:10](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L10)

#### Inherited from

[`DataComponentCommon`](DataComponentCommon.md).[`title`](DataComponentCommon.md#title)

***

### valueColumn?

> `readonly` `optional` **valueColumn?**: `ColumnId`

Defined in: [pages-component/src/model/displayer-types.ts:333](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L333)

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
