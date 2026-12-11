[**@casehubio/yaml-core**](../README.md)

***

[@casehubio/yaml-core](../README.md) / JqExpressionEngine

# Class: JqExpressionEngine

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/expression/jq-expression-engine.ts:7](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/expression/jq-expression-engine.ts#L7)

## Implements

- [`ExpressionEngine`](../interfaces/ExpressionEngine.md)

## Constructors

### Constructor

> **new JqExpressionEngine**(): `JqExpressionEngine`

#### Returns

`JqExpressionEngine`

## Properties

### type

> `readonly` **type**: `"jq"` = `'jq'`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/expression/jq-expression-engine.ts:8](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/expression/jq-expression-engine.ts#L8)

#### Implementation of

[`ExpressionEngine`](../interfaces/ExpressionEngine.md).[`type`](../interfaces/ExpressionEngine.md#type)

## Methods

### compile()

> **compile**(`expression`): [`CompiledExpression`](../interfaces/CompiledExpression.md)

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/expression/jq-expression-engine.ts:10](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/expression/jq-expression-engine.ts#L10)

#### Parameters

##### expression

`string`

#### Returns

[`CompiledExpression`](../interfaces/CompiledExpression.md)

#### Implementation of

[`ExpressionEngine`](../interfaces/ExpressionEngine.md).[`compile`](../interfaces/ExpressionEngine.md#compile)

***

### validate()

> **validate**(`expression`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/expression/jq-expression-engine.ts:21](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/expression/jq-expression-engine.ts#L21)

#### Parameters

##### expression

`string`

#### Returns

`void`

#### Implementation of

[`ExpressionEngine`](../interfaces/ExpressionEngine.md).[`validate`](../interfaces/ExpressionEngine.md#validate)
