[**@casehubio/pages-data**](../README.md)

***

[@casehubio/pages-data](../README.md) / ExternalDataSetDef

# Interface: ExternalDataSetDef

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/types.ts:38](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/types.ts#L38)

## Extends

- `ExtractionDef`

## Properties

### accumulate?

> `readonly` `optional` **accumulate?**: `boolean`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/types.ts:23](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/types.ts#L23)

#### Inherited from

`ExtractionDef.accumulate`

***

### body?

> `readonly` `optional` **body?**: `string`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/types.ts:50](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/types.ts#L50)

***

### cacheEnabled?

> `readonly` `optional` **cacheEnabled?**: `boolean`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/types.ts:52](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/types.ts#L52)

***

### cacheMaxRows?

> `readonly` `optional` **cacheMaxRows?**: `number`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/types.ts:53](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/types.ts#L53)

***

### cacheTtl?

> `readonly` `optional` **cacheTtl?**: `string`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/types.ts:55](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/types.ts#L55)

***

### columns?

> `readonly` `optional` **columns?**: readonly [`ExternalColumnDef`](ExternalColumnDef.md)[]

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/types.ts:22](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/types.ts#L22)

#### Inherited from

`ExtractionDef.columns`

***

### content?

> `readonly` `optional` **content?**: `string`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/types.ts:18](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/types.ts#L18)

#### Inherited from

`ExtractionDef.content`

***

### dataPath?

> `readonly` `optional` **dataPath?**: `string`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/types.ts:19](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/types.ts#L19)

#### Inherited from

`ExtractionDef.dataPath`

***

### expression?

> `readonly` `optional` **expression?**: `string`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/types.ts:21](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/types.ts#L21)

#### Inherited from

`ExtractionDef.expression`

***

### form?

> `readonly` `optional` **form?**: `Readonly`\<`Record`\<`string`, `string`\>\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/types.ts:49](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/types.ts#L49)

***

### headers?

> `readonly` `optional` **headers?**: `Readonly`\<`Record`\<`string`, `string`\>\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/types.ts:47](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/types.ts#L47)

***

### join?

> `readonly` `optional` **join?**: readonly [`DataSetId`](../type-aliases/DataSetId.md)[]

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/types.ts:42](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/types.ts#L42)

***

### keyColumn?

> `readonly` `optional` **keyColumn?**: `string`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/types.ts:56](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/types.ts#L56)

***

### method?

> `readonly` `optional` **method?**: [`HttpMethod`](../enumerations/HttpMethod.md)

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/types.ts:46](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/types.ts#L46)

***

### name?

> `readonly` `optional` **name?**: `string`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/types.ts:40](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/types.ts#L40)

***

### query?

> `readonly` `optional` **query?**: `Readonly`\<`Record`\<`string`, `string`\>\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/types.ts:48](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/types.ts#L48)

***

### refreshTime?

> `readonly` `optional` **refreshTime?**: `string`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/types.ts:54](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/types.ts#L54)

***

### serverPagination?

> `readonly` `optional` **serverPagination?**: [`ServerPaginationConfig`](ServerPaginationConfig.md)

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/types.ts:44](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/types.ts#L44)

***

### serverQuery?

> `readonly` `optional` **serverQuery?**: `boolean`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/types.ts:43](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/types.ts#L43)

***

### type?

> `readonly` `optional` **type?**: `string`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/types.ts:20](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/types.ts#L20)

#### Inherited from

`ExtractionDef.type`

***

### url?

> `readonly` `optional` **url?**: `string`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/types.ts:17](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/types.ts#L17)

#### Inherited from

`ExtractionDef.url`

***

### uuid

> `readonly` **uuid**: [`DataSetId`](../type-aliases/DataSetId.md)

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/types.ts:39](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/types.ts#L39)
