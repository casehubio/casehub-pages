[**@casehubio/pages-data**](../README.md)

***

[@casehubio/pages-data](../README.md) / evaluateMutations

# Function: evaluateMutations()

> **evaluateMutations**(`snapshotRows`, `mutations`, `ctx`): `object`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/sources/simulated/mutations.ts:243](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/sources/simulated/mutations.ts#L243)

Evaluate all mutations against a snapshot of the current rows.

Returns the collected DataSetEvents and the new row state (rows array
with all changes applied atomically). This is the core of the simulation
engine.

All mutations evaluate against `snapshotRows` — the rows at tick start.
Changes are collected and applied atomically after all evaluations.

## Parameters

### snapshotRows

readonly [`TypedRow`](../interfaces/TypedRow.md)[]

### mutations

readonly [`Mutation`](../type-aliases/Mutation.md)[]

### ctx

[`EvalContext`](../interfaces/EvalContext.md)

## Returns

`object`

### events

> **events**: [`DataSetEvent`](../type-aliases/DataSetEvent.md)[]

### rows

> **rows**: [`TypedRow`](../interfaces/TypedRow.md)[]
