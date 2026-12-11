[**@casehubio/yaml-core**](../README.md)

***

[@casehubio/yaml-core](../README.md) / JsExpressionEngine

# Class: JsExpressionEngine

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/expression/js-expression-engine.ts:4](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/expression/js-expression-engine.ts#L4)

## Implements

- [`ExpressionEngine`](../interfaces/ExpressionEngine.md)

## Constructors

### Constructor

> **new JsExpressionEngine**(): `JsExpressionEngine`

#### Returns

`JsExpressionEngine`

## Properties

### type

> `readonly` **type**: `"js"` = `'js'`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/expression/js-expression-engine.ts:5](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/expression/js-expression-engine.ts#L5)

#### Implementation of

[`ExpressionEngine`](../interfaces/ExpressionEngine.md).[`type`](../interfaces/ExpressionEngine.md#type)

## Methods

### compile()

> **compile**(`expression`): [`CompiledExpression`](../interfaces/CompiledExpression.md)

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/expression/js-expression-engine.ts:7](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/expression/js-expression-engine.ts#L7)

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

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/expression/js-expression-engine.ts:20](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/expression/js-expression-engine.ts#L20)

#### Parameters

##### expression

`string`

#### Returns

`void`

#### Implementation of

[`ExpressionEngine`](../interfaces/ExpressionEngine.md).[`validate`](../interfaces/ExpressionEngine.md#validate)
