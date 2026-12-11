[**@casehubio/pages-ui**](../README.md)

***

[@casehubio/pages-ui](../README.md) / MapProps

# Interface: MapProps

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-component/.typecheck/model/displayer-types.d.ts:195

## Extends

- [`DataComponentCommon`](DataComponentCommon.md)
- `ChartSettingsBase`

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

### center?

> `readonly` `optional` **center?**: readonly \[`number`, `number`\]

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-component/.typecheck/model/displayer-types.d.ts:200

***

### color?

> `readonly` `optional` **color?**: readonly `string`[]

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-component/.typecheck/model/displayer-types.d.ts:32

#### Inherited from

`ChartSettingsBase.color`

***

### colorScheme?

> `readonly` `optional` **colorScheme?**: `string`

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-component/.typecheck/model/displayer-types.d.ts:197

***

### columns?

> `readonly` `optional` **columns?**: readonly `ColumnSettings`[]

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-component/.typecheck/model/displayer-types.d.ts:19

#### Inherited from

[`DataComponentCommon`](DataComponentCommon.md).[`columns`](DataComponentCommon.md#columns)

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

`ChartSettingsBase.echarts`

***

### extra?

> `readonly` `optional` **extra?**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-component/.typecheck/model/displayer-types.d.ts:46

#### Inherited from

`ChartSettingsBase.extra`

***

### filter?

> `readonly` `optional` **filter?**: [`FilterSettings`](FilterSettings.md)

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-component/.typecheck/model/displayer-types.d.ts:20

#### Inherited from

[`DataComponentCommon`](DataComponentCommon.md).[`filter`](DataComponentCommon.md#filter)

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

`ChartSettingsBase.legend`

***

### lookup

> `readonly` **lookup**: `DataSetLookup`

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-component/.typecheck/model/displayer-types.d.ts:16

#### Inherited from

[`DataComponentCommon`](DataComponentCommon.md).[`lookup`](DataComponentCommon.md#lookup)

***

### mapName?

> `readonly` `optional` **mapName?**: `string`

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-component/.typecheck/model/displayer-types.d.ts:198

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

`ChartSettingsBase.resizable`

***

### roam?

> `readonly` `optional` **roam?**: `boolean` \| `"zoom"` \| `"pan"`

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-component/.typecheck/model/displayer-types.d.ts:199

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

### scaleLimit?

> `readonly` `optional` **scaleLimit?**: `object`

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-component/.typecheck/model/displayer-types.d.ts:202

#### max?

> `readonly` `optional` **max?**: `number`

#### min?

> `readonly` `optional` **min?**: `number`

***

### selectedMode?

> `readonly` `optional` **selectedMode?**: `boolean` \| `"single"` \| `"multiple"`

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-component/.typecheck/model/displayer-types.d.ts:207

***

### showLabel?

> `readonly` `optional` **showLabel?**: `boolean`

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-component/.typecheck/model/displayer-types.d.ts:206

***

### subtype?

> `readonly` `optional` **subtype?**: `"regions"` \| `"markers"`

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-component/.typecheck/model/displayer-types.d.ts:196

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

`ChartSettingsBase.tooltip`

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

### zoom?

> `readonly` `optional` **zoom?**: `number`

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-component/.typecheck/model/displayer-types.d.ts:201
