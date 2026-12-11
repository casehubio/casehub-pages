[**@casehubio/pages-data**](../README.md)

***

[@casehubio/pages-data](../README.md) / MutableRestSourceOptions

# Interface: MutableRestSourceOptions

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/sources/mutable-rest-source.ts:28](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/sources/mutable-rest-source.ts#L28)

## Properties

### columns?

> `readonly` `optional` **columns?**: readonly [`ExternalColumnDef`](ExternalColumnDef.md)[]

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/sources/mutable-rest-source.ts:29](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/sources/mutable-rest-source.ts#L29)

***

### dataPath?

> `readonly` `optional` **dataPath?**: `string`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/sources/mutable-rest-source.ts:30](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/sources/mutable-rest-source.ts#L30)

***

### fetchFn?

> `readonly` `optional` **fetchFn?**: \{(`input`, `init?`): `Promise`\<`Response`\>; (`input`, `init?`): `Promise`\<`Response`\>; \}

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/sources/mutable-rest-source.ts:31](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/sources/mutable-rest-source.ts#L31)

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

### writeFetchFn?

> `readonly` `optional` **writeFetchFn?**: \{(`input`, `init?`): `Promise`\<`Response`\>; (`input`, `init?`): `Promise`\<`Response`\>; \}

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/sources/mutable-rest-source.ts:32](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/sources/mutable-rest-source.ts#L32)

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
