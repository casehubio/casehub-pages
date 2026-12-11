[**@casehubio/pages-component**](../README.md)

***

[@casehubio/pages-component](../README.md) / EventStreamController

# Class: EventStreamController\<T\>

Defined in: [pages-component/src/controller/event-stream-controller.ts:6](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/controller/event-stream-controller.ts#L6)

## Type Parameters

### T

`T` = `unknown`

## Implements

- `ReactiveController`

## Constructors

### Constructor

> **new EventStreamController**\<`T`\>(`host`, `url`, `topics`, `options?`): `EventStreamController`\<`T`\>

Defined in: [pages-component/src/controller/event-stream-controller.ts:9](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/controller/event-stream-controller.ts#L9)

#### Parameters

##### host

`ReactiveControllerHost`

##### url

`string`

##### topics

`string` \| `string`[]

##### options?

`EventStreamOptions`\<`T`\>

#### Returns

`EventStreamController`\<`T`\>

## Accessors

### all

#### Get Signature

> **get** **all**(): readonly `T`[]

Defined in: [pages-component/src/controller/event-stream-controller.ts:27](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/controller/event-stream-controller.ts#L27)

##### Returns

readonly `T`[]

***

### latest

#### Get Signature

> **get** **latest**(): `T` \| `undefined`

Defined in: [pages-component/src/controller/event-stream-controller.ts:23](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/controller/event-stream-controller.ts#L23)

##### Returns

`T` \| `undefined`

***

### status

#### Get Signature

> **get** **status**(): `ConnectionStatus`

Defined in: [pages-component/src/controller/event-stream-controller.ts:31](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/controller/event-stream-controller.ts#L31)

##### Returns

`ConnectionStatus`

## Methods

### hostConnected()

> **hostConnected**(): `void`

Defined in: [pages-component/src/controller/event-stream-controller.ts:35](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/controller/event-stream-controller.ts#L35)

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

Defined in: [pages-component/src/controller/event-stream-controller.ts:39](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/controller/event-stream-controller.ts#L39)

Called when the host is disconnected from the component tree. For custom
element hosts, this corresponds to the `disconnectedCallback()` lifecycle,
which is called the host or an ancestor component is disconnected from the
document.

#### Returns

`void`

#### Implementation of

`ReactiveController.hostDisconnected`
