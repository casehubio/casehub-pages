[**@casehubio/pages-runtime**](../README.md)

***

[@casehubio/pages-runtime](../README.md) / VizTarget

# Interface: VizTarget

Defined in: pages-component/.typecheck/model/hosting.d.ts:47

Extended data delivery contract for components that support
pagination and sorting. Used by the data pipeline for table-like
visualisations.

## Extends

- `DataReceiver`

## Properties

### activePage

> **activePage**: `number` \| `undefined`

Defined in: pages-component/.typecheck/model/hosting.d.ts:50

***

### activeSort

> **activeSort**: `SortColumn` \| `undefined`

Defined in: pages-component/.typecheck/model/hosting.d.ts:49

***

### dataSet

> **dataSet**: `TypedDataSet` \| `undefined`

Defined in: pages-component/.typecheck/model/hosting.d.ts:39

#### Inherited from

`DataReceiver.dataSet`

***

### error

> **error**: `string`

Defined in: pages-component/.typecheck/model/hosting.d.ts:40

#### Inherited from

`DataReceiver.error`

***

### loading

> **loading**: `boolean`

Defined in: pages-component/.typecheck/model/hosting.d.ts:38

#### Inherited from

`DataReceiver.loading`

***

### totalRows

> **totalRows**: `number`

Defined in: pages-component/.typecheck/model/hosting.d.ts:48
