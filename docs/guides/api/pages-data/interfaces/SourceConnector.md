[**@casehubio/pages-data**](../README.md)

***

[@casehubio/pages-data](../README.md) / SourceConnector

# Interface: SourceConnector

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/source-connector.ts:6](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/source-connector.ts#L6)

## Extends

- [`Disposable`](Disposable.md)

## Properties

### connected

> `readonly` **connected**: `boolean`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/source-connector.ts:12](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/source-connector.ts#L12)

***

### source

> `readonly` **source**: [`DataSource`](DataSource.md) \| `undefined`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/source-connector.ts:11](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/source-connector.ts#L11)

## Methods

### connect()

> **connect**(`source`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/source-connector.ts:7](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/source-connector.ts#L7)

#### Parameters

##### source

[`DataSource`](DataSource.md)

#### Returns

`void`

***

### disconnect()

> **disconnect**(): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/source-connector.ts:8](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/source-connector.ts#L8)

#### Returns

`void`

***

### dispose()

> **dispose**(): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/types.ts:6](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/types.ts#L6)

#### Returns

`void`

#### Inherited from

[`Disposable`](Disposable.md).[`dispose`](Disposable.md#dispose)

***

### refresh()

> **refresh**(): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/source-connector.ts:10](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/source-connector.ts#L10)

#### Returns

`void`

***

### replace()

> **replace**(`source`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/source-connector.ts:9](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/source-connector.ts#L9)

#### Parameters

##### source

[`DataSource`](DataSource.md)

#### Returns

`void`
