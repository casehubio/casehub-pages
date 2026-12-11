[**@casehubio/pages-component**](../README.md)

***

[@casehubio/pages-component](../README.md) / HeatmapChartProps

# Interface: HeatmapChartProps

Defined in: [pages-component/src/model/displayer-types.ts:256](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L256)

## Extends

- [`DataComponentCommon`](DataComponentCommon.md)
- [`ChartSettings`](ChartSettings.md)

## Properties

### animation?

> `readonly` `optional` **animation?**: `boolean`

Defined in: [pages-component/src/model/displayer-types.ts:33](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L33)

#### Inherited from

[`ChartSettings`](ChartSettings.md).[`animation`](ChartSettings.md#animation)

***

### backgroundColor?

> `readonly` `optional` **backgroundColor?**: `string`

Defined in: [pages-component/src/model/displayer-types.ts:35](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L35)

#### Inherited from

[`ChartSettings`](ChartSettings.md).[`backgroundColor`](ChartSettings.md#backgroundcolor)

***

### blurSize?

> `readonly` `optional` **blurSize?**: `number`

Defined in: [pages-component/src/model/displayer-types.ts:259](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L259)

***

### color?

> `readonly` `optional` **color?**: readonly `string`[]

Defined in: [pages-component/src/model/displayer-types.ts:34](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L34)

#### Inherited from

[`ChartSettings`](ChartSettings.md).[`color`](ChartSettings.md#color)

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

### echarts?

> `readonly` `optional` **echarts?**: [`CasehubEChartsExtension`](CasehubEChartsExtension.md)

Defined in: [pages-component/src/model/displayer-types.ts:49](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L49)

#### Inherited from

[`ChartSettings`](ChartSettings.md).[`echarts`](ChartSettings.md#echarts)

***

### extra?

> `readonly` `optional` **extra?**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [pages-component/src/model/displayer-types.ts:48](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L48)

#### Inherited from

[`ChartSettings`](ChartSettings.md).[`extra`](ChartSettings.md#extra)

***

### filter?

> `readonly` `optional` **filter?**: [`FilterSettings`](FilterSettings.md)

Defined in: [pages-component/src/model/displayer-types.ts:21](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L21)

#### Inherited from

[`DataComponentCommon`](DataComponentCommon.md).[`filter`](DataComponentCommon.md#filter)

***

### grid?

> `readonly` `optional` **grid?**: `object`

Defined in: [pages-component/src/model/displayer-types.ts:76](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L76)

#### x?

> `readonly` `optional` **x?**: `boolean`

#### y?

> `readonly` `optional` **y?**: `boolean`

#### Inherited from

[`ChartSettings`](ChartSettings.md).[`grid`](ChartSettings.md#grid)

***

### height?

> `readonly` `optional` **height?**: `string`

Defined in: [pages-component/src/model/displayer-types.ts:13](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L13)

#### Inherited from

[`DataComponentCommon`](DataComponentCommon.md).[`height`](DataComponentCommon.md#height)

***

### legend?

> `readonly` `optional` **legend?**: `object`

Defined in: [pages-component/src/model/displayer-types.ts:36](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L36)

#### orient?

> `readonly` `optional` **orient?**: `"horizontal"` \| `"vertical"`

#### position?

> `readonly` `optional` **position?**: `"left"` \| `"right"` \| `"top"` \| `"bottom"`

#### selectedMode?

> `readonly` `optional` **selectedMode?**: `boolean` \| `"single"` \| `"multiple"`

#### show?

> `readonly` `optional` **show?**: `boolean`

#### Inherited from

[`ChartSettings`](ChartSettings.md).[`legend`](ChartSettings.md#legend)

***

### lookup

> `readonly` **lookup**: `DataSetLookup`

Defined in: [pages-component/src/model/displayer-types.ts:17](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L17)

#### Inherited from

[`DataComponentCommon`](DataComponentCommon.md).[`lookup`](DataComponentCommon.md#lookup)

***

### margin?

> `readonly` `optional` **margin?**: `object`

Defined in: [pages-component/src/model/displayer-types.ts:42](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L42)

#### bottom?

> `readonly` `optional` **bottom?**: `number`

#### left?

> `readonly` `optional` **left?**: `number`

#### right?

> `readonly` `optional` **right?**: `number`

#### top?

> `readonly` `optional` **top?**: `number`

#### Inherited from

[`ChartSettings`](ChartSettings.md).[`margin`](ChartSettings.md#margin)

***

### maxColor?

> `readonly` `optional` **maxColor?**: `string`

Defined in: [pages-component/src/model/displayer-types.ts:258](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L258)

***

### maxHeight?

> `readonly` `optional` **maxHeight?**: `number`

Defined in: [pages-component/src/model/displayer-types.ts:15](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L15)

#### Inherited from

[`DataComponentCommon`](DataComponentCommon.md).[`maxHeight`](DataComponentCommon.md#maxheight)

***

### maxOpacity?

> `readonly` `optional` **maxOpacity?**: `number`

Defined in: [pages-component/src/model/displayer-types.ts:261](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L261)

***

### maxWidth?

> `readonly` `optional` **maxWidth?**: `number`

Defined in: [pages-component/src/model/displayer-types.ts:14](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L14)

#### Inherited from

[`DataComponentCommon`](DataComponentCommon.md).[`maxWidth`](DataComponentCommon.md#maxwidth)

***

### minColor?

> `readonly` `optional` **minColor?**: `string`

Defined in: [pages-component/src/model/displayer-types.ts:257](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L257)

***

### minOpacity?

> `readonly` `optional` **minOpacity?**: `number`

Defined in: [pages-component/src/model/displayer-types.ts:260](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L260)

***

### refresh?

> `readonly` `optional` **refresh?**: [`RefreshSettings`](RefreshSettings.md)

Defined in: [pages-component/src/model/displayer-types.ts:22](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L22)

#### Inherited from

[`DataComponentCommon`](DataComponentCommon.md).[`refresh`](DataComponentCommon.md#refresh)

***

### resizable?

> `readonly` `optional` **resizable?**: `boolean`

Defined in: [pages-component/src/model/displayer-types.ts:28](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L28)

#### Inherited from

[`ChartSettings`](ChartSettings.md).[`resizable`](ChartSettings.md#resizable)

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

### title?

> `readonly` `optional` **title?**: `string`

Defined in: [pages-component/src/model/displayer-types.ts:10](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L10)

#### Inherited from

[`DataComponentCommon`](DataComponentCommon.md).[`title`](DataComponentCommon.md#title)

***

### tooltip?

> `readonly` `optional` **tooltip?**: `object`

Defined in: [pages-component/src/model/displayer-types.ts:29](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L29)

#### show?

> `readonly` `optional` **show?**: `boolean`

#### trigger?

> `readonly` `optional` **trigger?**: `"none"` \| `"item"` \| `"axis"`

#### Inherited from

[`ChartSettings`](ChartSettings.md).[`tooltip`](ChartSettings.md#tooltip)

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

### xAxis?

> `readonly` `optional` **xAxis?**: `object`

Defined in: [pages-component/src/model/displayer-types.ts:58](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L58)

#### inverse?

> `readonly` `optional` **inverse?**: `boolean`

#### labelAngle?

> `readonly` `optional` **labelAngle?**: `number`

#### max?

> `readonly` `optional` **max?**: `number` \| `"dataMax"`

#### min?

> `readonly` `optional` **min?**: `number` \| `"dataMin"`

#### showLabels?

> `readonly` `optional` **showLabels?**: `boolean`

#### title?

> `readonly` `optional` **title?**: `string`

#### type?

> `readonly` `optional` **type?**: `"value"` \| `"category"` \| `"time"` \| `"log"`

#### Inherited from

[`ChartSettings`](ChartSettings.md).[`xAxis`](ChartSettings.md#xaxis)

***

### yAxis?

> `readonly` `optional` **yAxis?**: `object`

Defined in: [pages-component/src/model/displayer-types.ts:67](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L67)

#### inverse?

> `readonly` `optional` **inverse?**: `boolean`

#### labelAngle?

> `readonly` `optional` **labelAngle?**: `number`

#### max?

> `readonly` `optional` **max?**: `number` \| `"dataMax"`

#### min?

> `readonly` `optional` **min?**: `number` \| `"dataMin"`

#### showLabels?

> `readonly` `optional` **showLabels?**: `boolean`

#### title?

> `readonly` `optional` **title?**: `string`

#### type?

> `readonly` `optional` **type?**: `"value"` \| `"category"` \| `"time"` \| `"log"`

#### Inherited from

[`ChartSettings`](ChartSettings.md).[`yAxis`](ChartSettings.md#yaxis)

***

### zoom?

> `readonly` `optional` **zoom?**: `boolean` \| \{ `enabled?`: `boolean`; `end?`: `number`; `start?`: `number`; \}

Defined in: [pages-component/src/model/displayer-types.ts:53](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L53)

#### Inherited from

[`ChartSettings`](ChartSettings.md).[`zoom`](ChartSettings.md#zoom)
