[**@casehubio/pages-component**](../README.md)

***

[@casehubio/pages-component](../README.md) / MapProps

# Interface: MapProps

Defined in: [pages-component/src/model/displayer-types.ts:213](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L213)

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

### center?

> `readonly` `optional` **center?**: readonly \[`number`, `number`\]

Defined in: [pages-component/src/model/displayer-types.ts:218](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L218)

***

### color?

> `readonly` `optional` **color?**: readonly `string`[]

Defined in: [pages-component/src/model/displayer-types.ts:34](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L34)

#### Inherited from

[`ChartSettingsBase`](ChartSettingsBase.md).[`color`](ChartSettingsBase.md#color)

***

### colorScheme?

> `readonly` `optional` **colorScheme?**: `string`

Defined in: [pages-component/src/model/displayer-types.ts:215](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L215)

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

[`ChartSettingsBase`](ChartSettingsBase.md).[`echarts`](ChartSettingsBase.md#echarts)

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

### mapName?

> `readonly` `optional` **mapName?**: `string`

Defined in: [pages-component/src/model/displayer-types.ts:216](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L216)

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

[`ChartSettingsBase`](ChartSettingsBase.md).[`resizable`](ChartSettingsBase.md#resizable)

***

### roam?

> `readonly` `optional` **roam?**: `boolean` \| `"pan"` \| `"zoom"`

Defined in: [pages-component/src/model/displayer-types.ts:217](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L217)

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

### scaleLimit?

> `readonly` `optional` **scaleLimit?**: `object`

Defined in: [pages-component/src/model/displayer-types.ts:220](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L220)

#### max?

> `readonly` `optional` **max?**: `number`

#### min?

> `readonly` `optional` **min?**: `number`

***

### selectedMode?

> `readonly` `optional` **selectedMode?**: `boolean` \| `"single"` \| `"multiple"`

Defined in: [pages-component/src/model/displayer-types.ts:222](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L222)

***

### showLabel?

> `readonly` `optional` **showLabel?**: `boolean`

Defined in: [pages-component/src/model/displayer-types.ts:221](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L221)

***

### subtype?

> `readonly` `optional` **subtype?**: `"regions"` \| `"markers"`

Defined in: [pages-component/src/model/displayer-types.ts:214](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L214)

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

### zoom?

> `readonly` `optional` **zoom?**: `number`

Defined in: [pages-component/src/model/displayer-types.ts:219](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L219)
