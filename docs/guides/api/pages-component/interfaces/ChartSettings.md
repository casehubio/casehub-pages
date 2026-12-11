[**@casehubio/pages-component**](../README.md)

***

[@casehubio/pages-component](../README.md) / ChartSettings

# Interface: ChartSettings

Defined in: [pages-component/src/model/displayer-types.ts:52](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L52)

## Extends

- [`ChartSettingsBase`](ChartSettingsBase.md)

## Extended by

- [`BarChartProps`](BarChartProps.md)
- [`LineChartProps`](LineChartProps.md)
- [`AreaChartProps`](AreaChartProps.md)
- [`ScatterChartProps`](ScatterChartProps.md)
- [`BubbleChartProps`](BubbleChartProps.md)
- [`TimeseriesProps`](TimeseriesProps.md)
- [`TimelineProps`](TimelineProps.md)
- [`HeatmapChartProps`](HeatmapChartProps.md)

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

### grid?

> `readonly` `optional` **grid?**: `object`

Defined in: [pages-component/src/model/displayer-types.ts:76](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L76)

#### x?

> `readonly` `optional` **x?**: `boolean`

#### y?

> `readonly` `optional` **y?**: `boolean`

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

Defined in: [pages-component/src/model/displayer-types.ts:27](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L27)

#### Inherited from

[`ChartSettingsBase`](ChartSettingsBase.md).[`maxHeight`](ChartSettingsBase.md#maxheight)

***

### maxWidth?

> `readonly` `optional` **maxWidth?**: `number`

Defined in: [pages-component/src/model/displayer-types.ts:26](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L26)

#### Inherited from

[`ChartSettingsBase`](ChartSettingsBase.md).[`maxWidth`](ChartSettingsBase.md#maxwidth)

***

### resizable?

> `readonly` `optional` **resizable?**: `boolean`

Defined in: [pages-component/src/model/displayer-types.ts:28](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L28)

#### Inherited from

[`ChartSettingsBase`](ChartSettingsBase.md).[`resizable`](ChartSettingsBase.md#resizable)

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

***

### zoom?

> `readonly` `optional` **zoom?**: `boolean` \| \{ `enabled?`: `boolean`; `end?`: `number`; `start?`: `number`; \}

Defined in: [pages-component/src/model/displayer-types.ts:53](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L53)
