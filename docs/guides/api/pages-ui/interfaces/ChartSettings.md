[**@casehubio/pages-ui**](../README.md)

***

[@casehubio/pages-ui](../README.md) / ChartSettings

# Interface: ChartSettings

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-component/.typecheck/model/displayer-types.d.ts:49

## Extends

- `ChartSettingsBase`

## Extended by

- [`BarChartProps`](BarChartProps.md)
- [`LineChartProps`](LineChartProps.md)
- [`AreaChartProps`](AreaChartProps.md)
- [`ScatterChartProps`](ScatterChartProps.md)
- [`BubbleChartProps`](BubbleChartProps.md)
- [`TimeseriesProps`](TimeseriesProps.md)

## Properties

### animation?

> `readonly` `optional` **animation?**: `boolean`

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-component/.typecheck/model/displayer-types.d.ts:31

#### Inherited from

`ChartSettingsBase.animation`

***

### backgroundColor?

> `readonly` `optional` **backgroundColor?**: `string`

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-component/.typecheck/model/displayer-types.d.ts:33

#### Inherited from

`ChartSettingsBase.backgroundColor`

***

### color?

> `readonly` `optional` **color?**: readonly `string`[]

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-component/.typecheck/model/displayer-types.d.ts:32

#### Inherited from

`ChartSettingsBase.color`

***

### echarts?

> `readonly` `optional` **echarts?**: `CasehubEChartsExtension`

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-component/.typecheck/model/displayer-types.d.ts:47

#### Inherited from

`ChartSettingsBase.echarts`

***

### extra?

> `readonly` `optional` **extra?**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-component/.typecheck/model/displayer-types.d.ts:46

#### Inherited from

`ChartSettingsBase.extra`

***

### grid?

> `readonly` `optional` **grid?**: `object`

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-component/.typecheck/model/displayer-types.d.ts:73

#### x?

> `readonly` `optional` **x?**: `boolean`

#### y?

> `readonly` `optional` **y?**: `boolean`

***

### legend?

> `readonly` `optional` **legend?**: `object`

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-component/.typecheck/model/displayer-types.d.ts:34

#### orient?

> `readonly` `optional` **orient?**: `"horizontal"` \| `"vertical"`

#### position?

> `readonly` `optional` **position?**: `"left"` \| `"right"` \| `"bottom"` \| `"top"`

#### selectedMode?

> `readonly` `optional` **selectedMode?**: `boolean` \| `"single"` \| `"multiple"`

#### show?

> `readonly` `optional` **show?**: `boolean`

#### Inherited from

`ChartSettingsBase.legend`

***

### margin?

> `readonly` `optional` **margin?**: `object`

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-component/.typecheck/model/displayer-types.d.ts:40

#### bottom?

> `readonly` `optional` **bottom?**: `number`

#### left?

> `readonly` `optional` **left?**: `number`

#### right?

> `readonly` `optional` **right?**: `number`

#### top?

> `readonly` `optional` **top?**: `number`

#### Inherited from

`ChartSettingsBase.margin`

***

### maxHeight?

> `readonly` `optional` **maxHeight?**: `number`

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-component/.typecheck/model/displayer-types.d.ts:25

#### Inherited from

`ChartSettingsBase.maxHeight`

***

### maxWidth?

> `readonly` `optional` **maxWidth?**: `number`

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-component/.typecheck/model/displayer-types.d.ts:24

#### Inherited from

`ChartSettingsBase.maxWidth`

***

### resizable?

> `readonly` `optional` **resizable?**: `boolean`

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-component/.typecheck/model/displayer-types.d.ts:26

#### Inherited from

`ChartSettingsBase.resizable`

***

### tooltip?

> `readonly` `optional` **tooltip?**: `object`

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-component/.typecheck/model/displayer-types.d.ts:27

#### show?

> `readonly` `optional` **show?**: `boolean`

#### trigger?

> `readonly` `optional` **trigger?**: `"item"` \| `"axis"` \| `"none"`

#### Inherited from

`ChartSettingsBase.tooltip`

***

### xAxis?

> `readonly` `optional` **xAxis?**: `object`

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-component/.typecheck/model/displayer-types.d.ts:55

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

> `readonly` `optional` **type?**: `"time"` \| `"value"` \| `"category"` \| `"log"`

***

### yAxis?

> `readonly` `optional` **yAxis?**: `object`

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-component/.typecheck/model/displayer-types.d.ts:64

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

> `readonly` `optional` **type?**: `"time"` \| `"value"` \| `"category"` \| `"log"`

***

### zoom?

> `readonly` `optional` **zoom?**: `boolean` \| \{ `enabled?`: `boolean`; `end?`: `number`; `start?`: `number`; \}

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-component/.typecheck/model/displayer-types.d.ts:50
