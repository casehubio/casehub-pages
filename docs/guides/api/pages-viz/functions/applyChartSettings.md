[**@casehubio/pages-viz**](../README.md)

***

[@casehubio/pages-viz](../README.md) / applyChartSettings

# Function: applyChartSettings()

> **applyChartSettings**(`option`, `props`): `Record`\<`string`, `unknown`\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-viz/src/charts/option-pipeline.ts:42](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-viz/src/charts/option-pipeline.ts#L42)

Stage 3: Apply typed ChartSettingsBase fields to ECharts option.

Handles both ChartSettingsBase (all charts) and ChartSettings (Cartesian)
properties via structural access. Centralises escape hatch merging.

## Parameters

### option

`Record`\<`string`, `unknown`\>

### props

`object` & `ChartSettingsBase`

## Returns

`Record`\<`string`, `unknown`\>
