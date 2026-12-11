[**@casehubio/pages-data**](../README.md)

***

[@casehubio/pages-data](../README.md) / joinSource

# Function: joinSource()

> **joinSource**(`manager`, ...`sourceIds`): [`DataSource`](../interfaces/DataSource.md)

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/sources/join-source.ts:17](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/sources/join-source.ts#L17)

Creates a DataSource that joins multiple existing datasets by concatenating
their rows. Wraps the existing synchronous `joinDataSets()`.

All constituent datasets must already be registered in the DataSetManager at
connect time. Reactive re-evaluation on constituent changes is a future
enhancement — the current system is also non-reactive.

## Parameters

### manager

[`DataSetManager`](../interfaces/DataSetManager.md)

DataSetManager containing the constituent datasets

### sourceIds

...[`DataSetId`](../type-aliases/DataSetId.md)[]

IDs of datasets to join (must share identical schemas)

## Returns

[`DataSource`](../interfaces/DataSource.md)
