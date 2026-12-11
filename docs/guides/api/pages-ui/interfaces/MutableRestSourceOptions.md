[**@casehubio/pages-ui**](../README.md)

***

[@casehubio/pages-ui](../README.md) / MutableRestSourceOptions

# Interface: MutableRestSourceOptions

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/dist/datasource/sources/mutable-rest-source.d.ts:16

## Properties

### columns?

> `readonly` `optional` **columns?**: readonly `ExternalColumnDef`[]

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/dist/datasource/sources/mutable-rest-source.d.ts:17

***

### dataPath?

> `readonly` `optional` **dataPath?**: `string`

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/dist/datasource/sources/mutable-rest-source.d.ts:18

***

### fetchFn?

> `readonly` `optional` **fetchFn?**: \{(`input`, `init?`): `Promise`\<`Response`\>; (`input`, `init?`): `Promise`\<`Response`\>; \}

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/dist/datasource/sources/mutable-rest-source.d.ts:19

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

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/dist/datasource/sources/mutable-rest-source.d.ts:20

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
