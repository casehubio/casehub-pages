[**@casehubio/pages-lsp**](../README.md)

***

[@casehubio/pages-lsp](../README.md) / FormatRegistration

# Interface: FormatRegistration

Defined in: [types.ts:22](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-lsp/src/types.ts#L22)

## Properties

### contentDetector?

> `optional` **contentDetector?**: (`inspector`) => `boolean`

Defined in: [types.ts:25](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-lsp/src/types.ts#L25)

#### Parameters

##### inspector

[`DocumentInspector`](DocumentInspector.md)

#### Returns

`boolean`

***

### documentSchema

> **documentSchema**: `ZodType`

Defined in: [types.ts:26](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-lsp/src/types.ts#L26)

***

### extensions

> **extensions**: `string`[]

Defined in: [types.ts:24](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-lsp/src/types.ts#L24)

***

### formatId

> **formatId**: `string`

Defined in: [types.ts:23](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-lsp/src/types.ts#L23)

***

### refactoringCapabilities?

> `optional` **refactoringCapabilities?**: `RefactoringCaps`

Defined in: [types.ts:28](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-lsp/src/types.ts#L28)

***

### symbolExtractor?

> `optional` **symbolExtractor?**: (`content`) => [`SymbolOccurrence`](SymbolOccurrence.md)[]

Defined in: [types.ts:29](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-lsp/src/types.ts#L29)

#### Parameters

##### content

`string`

#### Returns

[`SymbolOccurrence`](SymbolOccurrence.md)[]

***

### variantDispatchers?

> `optional` **variantDispatchers?**: `Map`\<`string`, [`VariantDispatch`](VariantDispatch.md)\>

Defined in: [types.ts:27](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-lsp/src/types.ts#L27)
