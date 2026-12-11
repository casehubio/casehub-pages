[**@casehubio/pages-data**](../README.md)

***

[@casehubio/pages-data](../README.md) / DefToBindingDeps

# Interface: DefToBindingDeps

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/sources/def-to-binding.ts:18](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/sources/def-to-binding.ts#L18)

## Properties

### fetchFn?

> `readonly` `optional` **fetchFn?**: \{(`input`, `init?`): `Promise`\<`Response`\>; (`input`, `init?`): `Promise`\<`Response`\>; \}

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/sources/def-to-binding.ts:22](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/sources/def-to-binding.ts#L22)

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

### manager

> `readonly` **manager**: [`DataSetManager`](DataSetManager.md)

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/sources/def-to-binding.ts:19](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/sources/def-to-binding.ts#L19)

***

### presets?

> `readonly` `optional` **presets?**: [`PresetRegistry`](PresetRegistry.md)

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/sources/def-to-binding.ts:23](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/sources/def-to-binding.ts#L23)

***

### ssePool?

> `readonly` `optional` **ssePool?**: [`PushPool`](PushPool.md)

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/sources/def-to-binding.ts:21](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/sources/def-to-binding.ts#L21)

***

### wsPool?

> `readonly` `optional` **wsPool?**: [`PushPool`](PushPool.md)

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/sources/def-to-binding.ts:20](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/sources/def-to-binding.ts#L20)
