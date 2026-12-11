[**@casehubio/pages-component**](../README.md)

***

[@casehubio/pages-component](../README.md) / GraphProps

# Interface: GraphProps

Defined in: [pages-component/src/model/displayer-types.ts:291](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L291)

## Extends

- [`DataComponentCommon`](DataComponentCommon.md)
- [`ChartSettingsBase`](ChartSettingsBase.md)

## Properties

### animation?

> `readonly` `optional` **animation?**: `boolean`

Defined in: [pages-component/src/model/displayer-types.ts:33](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L33)

#### Inherited from

[`ChartSettingsBase`](ChartSettingsBase.md).[`animation`](ChartSettingsBase.md#animation)

***

### backgroundColor?

> `readonly` `optional` **backgroundColor?**: `string`

Defined in: [pages-component/src/model/displayer-types.ts:35](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L35)

#### Inherited from

[`ChartSettingsBase`](ChartSettingsBase.md).[`backgroundColor`](ChartSettingsBase.md#backgroundcolor)

***

### color?

> `readonly` `optional` **color?**: readonly `string`[]

Defined in: [pages-component/src/model/displayer-types.ts:34](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L34)

#### Inherited from

[`ChartSettingsBase`](ChartSettingsBase.md).[`color`](ChartSettingsBase.md#color)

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

### directed?

> `readonly` `optional` **directed?**: `boolean`

Defined in: [pages-component/src/model/displayer-types.ts:296](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L296)

***

### echarts?

> `readonly` `optional` **echarts?**: [`CasehubEChartsExtension`](CasehubEChartsExtension.md)

Defined in: [pages-component/src/model/displayer-types.ts:49](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L49)

#### Inherited from

[`ChartSettingsBase`](ChartSettingsBase.md).[`echarts`](ChartSettingsBase.md#echarts)

***

### edgeLabel?

> `readonly` `optional` **edgeLabel?**: `boolean`

Defined in: [pages-component/src/model/displayer-types.ts:302](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L302)

***

### extra?

> `readonly` `optional` **extra?**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [pages-component/src/model/displayer-types.ts:48](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L48)

#### Inherited from

[`ChartSettingsBase`](ChartSettingsBase.md).[`extra`](ChartSettingsBase.md#extra)

***

### filter?

> `readonly` `optional` **filter?**: [`FilterSettings`](FilterSettings.md)

Defined in: [pages-component/src/model/displayer-types.ts:21](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L21)

#### Inherited from

[`DataComponentCommon`](DataComponentCommon.md).[`filter`](DataComponentCommon.md#filter)

***

### height?

> `readonly` `optional` **height?**: `string`

Defined in: [pages-component/src/model/displayer-types.ts:13](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L13)

#### Inherited from

[`DataComponentCommon`](DataComponentCommon.md).[`height`](DataComponentCommon.md#height)

***

### layout?

> `readonly` `optional` **layout?**: `"none"` \| `"force"` \| `"circular"`

Defined in: [pages-component/src/model/displayer-types.ts:292](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L292)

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

[`ChartSettingsBase`](ChartSettingsBase.md).[`legend`](ChartSettingsBase.md#legend)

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

[`ChartSettingsBase`](ChartSettingsBase.md).[`margin`](ChartSettingsBase.md#margin)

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

### nodeColorColumn?

> `readonly` `optional` **nodeColorColumn?**: `ColumnId`

Defined in: [pages-component/src/model/displayer-types.ts:298](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L298)

***

### nodeColorMap?

> `readonly` `optional` **nodeColorMap?**: `Record`\<`string`, `string`\>

Defined in: [pages-component/src/model/displayer-types.ts:299](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L299)

***

### nodeLabelColumn?

> `readonly` `optional` **nodeLabelColumn?**: `ColumnId`

Defined in: [pages-component/src/model/displayer-types.ts:297](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L297)

***

### nodeSizeColumn?

> `readonly` `optional` **nodeSizeColumn?**: `ColumnId`

Defined in: [pages-component/src/model/displayer-types.ts:300](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L300)

***

### refresh?

> `readonly` `optional` **refresh?**: [`RefreshSettings`](RefreshSettings.md)

Defined in: [pages-component/src/model/displayer-types.ts:22](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L22)

#### Inherited from

[`DataComponentCommon`](DataComponentCommon.md).[`refresh`](DataComponentCommon.md#refresh)

***

### repulsion?

> `readonly` `optional` **repulsion?**: `number`

Defined in: [pages-component/src/model/displayer-types.ts:301](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L301)

***

### resizable?

> `readonly` `optional` **resizable?**: `boolean`

Defined in: [pages-component/src/model/displayer-types.ts:28](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L28)

#### Inherited from

[`ChartSettingsBase`](ChartSettingsBase.md).[`resizable`](ChartSettingsBase.md#resizable)

***

### roam?

> `readonly` `optional` **roam?**: `boolean` \| `"pan"` \| `"zoom"`

Defined in: [pages-component/src/model/displayer-types.ts:303](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L303)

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

Defined in: [pages-component/src/model/displayer-types.ts:293](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L293)

***

### symbol?

> `readonly` `optional` **symbol?**: `string`

Defined in: [pages-component/src/model/displayer-types.ts:304](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L304)

***

### targetColumn?

> `readonly` `optional` **targetColumn?**: `ColumnId`

Defined in: [pages-component/src/model/displayer-types.ts:294](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L294)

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

[`ChartSettingsBase`](ChartSettingsBase.md).[`tooltip`](ChartSettingsBase.md#tooltip)

***

### valueColumn?

> `readonly` `optional` **valueColumn?**: `ColumnId`

Defined in: [pages-component/src/model/displayer-types.ts:295](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L295)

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
