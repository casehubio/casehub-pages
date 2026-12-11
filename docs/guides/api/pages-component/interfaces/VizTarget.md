[**@casehubio/pages-component**](../README.md)

***

[@casehubio/pages-component](../README.md) / VizTarget

# Interface: VizTarget

Defined in: [pages-component/src/model/hosting.ts:50](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/hosting.ts#L50)

Extended data delivery contract for components that support
pagination and sorting. Used by the data pipeline for table-like
visualisations.

## Extends

- [`DataReceiver`](DataReceiver.md)

## Properties

### activePage

> **activePage**: `number` \| `undefined`

Defined in: [pages-component/src/model/hosting.ts:53](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/hosting.ts#L53)

***

### activeSort

> **activeSort**: `SortColumn` \| `undefined`

Defined in: [pages-component/src/model/hosting.ts:52](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/hosting.ts#L52)

***

### dataSet

> **dataSet**: `TypedDataSet` \| `undefined`

Defined in: [pages-component/src/model/hosting.ts:41](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/hosting.ts#L41)

#### Inherited from

[`DataReceiver`](DataReceiver.md).[`dataSet`](DataReceiver.md#dataset)

***

### error

> **error**: `string`

Defined in: [pages-component/src/model/hosting.ts:42](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/hosting.ts#L42)

#### Inherited from

[`DataReceiver`](DataReceiver.md).[`error`](DataReceiver.md#error)

***

### loading

> **loading**: `boolean`

Defined in: [pages-component/src/model/hosting.ts:40](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/hosting.ts#L40)

#### Inherited from

[`DataReceiver`](DataReceiver.md).[`loading`](DataReceiver.md#loading)

***

### totalRows

> **totalRows**: `number`

Defined in: [pages-component/src/model/hosting.ts:51](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/hosting.ts#L51)
