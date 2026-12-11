[**@casehubio/graph-work-registry**](../README.md)

***

[@casehubio/graph-work-registry](../README.md) / WorkStencilRegistry

# Class: WorkStencilRegistry

Defined in: [registry.ts:26](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-work-registry/src/registry.ts#L26)

## Constructors

### Constructor

> **new WorkStencilRegistry**(`options?`): `WorkStencilRegistry`

Defined in: [registry.ts:33](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-work-registry/src/registry.ts#L33)

#### Parameters

##### options?

###### cacheTtlMs?

`number`

###### fetchFn?

[`FetchFn`](../interfaces/FetchFn.md)

#### Returns

`WorkStencilRegistry`

## Accessors

### size

#### Get Signature

> **get** **size**(): `number`

Defined in: [registry.ts:86](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-work-registry/src/registry.ts#L86)

##### Returns

`number`

## Methods

### clear()

> **clear**(): `void`

Defined in: [registry.ts:90](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-work-registry/src/registry.ts#L90)

#### Returns

`void`

***

### get()

> **get**(`name`): [`WorkStencil`](../interfaces/WorkStencil.md) \| `undefined`

Defined in: [registry.ts:78](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-work-registry/src/registry.ts#L78)

#### Parameters

##### name

`string`

#### Returns

[`WorkStencil`](../interfaces/WorkStencil.md) \| `undefined`

***

### list()

> **list**(): readonly [`WorkStencil`](../interfaces/WorkStencil.md)[]

Defined in: [registry.ts:82](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-work-registry/src/registry.ts#L82)

#### Returns

readonly [`WorkStencil`](../interfaces/WorkStencil.md)[]

***

### load()

> **load**(`urls`): `Promise`\<[`RegistryLoadResult`](../interfaces/RegistryLoadResult.md)\>

Defined in: [registry.ts:38](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-work-registry/src/registry.ts#L38)

#### Parameters

##### urls

readonly `string`[]

#### Returns

`Promise`\<[`RegistryLoadResult`](../interfaces/RegistryLoadResult.md)\>

***

### refreshIfStale()

> **refreshIfStale**(): `Promise`\<[`RegistryLoadResult`](../interfaces/RegistryLoadResult.md) \| `undefined`\>

Defined in: [registry.ts:73](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-work-registry/src/registry.ts#L73)

#### Returns

`Promise`\<[`RegistryLoadResult`](../interfaces/RegistryLoadResult.md) \| `undefined`\>

***

### reload()

> **reload**(): `Promise`\<[`RegistryLoadResult`](../interfaces/RegistryLoadResult.md)\>

Defined in: [registry.ts:44](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-work-registry/src/registry.ts#L44)

#### Returns

`Promise`\<[`RegistryLoadResult`](../interfaces/RegistryLoadResult.md)\>
