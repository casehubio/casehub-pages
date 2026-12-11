[**@casehubio/yaml-core**](../README.md)

***

[@casehubio/yaml-core](../README.md) / ParameterValidator

# Class: ParameterValidator

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/parameter-validator.ts:167](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/parameter-validator.ts#L167)

## Constructors

### Constructor

> **new ParameterValidator**(): `ParameterValidator`

#### Returns

`ParameterValidator`

## Methods

### validate()

> `static` **validate**(`declared`, `provided`): [`ParameterViolation`](../interfaces/ParameterViolation.md)[]

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/parameter-validator.ts:168](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/parameter-validator.ts#L168)

#### Parameters

##### declared

`Record`\<`string`, [`YamlModuleParameter`](../interfaces/YamlModuleParameter.md)\>

##### provided

`Record`\<`string`, `string`\>

#### Returns

[`ParameterViolation`](../interfaces/ParameterViolation.md)[]

***

### validateOrThrow()

> `static` **validateOrThrow**(`declared`, `provided`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/parameter-validator.ts:210](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/parameter-validator.ts#L210)

#### Parameters

##### declared

`Record`\<`string`, [`YamlModuleParameter`](../interfaces/YamlModuleParameter.md)\>

##### provided

`Record`\<`string`, `string`\>

#### Returns

`void`
