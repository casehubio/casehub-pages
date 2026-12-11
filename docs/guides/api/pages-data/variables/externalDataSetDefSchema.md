[**@casehubio/pages-data**](../README.md)

***

[@casehubio/pages-data](../README.md) / externalDataSetDefSchema

# Variable: externalDataSetDefSchema

> `const` **externalDataSetDefSchema**: `ZodObject`\<\{ `accumulate`: `ZodOptional`\<`ZodBoolean`\>; `body`: `ZodOptional`\<`ZodString`\>; `cacheEnabled`: `ZodOptional`\<`ZodBoolean`\>; `cacheMaxRows`: `ZodOptional`\<`ZodNumber`\>; `columns`: `ZodOptional`\<`ZodArray`\<`ZodObject`\<\{ `id`: `ZodString`; `name`: `ZodOptional`\<`ZodString`\>; `type`: `ZodEnum`\<*typeof* [`ColumnType`](../enumerations/ColumnType.md)\>; \}, `$strip`\>\>\>; `content`: `ZodOptional`\<`ZodString`\>; `dataPath`: `ZodOptional`\<`ZodString`\>; `expression`: `ZodOptional`\<`ZodString`\>; `form`: `ZodOptional`\<`ZodRecord`\<`ZodString`, `ZodString`\>\>; `headers`: `ZodOptional`\<`ZodRecord`\<`ZodString`, `ZodString`\>\>; `join`: `ZodOptional`\<`ZodArray`\<`ZodString`\>\>; `keyColumn`: `ZodOptional`\<`ZodString`\>; `method`: `ZodOptional`\<`ZodEnum`\<*typeof* [`HttpMethod`](../enumerations/HttpMethod.md)\>\>; `name`: `ZodOptional`\<`ZodString`\>; `query`: `ZodOptional`\<`ZodRecord`\<`ZodString`, `ZodString`\>\>; `refreshTime`: `ZodOptional`\<`ZodString`\>; `serverPagination`: `ZodOptional`\<`ZodObject`\<\{ `defaultPageSize`: `ZodNumber`; `filterParam`: `ZodOptional`\<`ZodString`\>; `limitParam`: `ZodString`; `maxCachedPages`: `ZodOptional`\<`ZodNumber`\>; `offsetParam`: `ZodString`; `orderParam`: `ZodOptional`\<`ZodString`\>; `sortParam`: `ZodOptional`\<`ZodString`\>; `totalPath`: `ZodOptional`\<`ZodString`\>; \}, `$strip`\>\>; `serverQuery`: `ZodOptional`\<`ZodBoolean`\>; `type`: `ZodOptional`\<`ZodString`\>; `url`: `ZodOptional`\<`ZodString`\>; `uuid`: `ZodString`; \}, `$strip`\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/schema.ts:22](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/schema.ts#L22)
