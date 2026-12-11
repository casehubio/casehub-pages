[**@casehubio/graph-renderer**](../README.md)

***

[@casehubio/graph-renderer](../README.md) / NodeMoveCoordinator

# Interface: NodeMoveCoordinator

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/graph-renderer/src/editing/node-move-coordinator.ts:14](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-renderer/src/editing/node-move-coordinator.ts#L14)

## Properties

### isActive

> `readonly` **isActive**: `boolean`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/graph-renderer/src/editing/node-move-coordinator.ts:18](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-renderer/src/editing/node-move-coordinator.ts#L18)

## Methods

### activateMove()

> **activateMove**(`nodeId`, `event`, `model`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/graph-renderer/src/editing/node-move-coordinator.ts:15](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-renderer/src/editing/node-move-coordinator.ts#L15)

#### Parameters

##### nodeId

`string`

##### event

`PointerEvent`

##### model

`GraphModel`

#### Returns

`void`

***

### activateSegmentMove()

> **activateSegmentMove**(`subject`, `event`, `model`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/graph-renderer/src/editing/node-move-coordinator.ts:16](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-renderer/src/editing/node-move-coordinator.ts#L16)

#### Parameters

##### subject

`DragSubject` & `object`

##### event

`PointerEvent`

##### model

`GraphModel`

#### Returns

`void`

***

### dispose()

> **dispose**(): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/graph-renderer/src/editing/node-move-coordinator.ts:17](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-renderer/src/editing/node-move-coordinator.ts#L17)

#### Returns

`void`
