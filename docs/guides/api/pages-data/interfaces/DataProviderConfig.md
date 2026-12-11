[**@casehubio/pages-data**](../README.md)

***

[@casehubio/pages-data](../README.md) / DataProviderConfig

# Interface: DataProviderConfig

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/types.ts:125](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/types.ts#L125)

## Properties

### capabilities?

> `readonly` `optional` **capabilities?**: `object`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/types.ts:146](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/types.ts#L146)

#### endpoint

> `readonly` **endpoint**: `string`

***

### corsProxy?

> `readonly` `optional` **corsProxy?**: `object`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/types.ts:127](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/types.ts#L127)

#### enabled

> `readonly` **enabled**: `boolean`

#### url

> `readonly` **url**: `string`

***

### defaultProvider?

> `readonly` `optional` **defaultProvider?**: `"browser"` \| `"server-relay"`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/types.ts:126](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/types.ts#L126)

***

### serverQuery?

> `readonly` `optional` **serverQuery?**: `object`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/types.ts:142](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/types.ts#L142)

#### endpoint

> `readonly` **endpoint**: `string`

#### tokenFn?

> `readonly` `optional` **tokenFn?**: () => `string` \| `null`

##### Returns

`string` \| `null`

***

### serverRelay?

> `readonly` `optional` **serverRelay?**: `object`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/types.ts:131](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/types.ts#L131)

#### endpoint

> `readonly` **endpoint**: `string`

#### tokenFn?

> `readonly` `optional` **tokenFn?**: () => `string` \| `null`

##### Returns

`string` \| `null`

***

### sse?

> `readonly` `optional` **sse?**: `object`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/types.ts:139](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/types.ts#L139)

#### auth?

> `readonly` `optional` **auth?**: `object`

##### auth.paramName?

> `readonly` `optional` **paramName?**: `string`

##### auth.token

> `readonly` **token**: `string`

##### auth.type

> `readonly` **type**: `"query-param"`

***

### webSocket?

> `readonly` `optional` **webSocket?**: `object`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/external/types.ts:135](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/external/types.ts#L135)

#### auth?

> `readonly` `optional` **auth?**: [`WebSocketAuthConfig`](WebSocketAuthConfig.md)

#### relay?

> `readonly` `optional` **relay?**: `object`

##### relay.endpoint

> `readonly` **endpoint**: `string`
