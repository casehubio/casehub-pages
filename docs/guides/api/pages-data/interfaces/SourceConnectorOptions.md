[**@casehubio/pages-data**](../README.md)

***

[@casehubio/pages-data](../README.md) / SourceConnectorOptions

# Interface: SourceConnectorOptions

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/source-connector.ts:15](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/source-connector.ts#L15)

## Properties

### onConnecting?

> `readonly` `optional` **onConnecting?**: () => `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/source-connector.ts:17](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/source-connector.ts#L17)

#### Returns

`void`

***

### onError?

> `readonly` `optional` **onError?**: (`err`) => `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/source-connector.ts:16](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/source-connector.ts#L16)

#### Parameters

##### err

[`SourceError`](SourceError.md)

#### Returns

`void`

***

### onEvent?

> `readonly` `optional` **onEvent?**: (`event`) => `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/source-connector.ts:18](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/source-connector.ts#L18)

#### Parameters

##### event

[`DataSetEvent`](../type-aliases/DataSetEvent.md)

#### Returns

`void`
