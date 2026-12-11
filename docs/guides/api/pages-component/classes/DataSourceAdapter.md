[**@casehubio/pages-component**](../README.md)

***

[@casehubio/pages-component](../README.md) / DataSourceAdapter

# Class: DataSourceAdapter

Defined in: [pages-component/src/controller/data-source-adapter.ts:9](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/controller/data-source-adapter.ts#L9)

## Implements

- `ReactiveController`

## Constructors

### Constructor

> **new DataSourceAdapter**(`host`, `options?`): `DataSourceAdapter`

Defined in: [pages-component/src/controller/data-source-adapter.ts:12](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/controller/data-source-adapter.ts#L12)

#### Parameters

##### host

`ReactiveControllerHost`

##### options?

[`DataSourceControllerOptions`](../interfaces/DataSourceControllerOptions.md)

#### Returns

`DataSourceAdapter`

## Properties

### controller

> `readonly` **controller**: [`DataSourceController`](DataSourceController.md)

Defined in: [pages-component/src/controller/data-source-adapter.ts:10](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/controller/data-source-adapter.ts#L10)

## Accessors

### dataSet

#### Get Signature

> **get** **dataSet**(): `TypedDataSet` \| `undefined`

Defined in: [pages-component/src/controller/data-source-adapter.ts:33](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/controller/data-source-adapter.ts#L33)

##### Returns

`TypedDataSet` \| `undefined`

#### Set Signature

> **set** **dataSet**(`v`): `void`

Defined in: [pages-component/src/controller/data-source-adapter.ts:34](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/controller/data-source-adapter.ts#L34)

##### Parameters

###### v

`TypedDataSet` \| `undefined`

##### Returns

`void`

***

### endpoint

#### Get Signature

> **get** **endpoint**(): `string` \| `undefined`

Defined in: [pages-component/src/controller/data-source-adapter.ts:26](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/controller/data-source-adapter.ts#L26)

##### Returns

`string` \| `undefined`

#### Set Signature

> **set** **endpoint**(`v`): `void`

Defined in: [pages-component/src/controller/data-source-adapter.ts:27](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/controller/data-source-adapter.ts#L27)

##### Parameters

###### v

`string` \| `undefined`

##### Returns

`void`

***

### error

#### Get Signature

> **get** **error**(): `string`

Defined in: [pages-component/src/controller/data-source-adapter.ts:31](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/controller/data-source-adapter.ts#L31)

##### Returns

`string`

#### Set Signature

> **set** **error**(`v`): `void`

Defined in: [pages-component/src/controller/data-source-adapter.ts:32](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/controller/data-source-adapter.ts#L32)

##### Parameters

###### v

`string`

##### Returns

`void`

***

### loading

#### Get Signature

> **get** **loading**(): `boolean`

Defined in: [pages-component/src/controller/data-source-adapter.ts:29](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/controller/data-source-adapter.ts#L29)

##### Returns

`boolean`

#### Set Signature

> **set** **loading**(`v`): `void`

Defined in: [pages-component/src/controller/data-source-adapter.ts:30](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/controller/data-source-adapter.ts#L30)

##### Parameters

###### v

`boolean`

##### Returns

`void`

## Methods

### dispose()

> **dispose**(): `void`

Defined in: [pages-component/src/controller/data-source-adapter.ts:45](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/controller/data-source-adapter.ts#L45)

#### Returns

`void`

***

### hostConnected()

> **hostConnected**(): `void`

Defined in: [pages-component/src/controller/data-source-adapter.ts:36](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/controller/data-source-adapter.ts#L36)

Called when the host is connected to the component tree. For custom
element hosts, this corresponds to the `connectedCallback()` lifecycle,
which is only called when the component is connected to the document.

#### Returns

`void`

#### Implementation of

`ReactiveController.hostConnected`

***

### hostDisconnected()

> **hostDisconnected**(): `void`

Defined in: [pages-component/src/controller/data-source-adapter.ts:40](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/controller/data-source-adapter.ts#L40)

Called when the host is disconnected from the component tree. For custom
element hosts, this corresponds to the `disconnectedCallback()` lifecycle,
which is called the host or an ancestor component is disconnected from the
document.

#### Returns

`void`

#### Implementation of

`ReactiveController.hostDisconnected`

***

### refresh()

> **refresh**(): `void`

Defined in: [pages-component/src/controller/data-source-adapter.ts:44](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/controller/data-source-adapter.ts#L44)

#### Returns

`void`
