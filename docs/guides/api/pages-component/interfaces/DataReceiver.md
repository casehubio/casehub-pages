[**@casehubio/pages-component**](../README.md)

***

[@casehubio/pages-component](../README.md) / DataReceiver

# Interface: DataReceiver

Defined in: [pages-component/src/model/hosting.ts:39](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/hosting.ts#L39)

Data delivery contract for components receiving pipeline data.

**Mutual-clearing invariant:** implementations must clear `error` when
`dataSet` is set, and clear `dataSet` when `error` is set. Setting
`loading = true` clears `error`. Setting `dataSet` or `error` sets
`loading = false`. The pipeline delivers one or the other per cycle,
never both — but stale values from a prior cycle must not persist
alongside fresh values from the current one.

## Extended by

- [`VizTarget`](VizTarget.md)

## Properties

### dataSet

> **dataSet**: `TypedDataSet` \| `undefined`

Defined in: [pages-component/src/model/hosting.ts:41](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/hosting.ts#L41)

***

### error

> **error**: `string`

Defined in: [pages-component/src/model/hosting.ts:42](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/hosting.ts#L42)

***

### loading

> **loading**: `boolean`

Defined in: [pages-component/src/model/hosting.ts:40](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/hosting.ts#L40)
