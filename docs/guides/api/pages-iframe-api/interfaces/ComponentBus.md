[**@casehubio/pages-iframe-api**](../README.md)

***

[@casehubio/pages-iframe-api](../README.md) / ComponentBus

# Interface: ComponentBus

Defined in: [controller/ComponentBus.ts:19](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-iframe-api/src/controller/ComponentBus.ts#L19)

## Methods

### destroy()

> **destroy**(): `void`

Defined in: [controller/ComponentBus.ts:23](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-iframe-api/src/controller/ComponentBus.ts#L23)

#### Returns

`void`

***

### send()

> **send**(`componentId`, `message`): `void`

Defined in: [controller/ComponentBus.ts:21](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-iframe-api/src/controller/ComponentBus.ts#L21)

#### Parameters

##### componentId

`string`

##### message

[`ComponentMessage`](ComponentMessage.md)

#### Returns

`void`

***

### setListener()

> **setListener**(`onMessage`): `void`

Defined in: [controller/ComponentBus.ts:22](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-iframe-api/src/controller/ComponentBus.ts#L22)

#### Parameters

##### onMessage

(`message`) => `void`

#### Returns

`void`

***

### start()

> **start**(): `void`

Defined in: [controller/ComponentBus.ts:20](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-iframe-api/src/controller/ComponentBus.ts#L20)

#### Returns

`void`
