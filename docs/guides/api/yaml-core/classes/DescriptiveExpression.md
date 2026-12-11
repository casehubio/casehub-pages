[**@casehubio/yaml-core**](../README.md)

***

[@casehubio/yaml-core](../README.md) / DescriptiveExpression

# Class: DescriptiveExpression

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/expression/compiled-expression.ts:13](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/expression/compiled-expression.ts#L13)

## Implements

- [`CompiledExpression`](../interfaces/CompiledExpression.md)\<[`ExpressionDescription`](../interfaces/ExpressionDescription.md)\>

## Constructors

### Constructor

> **new DescriptiveExpression**(`requestedType`, `expression`): `DescriptiveExpression`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/expression/compiled-expression.ts:16](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/expression/compiled-expression.ts#L16)

#### Parameters

##### requestedType

`string`

##### expression

`string`

#### Returns

`DescriptiveExpression`

## Properties

### type

> `readonly` **type**: `"descriptive"` = `'descriptive'`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/expression/compiled-expression.ts:14](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/expression/compiled-expression.ts#L14)

#### Implementation of

[`CompiledExpression`](../interfaces/CompiledExpression.md).[`type`](../interfaces/CompiledExpression.md#type)

## Methods

### eval()

> **eval**(`context`): [`ExpressionDescription`](../interfaces/ExpressionDescription.md)

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/expression/compiled-expression.ts:21](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/expression/compiled-expression.ts#L21)

#### Parameters

##### context

`Record`\<`string`, `unknown`\>

#### Returns

[`ExpressionDescription`](../interfaces/ExpressionDescription.md)

#### Implementation of

[`CompiledExpression`](../interfaces/CompiledExpression.md).[`eval`](../interfaces/CompiledExpression.md#eval)
