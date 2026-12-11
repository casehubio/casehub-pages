[**@casehubio/graph-renderer**](../README.md)

***

[@casehubio/graph-renderer](../README.md) / GraphEdit

# Type Alias: GraphEdit

> **GraphEdit** = \{ `id?`: `string`; `nodeType`: `string`; `properties?`: `Readonly`\<`Record`\<`string`, `unknown`\>\>; `type`: `"addNode"`; \} \| \{ `nodeId`: `string`; `strategy`: [`DeleteStrategy`](DeleteStrategy.md); `type`: `"removeNode"`; \} \| \{ `edgeType?`: `string`; `sourceId`: `string`; `targetId`: `string`; `type`: `"addEdge"`; \} \| \{ `edgeId`: `string`; `type`: `"removeEdge"`; \} \| \{ `edgeId`: `string`; `endpoints`: \{ `source?`: `string`; `target?`: `string`; \}; `type`: `"reconnectEdge"`; \} \| \{ `edgeId`: `string`; `insertNodeType`: `string`; `type`: `"splitEdge"`; \} \| \{ `edgeId`: `string`; `nodeId`: `string`; `sourceCleanup`: [`SourceCleanupStrategy`](SourceCleanupStrategy.md); `type`: `"moveNodeToEdge"`; \} \| \{ `bridgeEdge?`: \{ `edgeType`: `string`; `sourceId`: `string`; `targetId`: `string`; \}; `nodeIds`: `ReadonlySet`\<`string`\>; `type`: `"removeSegment"`; \} \| \{ `bridgeEdge`: \{ `edgeType`: `string`; `sourceId`: `string`; `targetId`: `string`; \}; `edgeId`: `string`; `entryNodeId`: `string`; `exitNodeId`: `string`; `nodeIds`: `ReadonlySet`\<`string`\>; `type`: `"moveSegmentToEdge"`; \} \| \{ `edits`: readonly `GraphEdit`[]; `type`: `"compound"`; \}

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/graph-renderer/src/editing/types.ts:49](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-renderer/src/editing/types.ts#L49)
