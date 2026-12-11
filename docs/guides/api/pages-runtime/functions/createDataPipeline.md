[**@casehubio/pages-runtime**](../README.md)

***

[@casehubio/pages-runtime](../README.md) / createDataPipeline

# Function: createDataPipeline()

> **createDataPipeline**(`manager`, `scope`, `registry`, `filterState`, `dataScopeRegistry`, `componentViewState`, `contextManager?`, `target?`, `fetchFn?`): [`DataPipeline`](../interfaces/DataPipeline.md)

Defined in: [pages-runtime/src/data-pipeline.ts:65](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/data-pipeline.ts#L65)

## Parameters

### manager

`DataSetManager`

### scope

[`DataSetScope`](../type-aliases/DataSetScope.md)

### registry

[`ComponentRegistry`](../type-aliases/ComponentRegistry.md)

### filterState

[`FilterState`](../type-aliases/FilterState.md)

### dataScopeRegistry

`DataScopeRegistry`

### componentViewState

[`ComponentViewState`](../type-aliases/ComponentViewState.md)

### contextManager?

`ContextManager`

### target?

`HTMLElement`

### fetchFn?

\{(`input`, `init?`): `Promise`\<`Response`\>; (`input`, `init?`): `Promise`\<`Response`\>; \}

## Returns

[`DataPipeline`](../interfaces/DataPipeline.md)
