[**@casehubio/pages-runtime**](../README.md)

***

[@casehubio/pages-runtime](../README.md) / restoreContainerFromState

# Function: restoreContainerFromState()

> **restoreContainerFromState**(`containerState`, `frameKey`, `factory`, `callbacks`, `depth`, `createLeafFn`, `createSplitFn`): `Container`

Defined in: [pages-runtime/src/container-tree-ops.ts:98](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/container-tree-ops.ts#L98)

## Parameters

### containerState

`ContainerState`

### frameKey

`string`

### factory

`ContentFactory`

### callbacks

`LayoutCallbacks`

### depth

`number`

### createLeafFn

(`frameKey`, `entries`) => `Container`

### createSplitFn

(`frameKey`, `direction`, `childEntries`) => `Container`

## Returns

`Container`
