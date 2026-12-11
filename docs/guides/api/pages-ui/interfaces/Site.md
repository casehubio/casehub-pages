[**@casehubio/pages-ui**](../README.md)

***

[@casehubio/pages-ui](../README.md) / Site

# Interface: Site

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-ui/src/model/page-types.ts:37](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-ui/src/model/page-types.ts#L37)

## Properties

### root

> `readonly` **root**: [`Component`](Component.md)

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-ui/src/model/page-types.ts:38](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-ui/src/model/page-types.ts#L38)

***

### state

> `readonly` **state**: [`ViewState`](ViewState.md)

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-ui/src/model/page-types.ts:41](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-ui/src/model/page-types.ts#L41)

## Methods

### dataset()

> **dataset**(`id`, `fromPage?`): `ExternalDataSetDef` \| `null`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-ui/src/model/page-types.ts:40](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-ui/src/model/page-types.ts#L40)

#### Parameters

##### id

`DataSetId`

##### fromPage?

`string`

#### Returns

`ExternalDataSetDef` \| `null`

***

### page()

> **page**(`path`): [`Component`](Component.md)\<`string`, `Record`\<`string`, `unknown`\>\> \| `null`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-ui/src/model/page-types.ts:39](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-ui/src/model/page-types.ts#L39)

#### Parameters

##### path

`string`

#### Returns

[`Component`](Component.md)\<`string`, `Record`\<`string`, `unknown`\>\> \| `null`
