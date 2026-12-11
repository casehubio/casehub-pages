[**@casehubio/pages-component**](../README.md)

***

[@casehubio/pages-component](../README.md) / DataSourceController

# Class: DataSourceController

Defined in: [pages-component/src/controller/data-source-controller.ts:21](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/controller/data-source-controller.ts#L21)

Extended data delivery contract for components that support
pagination and sorting. Used by the data pipeline for table-like
visualisations.

## Implements

- [`VizTarget`](../interfaces/VizTarget.md)

## Constructors

### Constructor

> **new DataSourceController**(`options?`): `DataSourceController`

Defined in: [pages-component/src/controller/data-source-controller.ts:43](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/controller/data-source-controller.ts#L43)

#### Parameters

##### options?

[`DataSourceControllerOptions`](../interfaces/DataSourceControllerOptions.md)

#### Returns

`DataSourceController`

## Properties

### onChange

> `readonly` **onChange**: (() => `void`) \| `undefined`

Defined in: [pages-component/src/controller/data-source-controller.ts:34](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/controller/data-source-controller.ts#L34)

## Accessors

### activePage

#### Get Signature

> **get** **activePage**(): `number` \| `undefined`

Defined in: [pages-component/src/controller/data-source-controller.ts:86](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/controller/data-source-controller.ts#L86)

##### Returns

`number` \| `undefined`

#### Set Signature

> **set** **activePage**(`v`): `void`

Defined in: [pages-component/src/controller/data-source-controller.ts:87](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/controller/data-source-controller.ts#L87)

##### Parameters

###### v

`number` \| `undefined`

##### Returns

`void`

#### Implementation of

[`VizTarget`](../interfaces/VizTarget.md).[`activePage`](../interfaces/VizTarget.md#activepage)

***

### activeSort

#### Get Signature

> **get** **activeSort**(): `SortColumn` \| `undefined`

Defined in: [pages-component/src/controller/data-source-controller.ts:83](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/controller/data-source-controller.ts#L83)

##### Returns

`SortColumn` \| `undefined`

#### Set Signature

> **set** **activeSort**(`v`): `void`

Defined in: [pages-component/src/controller/data-source-controller.ts:84](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/controller/data-source-controller.ts#L84)

##### Parameters

###### v

`SortColumn` \| `undefined`

##### Returns

`void`

#### Implementation of

[`VizTarget`](../interfaces/VizTarget.md).[`activeSort`](../interfaces/VizTarget.md#activesort)

***

### connector

#### Get Signature

> **get** **connector**(): `SourceConnector` \| `undefined`

Defined in: [pages-component/src/controller/data-source-controller.ts:105](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/controller/data-source-controller.ts#L105)

##### Returns

`SourceConnector` \| `undefined`

#### Set Signature

> **set** **connector**(`c`): `void`

Defined in: [pages-component/src/controller/data-source-controller.ts:106](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/controller/data-source-controller.ts#L106)

##### Parameters

###### c

`SourceConnector` \| `undefined`

##### Returns

`void`

***

### dataSet

#### Get Signature

> **get** **dataSet**(): `TypedDataSet` \| `undefined`

Defined in: [pages-component/src/controller/data-source-controller.ts:64](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/controller/data-source-controller.ts#L64)

##### Returns

`TypedDataSet` \| `undefined`

#### Set Signature

> **set** **dataSet**(`v`): `void`

Defined in: [pages-component/src/controller/data-source-controller.ts:65](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/controller/data-source-controller.ts#L65)

##### Parameters

###### v

`TypedDataSet` \| `undefined`

##### Returns

`void`

#### Implementation of

[`VizTarget`](../interfaces/VizTarget.md).[`dataSet`](../interfaces/VizTarget.md#dataset)

***

### dataSetId

#### Get Signature

> **get** **dataSetId**(): `DataSetId`

Defined in: [pages-component/src/controller/data-source-controller.ts:89](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/controller/data-source-controller.ts#L89)

##### Returns

`DataSetId`

***

### endpoint

#### Get Signature

> **get** **endpoint**(): `string` \| `undefined`

Defined in: [pages-component/src/controller/data-source-controller.ts:91](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/controller/data-source-controller.ts#L91)

##### Returns

`string` \| `undefined`

#### Set Signature

> **set** **endpoint**(`url`): `void`

Defined in: [pages-component/src/controller/data-source-controller.ts:92](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/controller/data-source-controller.ts#L92)

##### Parameters

###### url

`string` \| `undefined`

##### Returns

`void`

***

### error

#### Get Signature

> **get** **error**(): `string`

Defined in: [pages-component/src/controller/data-source-controller.ts:72](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/controller/data-source-controller.ts#L72)

##### Returns

`string`

#### Set Signature

> **set** **error**(`v`): `void`

Defined in: [pages-component/src/controller/data-source-controller.ts:73](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/controller/data-source-controller.ts#L73)

##### Parameters

###### v

`string`

##### Returns

`void`

#### Implementation of

[`VizTarget`](../interfaces/VizTarget.md).[`error`](../interfaces/VizTarget.md#error)

***

### loading

#### Get Signature

> **get** **loading**(): `boolean`

Defined in: [pages-component/src/controller/data-source-controller.ts:55](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/controller/data-source-controller.ts#L55)

##### Returns

`boolean`

#### Set Signature

> **set** **loading**(`v`): `void`

Defined in: [pages-component/src/controller/data-source-controller.ts:56](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/controller/data-source-controller.ts#L56)

##### Parameters

###### v

`boolean`

##### Returns

`void`

#### Implementation of

[`VizTarget`](../interfaces/VizTarget.md).[`loading`](../interfaces/VizTarget.md#loading)

***

### totalRows

#### Get Signature

> **get** **totalRows**(): `number`

Defined in: [pages-component/src/controller/data-source-controller.ts:80](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/controller/data-source-controller.ts#L80)

##### Returns

`number`

#### Set Signature

> **set** **totalRows**(`v`): `void`

Defined in: [pages-component/src/controller/data-source-controller.ts:81](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/controller/data-source-controller.ts#L81)

##### Parameters

###### v

`number`

##### Returns

`void`

#### Implementation of

[`VizTarget`](../interfaces/VizTarget.md).[`totalRows`](../interfaces/VizTarget.md#totalrows)

## Methods

### createSource()

> **createSource**(): `DataSource` \| `undefined`

Defined in: [pages-component/src/controller/data-source-controller.ts:115](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/controller/data-source-controller.ts#L115)

#### Returns

`DataSource` \| `undefined`

***

### dispose()

> **dispose**(): `void`

Defined in: [pages-component/src/controller/data-source-controller.ts:148](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/controller/data-source-controller.ts#L148)

#### Returns

`void`

***

### refresh()

> **refresh**(): `void`

Defined in: [pages-component/src/controller/data-source-controller.ts:138](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/controller/data-source-controller.ts#L138)

#### Returns

`void`

***

### toBinding()

> **toBinding**(): `DataSourceBinding` \| `undefined`

Defined in: [pages-component/src/controller/data-source-controller.ts:127](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/controller/data-source-controller.ts#L127)

#### Returns

`DataSourceBinding` \| `undefined`
