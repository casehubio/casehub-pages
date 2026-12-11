[**@casehubio/pages-data**](../README.md)

***

[@casehubio/pages-data](../README.md) / ConditionalMutation

# Interface: ConditionalMutation

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/sources/simulated/mutations.ts:76](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/sources/simulated/mutations.ts#L76)

## Properties

### kind

> `readonly` **kind**: `"when"`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/sources/simulated/mutations.ts:77](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/sources/simulated/mutations.ts#L77)

***

### mutations

> `readonly` **mutations**: readonly [`Mutation`](../type-aliases/Mutation.md)[]

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/sources/simulated/mutations.ts:79](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/sources/simulated/mutations.ts#L79)

***

### predicate

> `readonly` **predicate**: (`row`) => `boolean`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/sources/simulated/mutations.ts:78](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/sources/simulated/mutations.ts#L78)

#### Parameters

##### row

`Record`\<`string`, `unknown`\>

#### Returns

`boolean`
