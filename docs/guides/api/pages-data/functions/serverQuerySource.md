[**@casehubio/pages-data**](../README.md)

***

[@casehubio/pages-data](../README.md) / serverQuerySource

# Function: serverQuerySource()

> **serverQuerySource**(`endpoint`, `dataSetId`, `options?`, `fetchFn?`): [`DataSource`](../interfaces/DataSource.md)

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/sources/server-query-source.ts:22](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/sources/server-query-source.ts#L22)

Creates a DataSource that fetches data via server-side SQL query.

Wraps the existing ServerQueryClient. The server executes the query and
returns typed results.

## Parameters

### endpoint

`string`

Server query endpoint URL

### dataSetId

[`DataSetId`](../type-aliases/DataSetId.md)

Dataset ID to query for

### options?

[`ServerQuerySourceOptions`](../interfaces/ServerQuerySourceOptions.md)

Optional auth token function and operations

### fetchFn?

\{(`input`, `init?`): `Promise`\<`Response`\>; (`input`, `init?`): `Promise`\<`Response`\>; \}

Optional fetch override for testing

## Returns

[`DataSource`](../interfaces/DataSource.md)
