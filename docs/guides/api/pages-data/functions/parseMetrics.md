[**@casehubio/pages-data**](../README.md)

***

[@casehubio/pages-data](../README.md) / parseMetrics

# Function: parseMetrics()

> **parseMetrics**(`input`): `string`[][]

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/metrics-parser.ts:11](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/metrics-parser.ts#L11)

Parses Prometheus text exposition format into structured arrays.

Each metric line `metric_name{label="value"} 42.0` becomes
`["metric_name", 'label="value"', "42.0"]`.

Lines without labels produce an empty string for the labels element.
Comment lines (starting with `#`) and empty lines are skipped.
`NaN` values are replaced with `"-1"`.

## Parameters

### input

`string`

## Returns

`string`[][]
