[**@casehubio/pages-runtime**](../README.md)

***

[@casehubio/pages-runtime](../README.md) / DataPipeline

# Interface: DataPipeline

Defined in: [pages-runtime/src/data-pipeline.ts:40](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/data-pipeline.ts#L40)

## Methods

### deliverAll()

> **deliverAll**(): `void`

Defined in: [pages-runtime/src/data-pipeline.ts:52](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/data-pipeline.ts#L52)

#### Returns

`void`

***

### deliverDataSet()

> **deliverDataSet**(`dataSetId`): `void`

Defined in: [pages-runtime/src/data-pipeline.ts:51](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/data-pipeline.ts#L51)

#### Parameters

##### dataSetId

`DataSetId`

#### Returns

`void`

***

### dispose()

> **dispose**(): `void`

Defined in: [pages-runtime/src/data-pipeline.ts:49](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/data-pipeline.ts#L49)

#### Returns

`void`

***

### handleDataRequest()

> **handleDataRequest**(`target`, `lookup`, `componentId`, `binding?`): `void`

Defined in: [pages-runtime/src/data-pipeline.ts:41](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/data-pipeline.ts#L41)

#### Parameters

##### target

[`VizTarget`](VizTarget.md)

##### lookup

`DataSetLookup`

##### componentId

`string`

##### binding?

`DataSourceBinding`

#### Returns

`void`

***

### refreshDataSet()

> **refreshDataSet**(`dataSetId`): `void`

Defined in: [pages-runtime/src/data-pipeline.ts:50](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/data-pipeline.ts#L50)

#### Parameters

##### dataSetId

`DataSetId`

#### Returns

`void`

***

### setResolverCtx()

> **setResolverCtx**(`ctx`): `void`

Defined in: [pages-runtime/src/data-pipeline.ts:48](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/data-pipeline.ts#L48)

#### Parameters

##### ctx

`ResolverContext`

#### Returns

`void`
