[**@casehubio/pages-data**](../README.md)

***

[@casehubio/pages-data](../README.md) / DataSetManager

# Interface: DataSetManager

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/manager.ts:23](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/manager.ts#L23)

## Methods

### age()

> **age**(`id`): `number` \| `undefined`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/manager.ts:29](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/manager.ts#L29)

#### Parameters

##### id

[`DataSetId`](../type-aliases/DataSetId.md)

#### Returns

`number` \| `undefined`

***

### apply()

> **apply**(`id`, `event`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/manager.ts:27](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/manager.ts#L27)

#### Parameters

##### id

[`DataSetId`](../type-aliases/DataSetId.md)

##### event

[`DataSetEvent`](../type-aliases/DataSetEvent.md)

#### Returns

`void`

***

### get()

> **get**(`id`): [`TypedDataSet`](TypedDataSet.md) \| `undefined`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/manager.ts:24](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/manager.ts#L24)

#### Parameters

##### id

[`DataSetId`](../type-aliases/DataSetId.md)

#### Returns

[`TypedDataSet`](TypedDataSet.md) \| `undefined`

***

### has()

> **has**(`id`): `boolean`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/manager.ts:26](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/manager.ts#L26)

#### Parameters

##### id

[`DataSetId`](../type-aliases/DataSetId.md)

#### Returns

`boolean`

***

### lookup()

> **lookup**(`query`, `options?`): `LookupResult`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/manager.ts:28](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/manager.ts#L28)

#### Parameters

##### query

[`DataSetLookup`](DataSetLookup.md)

##### options?

[`LookupOptions`](LookupOptions.md)

#### Returns

`LookupResult`

***

### remove()

> **remove**(`id`): `boolean`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/manager.ts:25](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/manager.ts#L25)

#### Parameters

##### id

[`DataSetId`](../type-aliases/DataSetId.md)

#### Returns

`boolean`
