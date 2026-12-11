[**@casehubio/pages-component**](../README.md)

***

[@casehubio/pages-component](../README.md) / ChartSettingsBase

# Interface: ChartSettingsBase

Defined in: [pages-component/src/model/displayer-types.ts:25](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L25)

## Extended by

- [`ChartSettings`](ChartSettings.md)
- [`PieChartProps`](PieChartProps.md)
- [`MeterProps`](MeterProps.md)
- [`MapProps`](MapProps.md)
- [`TreemapChartProps`](TreemapChartProps.md)
- [`GraphProps`](GraphProps.md)

## Properties

### animation?

> `readonly` `optional` **animation?**: `boolean`

Defined in: [pages-component/src/model/displayer-types.ts:33](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L33)

***

### backgroundColor?

> `readonly` `optional` **backgroundColor?**: `string`

Defined in: [pages-component/src/model/displayer-types.ts:35](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L35)

***

### color?

> `readonly` `optional` **color?**: readonly `string`[]

Defined in: [pages-component/src/model/displayer-types.ts:34](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L34)

***

### echarts?

> `readonly` `optional` **echarts?**: [`CasehubEChartsExtension`](CasehubEChartsExtension.md)

Defined in: [pages-component/src/model/displayer-types.ts:49](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L49)

***

### extra?

> `readonly` `optional` **extra?**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [pages-component/src/model/displayer-types.ts:48](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L48)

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

***

### maxHeight?

> `readonly` `optional` **maxHeight?**: `number`

Defined in: [pages-component/src/model/displayer-types.ts:27](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L27)

***

### maxWidth?

> `readonly` `optional` **maxWidth?**: `number`

Defined in: [pages-component/src/model/displayer-types.ts:26](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L26)

***

### resizable?

> `readonly` `optional` **resizable?**: `boolean`

Defined in: [pages-component/src/model/displayer-types.ts:28](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L28)

***

### tooltip?

> `readonly` `optional` **tooltip?**: `object`

Defined in: [pages-component/src/model/displayer-types.ts:29](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L29)

#### show?

> `readonly` `optional` **show?**: `boolean`

#### trigger?

> `readonly` `optional` **trigger?**: `"none"` \| `"item"` \| `"axis"`
