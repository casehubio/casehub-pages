[**@casehubio/pages-data**](../README.md)

***

[@casehubio/pages-data](../README.md) / FetchSourceOptions

# Interface: FetchSourceOptions

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/sources/fetch-source.ts:6](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/sources/fetch-source.ts#L6)

## Properties

### body?

> `readonly` `optional` **body?**: `string`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/sources/fetch-source.ts:9](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/sources/fetch-source.ts#L9)

***

### columns?

> `readonly` `optional` **columns?**: readonly [`ExternalColumnDef`](ExternalColumnDef.md)[]

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/sources/fetch-source.ts:11](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/sources/fetch-source.ts#L11)

***

### dataPath?

> `readonly` `optional` **dataPath?**: `string`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/sources/fetch-source.ts:12](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/sources/fetch-source.ts#L12)

***

### fetchFn?

> `readonly` `optional` **fetchFn?**: \{(`input`, `init?`): `Promise`\<`Response`\>; (`input`, `init?`): `Promise`\<`Response`\>; \}

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/sources/fetch-source.ts:10](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/sources/fetch-source.ts#L10)

#### Call Signature

> (`input`, `init?`): `Promise`\<`Response`\>

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Window/fetch)

##### Parameters

###### input

`RequestInfo` \| `URL`

###### init?

`RequestInit`

##### Returns

`Promise`\<`Response`\>

#### Call Signature

> (`input`, `init?`): `Promise`\<`Response`\>

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Window/fetch)

##### Parameters

###### input

`string` \| `Request` \| `URL`

###### init?

`RequestInit`

##### Returns

`Promise`\<`Response`\>

***

### headers?

> `readonly` `optional` **headers?**: `Record`\<`string`, `string`\> \| (() => `Record`\<`string`, `string`\>)

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/sources/fetch-source.ts:8](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/sources/fetch-source.ts#L8)

***

### method?

> `readonly` `optional` **method?**: `string`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/sources/fetch-source.ts:7](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/sources/fetch-source.ts#L7)

***

### totalPath?

> `readonly` `optional` **totalPath?**: `string`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/sources/fetch-source.ts:13](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/sources/fetch-source.ts#L13)
