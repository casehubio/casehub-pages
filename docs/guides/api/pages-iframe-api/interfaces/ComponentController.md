[**@casehubio/pages-iframe-api**](../README.md)

***

[@casehubio/pages-iframe-api](../README.md) / ComponentController

# Interface: ComponentController

Defined in: [controller/ComponentController.ts:23](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-iframe-api/src/controller/ComponentController.ts#L23)

## Methods

### callFunction()

> **callFunction**(`functionCallRequest`): `Promise`\<`unknown`\>

Defined in: [controller/ComponentController.ts:58](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-iframe-api/src/controller/ComponentController.ts#L58)

#### Parameters

##### functionCallRequest

[`FunctionCallRequest`](FunctionCallRequest.md)

#### Returns

`Promise`\<`unknown`\>

***

### configurationOk()

> **configurationOk**(): `void`

Defined in: [controller/ComponentController.ts:48](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-iframe-api/src/controller/ComponentController.ts#L48)

#### Returns

`void`

***

### filter()

> **filter**(`filterRequest`): `void`

Defined in: [controller/ComponentController.ts:53](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-iframe-api/src/controller/ComponentController.ts#L53)

#### Parameters

##### filterRequest

[`FilterRequest`](FilterRequest.md)

#### Returns

`void`

***

### ready()

> **ready**(): `void`

Defined in: [controller/ComponentController.ts:38](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-iframe-api/src/controller/ComponentController.ts#L38)

#### Returns

`void`

***

### requireConfigurationFix()

> **requireConfigurationFix**(`message`): `void`

Defined in: [controller/ComponentController.ts:43](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-iframe-api/src/controller/ComponentController.ts#L43)

#### Parameters

##### message

`string`

#### Returns

`void`

***

### setOnDataSet()

> **setOnDataSet**(`onDataSet`): `void`

Defined in: [controller/ComponentController.ts:33](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-iframe-api/src/controller/ComponentController.ts#L33)

#### Parameters

##### onDataSet

(`dataSet`, `params?`) => `void`

#### Returns

`void`

***

### setOnInit()

> **setOnInit**(`onInit`): `void`

Defined in: [controller/ComponentController.ts:27](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-iframe-api/src/controller/ComponentController.ts#L27)

#### Parameters

##### onInit

(`params`) => `void`

#### Returns

`void`
