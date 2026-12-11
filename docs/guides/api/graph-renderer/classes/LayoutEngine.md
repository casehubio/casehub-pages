[**@casehubio/graph-renderer**](../README.md)

***

[@casehubio/graph-renderer](../README.md) / LayoutEngine

# Class: LayoutEngine

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/graph-renderer/src/layout/engine.ts:41](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-renderer/src/layout/engine.ts#L41)

## Constructors

### Constructor

> **new LayoutEngine**(): `LayoutEngine`

#### Returns

`LayoutEngine`

## Methods

### elkOptions()

> **elkOptions**(`strategy`): [`ElkLayoutOptions`](../interfaces/ElkLayoutOptions.md)

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/graph-renderer/src/layout/engine.ts:149](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-renderer/src/layout/engine.ts#L149)

#### Parameters

##### strategy

[`LayoutStrategy`](../type-aliases/LayoutStrategy.md)

#### Returns

[`ElkLayoutOptions`](../interfaces/ElkLayoutOptions.md)

***

### postLayout()

> **postLayout**(`nodes`, `edges`, `facts`, `options?`): [`PostLayoutResult`](../interfaces/PostLayoutResult.md)

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/graph-renderer/src/layout/engine.ts:77](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-renderer/src/layout/engine.ts#L77)

#### Parameters

##### nodes

[`LayoutNode`](../interfaces/LayoutNode.md)[]

##### edges

[`LayoutEdge`](../interfaces/LayoutEdge.md)[]

##### facts

[`FactBase`](../interfaces/FactBase.md)

##### options?

###### explain?

`boolean`

#### Returns

[`PostLayoutResult`](../interfaces/PostLayoutResult.md)

***

### preLayout()

> **preLayout**(`model`): [`PreLayoutResult`](../interfaces/PreLayoutResult.md)

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/graph-renderer/src/layout/engine.ts:52](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-renderer/src/layout/engine.ts#L52)

#### Parameters

##### model

`GraphModel`

#### Returns

[`PreLayoutResult`](../interfaces/PreLayoutResult.md)

***

### register()

> **register**(`item`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/graph-renderer/src/layout/engine.ts:46](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-renderer/src/layout/engine.ts#L46)

#### Parameters

##### item

[`ClassificationRule`](../interfaces/ClassificationRule.md) \| [`LayoutRule`](../interfaces/LayoutRule.md) \| [`HardConstraint`](../interfaces/HardConstraint.md)

#### Returns

`void`

***

### validateComposition()

> **validateComposition**(`facts`): [`CompositionReport`](../interfaces/CompositionReport.md)

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/graph-renderer/src/layout/engine.ts:96](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-renderer/src/layout/engine.ts#L96)

#### Parameters

##### facts

[`FactBase`](../interfaces/FactBase.md)

#### Returns

[`CompositionReport`](../interfaces/CompositionReport.md)
