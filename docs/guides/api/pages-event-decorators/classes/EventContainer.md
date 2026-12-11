[**@casehubio/pages-event-decorators**](../README.md)

***

[@casehubio/pages-event-decorators](../README.md) / EventContainer

# Class: EventContainer

Defined in: [event-container.ts:20](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-event-decorators/src/event-container.ts#L20)

## Constructors

### Constructor

> **new EventContainer**(`config`): `EventContainer`

Defined in: [event-container.ts:27](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-event-decorators/src/event-container.ts#L27)

#### Parameters

##### config

[`EventContainerConfig`](../interfaces/EventContainerConfig.md)

#### Returns

`EventContainer`

## Methods

### getInstance()

> **getInstance**\<`T`\>(`clazz`): `T`

Defined in: [event-container.ts:101](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-event-decorators/src/event-container.ts#L101)

#### Type Parameters

##### T

`T`

#### Parameters

##### clazz

new (...`args`) => `T`

#### Returns

`T`

***

### register()

> **register**(...`classes`): `void`

Defined in: [event-container.ts:31](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-event-decorators/src/event-container.ts#L31)

#### Parameters

##### classes

...`Constructor`[]

#### Returns

`void`

***

### start()

> **start**(): `void`

Defined in: [event-container.ts:68](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-event-decorators/src/event-container.ts#L68)

#### Returns

`void`

***

### stop()

> **stop**(): `void`

Defined in: [event-container.ts:92](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-event-decorators/src/event-container.ts#L92)

#### Returns

`void`
