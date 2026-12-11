[**@casehubio/pages-data**](../README.md)

***

[@casehubio/pages-data](../README.md) / ResultColumn

# Type Alias: ResultColumn

> **ResultColumn** = \{ `columnId`: [`ColumnId`](ColumnId.md); `kind`: `"key"`; `sourceId`: [`ColumnId`](ColumnId.md); \} \| \{ `columnId`: [`ColumnId`](ColumnId.md); `fn`: [`Aggregation`](Aggregation.md); `kind`: `"aggregate"`; `sourceId`: [`ColumnId`](ColumnId.md); \} \| \{ `columnId`: [`ColumnId`](ColumnId.md); `kind`: `"select"`; `sourceId`: [`ColumnId`](ColumnId.md); \}

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/group.ts:19](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/group.ts#L19)
