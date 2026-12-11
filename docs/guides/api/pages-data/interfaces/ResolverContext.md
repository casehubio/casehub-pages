[**@casehubio/pages-data**](../README.md)

***

[@casehubio/pages-data](../README.md) / ResolverContext

# Interface: ResolverContext

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/resolver.ts:21](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/resolver.ts#L21)

## Properties

### capabilities

> `readonly` **capabilities**: [`ServiceCapabilities`](ServiceCapabilities.md)

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/resolver.ts:31](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/resolver.ts#L31)

***

### manager

> `readonly` **manager**: [`DataSetManager`](DataSetManager.md)

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/resolver.ts:22](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/resolver.ts#L22)

***

### presetRegistry

> `readonly` **presetRegistry**: [`PresetRegistry`](PresetRegistry.md)

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/resolver.ts:30](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/resolver.ts#L30)

***

### providerConfig

> `readonly` **providerConfig**: [`DataProviderConfig`](DataProviderConfig.md)

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/resolver.ts:29](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/resolver.ts#L29)

***

### providerFactory

> `readonly` **providerFactory**: `object`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/resolver.ts:23](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/resolver.ts#L23)

#### create()

> **create**(`def`, `config`): [`DataProvider`](DataProvider.md) \| `undefined`

##### Parameters

###### def

[`ExternalDataSetDef`](ExternalDataSetDef.md)

###### config

[`DataProviderConfig`](DataProviderConfig.md)

##### Returns

[`DataProvider`](DataProvider.md) \| `undefined`
