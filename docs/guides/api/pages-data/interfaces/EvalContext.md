[**@casehubio/pages-data**](../README.md)

***

[@casehubio/pages-data](../README.md) / EvalContext

# Interface: EvalContext

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/sources/simulated/mutations.ts:225](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/sources/simulated/mutations.ts#L225)

## Properties

### columns

> `readonly` **columns**: readonly [`Column`](Column.md)[]

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/sources/simulated/mutations.ts:226](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/sources/simulated/mutations.ts#L226)

***

### elapsed

> `readonly` **elapsed**: `number`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/sources/simulated/mutations.ts:228](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/sources/simulated/mutations.ts#L228)

***

### keyColumn

> `readonly` **keyColumn**: [`ColumnId`](../type-aliases/ColumnId.md)

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/sources/simulated/mutations.ts:227](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/sources/simulated/mutations.ts#L227)

***

### random?

> `readonly` `optional` **random?**: () => `number`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/sources/simulated/mutations.ts:230](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/sources/simulated/mutations.ts#L230)

Random function for testing — defaults to Math.random.

#### Returns

`number`
