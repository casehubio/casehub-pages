[**@casehubio/yaml-core**](../README.md)

***

[@casehubio/yaml-core](../README.md) / DefaultExpressionEngineRegistry

# Class: DefaultExpressionEngineRegistry

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/expression/expression-engine-registry.ts:15](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/expression/expression-engine-registry.ts#L15)

## Implements

- [`ExpressionEngineRegistry`](../interfaces/ExpressionEngineRegistry.md)

## Constructors

### Constructor

> **new DefaultExpressionEngineRegistry**(): `DefaultExpressionEngineRegistry`

#### Returns

`DefaultExpressionEngineRegistry`

## Methods

### clearCache()

> **clearCache**(): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/expression/expression-engine-registry.ts:49](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/expression/expression-engine-registry.ts#L49)

#### Returns

`void`

#### Implementation of

[`ExpressionEngineRegistry`](../interfaces/ExpressionEngineRegistry.md).[`clearCache`](../interfaces/ExpressionEngineRegistry.md#clearcache)

***

### compile()

> **compile**(`type`, `expression`): [`CompiledExpression`](../interfaces/CompiledExpression.md)

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/expression/expression-engine-registry.ts:28](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/expression/expression-engine-registry.ts#L28)

#### Parameters

##### type

`string`

##### expression

`string`

#### Returns

[`CompiledExpression`](../interfaces/CompiledExpression.md)

#### Implementation of

[`ExpressionEngineRegistry`](../interfaces/ExpressionEngineRegistry.md).[`compile`](../interfaces/ExpressionEngineRegistry.md#compile)

***

### register()

> **register**(`engine`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/expression/expression-engine-registry.ts:20](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/expression/expression-engine-registry.ts#L20)

#### Parameters

##### engine

[`ExpressionEngine`](../interfaces/ExpressionEngine.md)

#### Returns

`void`

#### Implementation of

[`ExpressionEngineRegistry`](../interfaces/ExpressionEngineRegistry.md).[`register`](../interfaces/ExpressionEngineRegistry.md#register)

***

### registerDefault()

> **registerDefault**(`context`, `engineType`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/expression/expression-engine-registry.ts:41](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/expression/expression-engine-registry.ts#L41)

#### Parameters

##### context

[`ExpressionContext`](../type-aliases/ExpressionContext.md)

##### engineType

`string`

#### Returns

`void`

#### Implementation of

[`ExpressionEngineRegistry`](../interfaces/ExpressionEngineRegistry.md).[`registerDefault`](../interfaces/ExpressionEngineRegistry.md#registerdefault)

***

### resolve()

> **resolve**(`type`): [`ExpressionEngine`](../interfaces/ExpressionEngine.md) \| `undefined`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/expression/expression-engine-registry.ts:24](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/expression/expression-engine-registry.ts#L24)

#### Parameters

##### type

`string`

#### Returns

[`ExpressionEngine`](../interfaces/ExpressionEngine.md) \| `undefined`

#### Implementation of

[`ExpressionEngineRegistry`](../interfaces/ExpressionEngineRegistry.md).[`resolve`](../interfaces/ExpressionEngineRegistry.md#resolve)

***

### resolveDefault()

> **resolveDefault**(`context`): `string` \| `undefined`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/expression/expression-engine-registry.ts:45](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/expression/expression-engine-registry.ts#L45)

#### Parameters

##### context

[`ExpressionContext`](../type-aliases/ExpressionContext.md)

#### Returns

`string` \| `undefined`

#### Implementation of

[`ExpressionEngineRegistry`](../interfaces/ExpressionEngineRegistry.md).[`resolveDefault`](../interfaces/ExpressionEngineRegistry.md#resolvedefault)
