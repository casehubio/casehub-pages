[**@casehubio/yaml-core**](../README.md)

***

[@casehubio/yaml-core](../README.md) / TypedMap

# Class: TypedMap

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/typed-values.ts:35](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/typed-values.ts#L35)

## Implements

- [`TypedSchema`](../interfaces/TypedSchema.md)

## Methods

### schema()

> **schema**(): `Record`\<`string`, [`ValueType`](../type-aliases/ValueType.md)\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/typed-values.ts:52](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/typed-values.ts#L52)

#### Returns

`Record`\<`string`, [`ValueType`](../type-aliases/ValueType.md)\>

#### Implementation of

[`TypedSchema`](../interfaces/TypedSchema.md).[`schema`](../interfaces/TypedSchema.md#schema)

***

### typeOf()

> **typeOf**(`name`): [`ValueType`](../type-aliases/ValueType.md) \| `undefined`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/typed-values.ts:44](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/typed-values.ts#L44)

#### Parameters

##### name

`string`

#### Returns

[`ValueType`](../type-aliases/ValueType.md) \| `undefined`

#### Implementation of

[`TypedSchema`](../interfaces/TypedSchema.md).[`typeOf`](../interfaces/TypedSchema.md#typeof)

***

### value()

> **value**(`name`): `unknown`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/typed-values.ts:48](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/typed-values.ts#L48)

#### Parameters

##### name

`string`

#### Returns

`unknown`

***

### fromEntries()

> `static` **fromEntries**(`entries`): `TypedMap`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/typed-values.ts:40](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/typed-values.ts#L40)

#### Parameters

##### entries

`Record`\<`string`, [`TypedEntry`](../interfaces/TypedEntry.md)\>

#### Returns

`TypedMap`
