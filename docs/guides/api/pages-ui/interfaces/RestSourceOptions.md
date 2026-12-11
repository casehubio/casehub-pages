[**@casehubio/pages-ui**](../README.md)

***

[@casehubio/pages-ui](../README.md) / RestSourceOptions

# Interface: RestSourceOptions

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/dist/datasource/sources/rest-source.d.ts:7

## Properties

### accumulate?

> `readonly` `optional` **accumulate?**: `boolean`

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/dist/datasource/sources/rest-source.d.ts:18

***

### body?

> `readonly` `optional` **body?**: `string`

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/dist/datasource/sources/rest-source.d.ts:12

***

### cacheEnabled?

> `readonly` `optional` **cacheEnabled?**: `boolean`

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/dist/datasource/sources/rest-source.d.ts:20

***

### columns?

> `readonly` `optional` **columns?**: readonly `ExternalColumnDef`[]

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/dist/datasource/sources/rest-source.d.ts:16

***

### dataPath?

> `readonly` `optional` **dataPath?**: `string`

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/dist/datasource/sources/rest-source.d.ts:13

***

### expression?

> `readonly` `optional` **expression?**: `string`

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/dist/datasource/sources/rest-source.d.ts:15

***

### fetchFn?

> `readonly` `optional` **fetchFn?**: \{(`input`, `init?`): `Promise`\<`Response`\>; (`input`, `init?`): `Promise`\<`Response`\>; \}

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/dist/datasource/sources/rest-source.d.ts:21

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

### form?

> `readonly` `optional` **form?**: `Record`\<`string`, `string`\>

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/dist/datasource/sources/rest-source.d.ts:11

***

### headers?

> `readonly` `optional` **headers?**: `Record`\<`string`, `string`\>

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/dist/datasource/sources/rest-source.d.ts:9

***

### method?

> `readonly` `optional` **method?**: `HttpMethod`

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/dist/datasource/sources/rest-source.d.ts:8

***

### presets?

> `readonly` `optional` **presets?**: `PresetRegistry`

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/dist/datasource/sources/rest-source.d.ts:22

***

### query?

> `readonly` `optional` **query?**: `Record`\<`string`, `string`\>

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/dist/datasource/sources/rest-source.d.ts:10

***

### refreshTime?

> `readonly` `optional` **refreshTime?**: `string`

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/dist/datasource/sources/rest-source.d.ts:17

***

### totalPath?

> `readonly` `optional` **totalPath?**: `string`

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/dist/datasource/sources/rest-source.d.ts:19

***

### triggerFilter?

> `readonly` `optional` **triggerFilter?**: (`event`) => `boolean`

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/dist/datasource/sources/rest-source.d.ts:24

#### Parameters

##### event

[`WsTriggerEvent`](WsTriggerEvent.md)

#### Returns

`boolean`

***

### triggerPool?

> `readonly` `optional` **triggerPool?**: `WsTriggerPool`

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/dist/datasource/sources/rest-source.d.ts:25

***

### triggerUrl?

> `readonly` `optional` **triggerUrl?**: `string`

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/dist/datasource/sources/rest-source.d.ts:23

***

### type?

> `readonly` `optional` **type?**: `string`

Defined in: claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/dist/datasource/sources/rest-source.d.ts:14
