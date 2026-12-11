[**@casehubio/yaml-core**](../README.md)

***

[@casehubio/yaml-core](../README.md) / ExpressionEngineRegistry

# Interface: ExpressionEngineRegistry

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/expression/expression-engine-registry.ts:6](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/expression/expression-engine-registry.ts#L6)

## Methods

### clearCache()

> **clearCache**(): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/expression/expression-engine-registry.ts:12](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/expression/expression-engine-registry.ts#L12)

#### Returns

`void`

***

### compile()

> **compile**(`type`, `expression`): [`CompiledExpression`](CompiledExpression.md)

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/expression/expression-engine-registry.ts:9](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/expression/expression-engine-registry.ts#L9)

#### Parameters

##### type

`string`

##### expression

`string`

#### Returns

[`CompiledExpression`](CompiledExpression.md)

***

### register()

> **register**(`engine`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/expression/expression-engine-registry.ts:7](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/expression/expression-engine-registry.ts#L7)

#### Parameters

##### engine

[`ExpressionEngine`](ExpressionEngine.md)

#### Returns

`void`

***

### registerDefault()

> **registerDefault**(`context`, `engineType`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/expression/expression-engine-registry.ts:10](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/expression/expression-engine-registry.ts#L10)

#### Parameters

##### context

[`ExpressionContext`](../type-aliases/ExpressionContext.md)

##### engineType

`string`

#### Returns

`void`

***

### resolve()

> **resolve**(`type`): [`ExpressionEngine`](ExpressionEngine.md) \| `undefined`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/expression/expression-engine-registry.ts:8](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/expression/expression-engine-registry.ts#L8)

#### Parameters

##### type

`string`

#### Returns

[`ExpressionEngine`](ExpressionEngine.md) \| `undefined`

***

### resolveDefault()

> **resolveDefault**(`context`): `string` \| `undefined`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/expression/expression-engine-registry.ts:11](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/expression/expression-engine-registry.ts#L11)

#### Parameters

##### context

[`ExpressionContext`](../type-aliases/ExpressionContext.md)

#### Returns

`string` \| `undefined`
