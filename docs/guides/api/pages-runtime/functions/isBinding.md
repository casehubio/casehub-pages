[**@casehubio/pages-runtime**](../README.md)

***

[@casehubio/pages-runtime](../README.md) / isBinding

# Function: isBinding()

> **isBinding**(`entry`): `entry is DataSourceBinding`

Defined in: [pages-runtime/src/dataset-scope.ts:19](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/dataset-scope.ts#L19)

Type guard: returns true if the entry is a DataSourceBinding (has `source`),
false if it is a legacy ExternalDataSetDef (has `uuid`).

## Parameters

### entry

[`DataSetEntry`](../type-aliases/DataSetEntry.md)

## Returns

`entry is DataSourceBinding`
