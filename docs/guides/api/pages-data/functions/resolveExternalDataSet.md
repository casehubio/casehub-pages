[**@casehubio/pages-data**](../README.md)

***

[@casehubio/pages-data](../README.md) / resolveExternalDataSet

# Function: resolveExternalDataSet()

> **resolveExternalDataSet**(`def`, `ctx`, `lookup?`, `fetchFn?`): `Promise`\<[`ResolveResult`](../interfaces/ResolveResult.md)\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/resolver.ts:95](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/resolver.ts#L95)

## Parameters

### def

[`ExternalDataSetDef`](../interfaces/ExternalDataSetDef.md)

### ctx

[`ResolverContext`](../interfaces/ResolverContext.md)

### lookup?

[`DataSetLookup`](../interfaces/DataSetLookup.md)

### fetchFn?

\{(`input`, `init?`): `Promise`\<`Response`\>; (`input`, `init?`): `Promise`\<`Response`\>; \}

## Returns

`Promise`\<[`ResolveResult`](../interfaces/ResolveResult.md)\>
