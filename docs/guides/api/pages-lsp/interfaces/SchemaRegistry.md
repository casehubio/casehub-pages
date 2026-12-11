[**@casehubio/pages-lsp**](../README.md)

***

[@casehubio/pages-lsp](../README.md) / SchemaRegistry

# Interface: SchemaRegistry

Defined in: [types.ts:32](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-lsp/src/types.ts#L32)

## Methods

### detect()

> **detect**(`uri`, `content`): [`FormatRegistration`](FormatRegistration.md) \| `undefined`

Defined in: [types.ts:34](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-lsp/src/types.ts#L34)

#### Parameters

##### uri

`string`

##### content

`string`

#### Returns

[`FormatRegistration`](FormatRegistration.md) \| `undefined`

***

### getSchema()

> **getSchema**(`formatId`): `ZodType`

Defined in: [types.ts:35](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-lsp/src/types.ts#L35)

#### Parameters

##### formatId

`string`

#### Returns

`ZodType`

***

### getVariantSchema()

> **getVariantSchema**(`formatId`, `path`, `variantKey`): `ZodType`\<`unknown`, `unknown`, `$ZodTypeInternals`\<`unknown`, `unknown`\>\> \| `undefined`

Defined in: [types.ts:36](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-lsp/src/types.ts#L36)

#### Parameters

##### formatId

`string`

##### path

`string`

##### variantKey

`string`

#### Returns

`ZodType`\<`unknown`, `unknown`, `$ZodTypeInternals`\<`unknown`, `unknown`\>\> \| `undefined`

***

### register()

> **register**(`format`): `void`

Defined in: [types.ts:33](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-lsp/src/types.ts#L33)

#### Parameters

##### format

[`FormatRegistration`](FormatRegistration.md)

#### Returns

`void`
