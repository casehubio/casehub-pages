[**@casehubio/pages-ui**](../README.md)

***

[@casehubio/pages-ui](../README.md) / LineChartProps

# Interface: LineChartProps

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-component/.typecheck/model/displayer-types.d.ts:83

## Extends

- [`DataComponentCommon`](DataComponentCommon.md)
- [`ChartSettings`](ChartSettings.md)

## Properties

### animation?

> `readonly` `optional` **animation?**: `boolean`

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-component/.typecheck/model/displayer-types.d.ts:31

#### Inherited from

[`ChartSettings`](ChartSettings.md).[`animation`](ChartSettings.md#animation)

***

### backgroundColor?

> `readonly` `optional` **backgroundColor?**: `string`

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-component/.typecheck/model/displayer-types.d.ts:33

#### Inherited from

[`ChartSettings`](ChartSettings.md).[`backgroundColor`](ChartSettings.md#backgroundcolor)

***

### color?

> `readonly` `optional` **color?**: readonly `string`[]

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-component/.typecheck/model/displayer-types.d.ts:32

#### Inherited from

[`ChartSettings`](ChartSettings.md).[`color`](ChartSettings.md#color)

***

### columns?

> `readonly` `optional` **columns?**: readonly `ColumnSettings`[]

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-component/.typecheck/model/displayer-types.d.ts:19

#### Inherited from

[`DataComponentCommon`](DataComponentCommon.md).[`columns`](DataComponentCommon.md#columns)

***

### connectNulls?

> `readonly` `optional` **connectNulls?**: `boolean`

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-component/.typecheck/model/displayer-types.d.ts:86

***

### csvExport?

> `readonly` `optional` **csvExport?**: `boolean`

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-component/.typecheck/model/displayer-types.d.ts:15

#### Inherited from

[`DataComponentCommon`](DataComponentCommon.md).[`csvExport`](DataComponentCommon.md#csvexport)

***

### echarts?

> `readonly` `optional` **echarts?**: `CasehubEChartsExtension`

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-component/.typecheck/model/displayer-types.d.ts:47

#### Inherited from

[`ChartSettings`](ChartSettings.md).[`echarts`](ChartSettings.md#echarts)

***

### extra?

> `readonly` `optional` **extra?**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-component/.typecheck/model/displayer-types.d.ts:46

#### Inherited from

[`ChartSettings`](ChartSettings.md).[`extra`](ChartSettings.md#extra)

***

### filter?

> `readonly` `optional` **filter?**: [`FilterSettings`](FilterSettings.md)

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-component/.typecheck/model/displayer-types.d.ts:20

#### Inherited from

[`DataComponentCommon`](DataComponentCommon.md).[`filter`](DataComponentCommon.md#filter)

***

### grid?

> `readonly` `optional` **grid?**: `object`

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-component/.typecheck/model/displayer-types.d.ts:73

#### x?

> `readonly` `optional` **x?**: `boolean`

#### y?

> `readonly` `optional` **y?**: `boolean`

#### Inherited from

[`ChartSettings`](ChartSettings.md).[`grid`](ChartSettings.md#grid)

***

### height?

> `readonly` `optional` **height?**: `string`

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-component/.typecheck/model/displayer-types.d.ts:12

#### Inherited from

[`DataComponentCommon`](DataComponentCommon.md).[`height`](DataComponentCommon.md#height)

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

[`ChartSettings`](ChartSettings.md).[`legend`](ChartSettings.md#legend)

***

### lookup

> `readonly` **lookup**: `DataSetLookup`

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-component/.typecheck/model/displayer-types.d.ts:16

#### Inherited from

[`DataComponentCommon`](DataComponentCommon.md).[`lookup`](DataComponentCommon.md#lookup)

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

[`ChartSettings`](ChartSettings.md).[`margin`](ChartSettings.md#margin)

***

### maxHeight?

> `readonly` `optional` **maxHeight?**: `number`

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-component/.typecheck/model/displayer-types.d.ts:14

#### Inherited from

[`DataComponentCommon`](DataComponentCommon.md).[`maxHeight`](DataComponentCommon.md#maxheight)

***

### maxWidth?

> `readonly` `optional` **maxWidth?**: `number`

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-component/.typecheck/model/displayer-types.d.ts:13

#### Inherited from

[`DataComponentCommon`](DataComponentCommon.md).[`maxWidth`](DataComponentCommon.md#maxwidth)

***

### refresh?

> `readonly` `optional` **refresh?**: [`RefreshSettings`](RefreshSettings.md)

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-component/.typecheck/model/displayer-types.d.ts:21

#### Inherited from

[`DataComponentCommon`](DataComponentCommon.md).[`refresh`](DataComponentCommon.md#refresh)

***

### resizable?

> `readonly` `optional` **resizable?**: `boolean`

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-component/.typecheck/model/displayer-types.d.ts:26

#### Inherited from

[`ChartSettings`](ChartSettings.md).[`resizable`](ChartSettings.md#resizable)

***

### rowCount?

> `readonly` `optional` **rowCount?**: `number`

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-component/.typecheck/model/displayer-types.d.ts:17

#### Inherited from

[`DataComponentCommon`](DataComponentCommon.md).[`rowCount`](DataComponentCommon.md#rowcount)

***

### rowOffset?

> `readonly` `optional` **rowOffset?**: `number`

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-component/.typecheck/model/displayer-types.d.ts:18

#### Inherited from

[`DataComponentCommon`](DataComponentCommon.md).[`rowOffset`](DataComponentCommon.md#rowoffset)

***

### showSymbol?

> `readonly` `optional` **showSymbol?**: `boolean`

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-component/.typecheck/model/displayer-types.d.ts:87

***

### step?

> `readonly` `optional` **step?**: `false` \| `"start"` \| `"end"` \| `"middle"`

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-component/.typecheck/model/displayer-types.d.ts:85

***

### subtype?

> `readonly` `optional` **subtype?**: `"line"` \| `"smooth"`

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-component/.typecheck/model/displayer-types.d.ts:84

***

### title?

> `readonly` `optional` **title?**: `string`

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-component/.typecheck/model/displayer-types.d.ts:9

#### Inherited from

[`DataComponentCommon`](DataComponentCommon.md).[`title`](DataComponentCommon.md#title)

***

### tooltip?

> `readonly` `optional` **tooltip?**: `object`

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-component/.typecheck/model/displayer-types.d.ts:27

#### show?

> `readonly` `optional` **show?**: `boolean`

#### trigger?

> `readonly` `optional` **trigger?**: `"item"` \| `"axis"` \| `"none"`

#### Inherited from

[`ChartSettings`](ChartSettings.md).[`tooltip`](ChartSettings.md#tooltip)

***

### visible?

> `readonly` `optional` **visible?**: `boolean`

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-component/.typecheck/model/displayer-types.d.ts:10

#### Inherited from

[`DataComponentCommon`](DataComponentCommon.md).[`visible`](DataComponentCommon.md#visible)

***

### width?

> `readonly` `optional` **width?**: `string`

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-component/.typecheck/model/displayer-types.d.ts:11

#### Inherited from

[`DataComponentCommon`](DataComponentCommon.md).[`width`](DataComponentCommon.md#width)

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

#### Inherited from

[`ChartSettings`](ChartSettings.md).[`xAxis`](ChartSettings.md#xaxis)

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

#### Inherited from

[`ChartSettings`](ChartSettings.md).[`yAxis`](ChartSettings.md#yaxis)

***

### zoom?

> `readonly` `optional` **zoom?**: `boolean` \| \{ `enabled?`: `boolean`; `end?`: `number`; `start?`: `number`; \}

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-component/.typecheck/model/displayer-types.d.ts:50

#### Inherited from

[`ChartSettings`](ChartSettings.md).[`zoom`](ChartSettings.md#zoom)
