[**@casehubio/pages-runtime**](../README.md)

***

[@casehubio/pages-runtime](../README.md) / DetachRegistry

# Class: DetachRegistry

Defined in: [pages-runtime/src/detach/detach-registry.ts:3](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/detach/detach-registry.ts#L3)

## Constructors

### Constructor

> **new DetachRegistry**(): `DetachRegistry`

#### Returns

`DetachRegistry`

## Methods

### disposeAll()

> **disposeAll**(): `void`

Defined in: [pages-runtime/src/detach/detach-registry.ts:23](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/detach/detach-registry.ts#L23)

#### Returns

`void`

***

### forEach()

> **forEach**(`fn`): `void`

Defined in: [pages-runtime/src/detach/detach-registry.ts:30](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/detach/detach-registry.ts#L30)

#### Parameters

##### fn

(`controller`, `id`) => `void`

#### Returns

`void`

***

### get()

> **get**(`id`): [`DetachController`](DetachController.md) \| `undefined`

Defined in: [pages-runtime/src/detach/detach-registry.ts:8](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/detach/detach-registry.ts#L8)

#### Parameters

##### id

`string`

#### Returns

[`DetachController`](DetachController.md) \| `undefined`

***

### has()

> **has**(`id`): `boolean`

Defined in: [pages-runtime/src/detach/detach-registry.ts:6](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/detach/detach-registry.ts#L6)

#### Parameters

##### id

`string`

#### Returns

`boolean`

***

### reattachAll()

> **reattachAll**(): `void`

Defined in: [pages-runtime/src/detach/detach-registry.ts:16](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/detach/detach-registry.ts#L16)

#### Returns

`void`

***

### register()

> **register**(`id`, `controller`): `void`

Defined in: [pages-runtime/src/detach/detach-registry.ts:10](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/detach/detach-registry.ts#L10)

#### Parameters

##### id

`string`

##### controller

[`DetachController`](DetachController.md)

#### Returns

`void`

***

### remove()

> **remove**(`id`): `void`

Defined in: [pages-runtime/src/detach/detach-registry.ts:14](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/detach/detach-registry.ts#L14)

#### Parameters

##### id

`string`

#### Returns

`void`
