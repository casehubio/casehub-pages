[**@casehubio/graph-renderer**](../README.md)

***

[@casehubio/graph-renderer](../README.md) / FactBase

# Interface: FactBase

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/graph-renderer/src/layout/types.ts:11](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-renderer/src/layout/types.ts#L11)

## Methods

### assert()

> **assert**(`subject`, `predicate`, `value?`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/graph-renderer/src/layout/types.ts:12](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-renderer/src/layout/types.ts#L12)

#### Parameters

##### subject

`string`

##### predicate

`string`

##### value?

`unknown`

#### Returns

`void`

***

### facts()

> **facts**(): readonly [`Fact`](Fact.md)[]

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/graph-renderer/src/layout/types.ts:16](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-renderer/src/layout/types.ts#L16)

#### Returns

readonly [`Fact`](Fact.md)[]

***

### get()

> **get**(`subject`, `predicate`): `unknown`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/graph-renderer/src/layout/types.ts:14](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-renderer/src/layout/types.ts#L14)

#### Parameters

##### subject

`string`

##### predicate

`string`

#### Returns

`unknown`

***

### has()

> **has**(`subject`, `predicate`): `boolean`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/graph-renderer/src/layout/types.ts:13](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-renderer/src/layout/types.ts#L13)

#### Parameters

##### subject

`string`

##### predicate

`string`

#### Returns

`boolean`

***

### query()

> **query**(`predicate`): `object`[]

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/graph-renderer/src/layout/types.ts:15](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-renderer/src/layout/types.ts#L15)

#### Parameters

##### predicate

`string`

#### Returns

`object`[]
