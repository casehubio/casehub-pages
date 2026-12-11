[**@casehubio/graph-renderer**](../README.md)

***

[@casehubio/graph-renderer](../README.md) / DragEndResult

# Type Alias: DragEndResult

> **DragEndResult** = \{ `edgeId`: `string`; `nodeId`: `string`; `sourceCleanup`: [`SourceCleanupStrategy`](SourceCleanupStrategy.md); `type`: `"splice"`; \} \| \{ `bridgeEdge`: \{ `edgeType`: `string`; `sourceId`: `string`; `targetId`: `string`; \}; `edgeId`: `string`; `nodeIds`: `ReadonlySet`\<`string`\>; `type`: `"splice-segment"`; \} \| \{ `type`: `"cancelled"`; \}

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/graph-renderer/src/editing/node-move-coordinator.ts:8](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-renderer/src/editing/node-move-coordinator.ts#L8)
