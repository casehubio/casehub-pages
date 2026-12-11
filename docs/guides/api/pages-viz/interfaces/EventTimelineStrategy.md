[**@casehubio/pages-viz**](../README.md)

***

[@casehubio/pages-viz](../README.md) / EventTimelineStrategy

# Interface: EventTimelineStrategy\<T\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-viz/src/components/event-timeline-types.ts:22](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-viz/src/components/event-timeline-types.ts#L22)

## Type Parameters

### T

`T` = `unknown`

## Properties

### defaultLayout

> **defaultLayout**: `EventTimelineLayout`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-viz/src/components/event-timeline-types.ts:25](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-viz/src/components/event-timeline-types.ts#L25)

***

### extractPaginationMeta?

> `optional` **extractPaginationMeta?**: (`raw`) => [`PaginationMeta`](PaginationMeta.md) \| `undefined`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-viz/src/components/event-timeline-types.ts:30](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-viz/src/components/event-timeline-types.ts#L30)

#### Parameters

##### raw

`unknown`

#### Returns

[`PaginationMeta`](PaginationMeta.md) \| `undefined`

***

### filterCategories?

> `optional` **filterCategories?**: `string`[]

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-viz/src/components/event-timeline-types.ts:28](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-viz/src/components/event-timeline-types.ts#L28)

***

### renderDetail?

> `optional` **renderDetail?**: (`node`) => `unknown`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-viz/src/components/event-timeline-types.ts:27](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-viz/src/components/event-timeline-types.ts#L27)

#### Parameters

##### node

[`EventTimelineNode`](EventTimelineNode.md)

#### Returns

`unknown`

***

### renderNode?

> `optional` **renderNode?**: (`node`) => `unknown`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-viz/src/components/event-timeline-types.ts:26](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-viz/src/components/event-timeline-types.ts#L26)

#### Parameters

##### node

[`EventTimelineNode`](EventTimelineNode.md)

#### Returns

`unknown`

***

### supportsPagination?

> `optional` **supportsPagination?**: `boolean`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-viz/src/components/event-timeline-types.ts:29](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-viz/src/components/event-timeline-types.ts#L29)

***

### transformData?

> `optional` **transformData?**: (`raw`) => `T`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-viz/src/components/event-timeline-types.ts:24](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-viz/src/components/event-timeline-types.ts#L24)

#### Parameters

##### raw

`unknown`

#### Returns

`T`

## Methods

### toNodes()

> **toNodes**(`data`): [`EventTimelineNode`](EventTimelineNode.md)[]

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-viz/src/components/event-timeline-types.ts:23](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-viz/src/components/event-timeline-types.ts#L23)

#### Parameters

##### data

`T`

#### Returns

[`EventTimelineNode`](EventTimelineNode.md)[]
