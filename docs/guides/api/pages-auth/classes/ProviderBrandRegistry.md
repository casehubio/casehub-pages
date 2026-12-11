[**@casehubio/pages-auth**](../README.md)

***

[@casehubio/pages-auth](../README.md) / ProviderBrandRegistry

# Class: ProviderBrandRegistry

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-auth/src/controllers/provider-brand-registry.ts:19](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-auth/src/controllers/provider-brand-registry.ts#L19)

## Constructors

### Constructor

> **new ProviderBrandRegistry**(`defaults?`): `ProviderBrandRegistry`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-auth/src/controllers/provider-brand-registry.ts:22](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-auth/src/controllers/provider-brand-registry.ts#L22)

#### Parameters

##### defaults?

`Map`\<`string`, [`ProviderBrand`](../interfaces/ProviderBrand.md)\>

#### Returns

`ProviderBrandRegistry`

## Methods

### get()

> **get**(`providerId`): [`ProviderBrand`](../interfaces/ProviderBrand.md) \| `null`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-auth/src/controllers/provider-brand-registry.ts:26](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-auth/src/controllers/provider-brand-registry.ts#L26)

#### Parameters

##### providerId

`string`

#### Returns

[`ProviderBrand`](../interfaces/ProviderBrand.md) \| `null`

***

### has()

> **has**(`providerId`): `boolean`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-auth/src/controllers/provider-brand-registry.ts:34](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-auth/src/controllers/provider-brand-registry.ts#L34)

#### Parameters

##### providerId

`string`

#### Returns

`boolean`

***

### register()

> **register**(`providerId`, `brand`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-auth/src/controllers/provider-brand-registry.ts:30](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-auth/src/controllers/provider-brand-registry.ts#L30)

#### Parameters

##### providerId

`string`

##### brand

[`ProviderBrand`](../interfaces/ProviderBrand.md)

#### Returns

`void`
