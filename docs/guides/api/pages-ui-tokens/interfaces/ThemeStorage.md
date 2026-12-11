[**@casehubio/pages-ui-tokens**](../README.md)

***

[@casehubio/pages-ui-tokens](../README.md) / ThemeStorage

# Interface: ThemeStorage

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-ui-tokens/src/theme-storage.ts:3](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-ui-tokens/src/theme-storage.ts#L3)

## Methods

### list()

> **list**(): `Promise`\<`string`[]\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-ui-tokens/src/theme-storage.ts:6](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-ui-tokens/src/theme-storage.ts#L6)

#### Returns

`Promise`\<`string`[]\>

***

### load()

> **load**(`name`): `Promise`\<`PresetConfig` \| `undefined`\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-ui-tokens/src/theme-storage.ts:5](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-ui-tokens/src/theme-storage.ts#L5)

#### Parameters

##### name

`string`

#### Returns

`Promise`\<`PresetConfig` \| `undefined`\>

***

### remove()

> **remove**(`name`): `Promise`\<`void`\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-ui-tokens/src/theme-storage.ts:7](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-ui-tokens/src/theme-storage.ts#L7)

#### Parameters

##### name

`string`

#### Returns

`Promise`\<`void`\>

***

### save()

> **save**(`name`, `config`): `Promise`\<`void`\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-ui-tokens/src/theme-storage.ts:4](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-ui-tokens/src/theme-storage.ts#L4)

#### Parameters

##### name

`string`

##### config

`PresetConfig`

#### Returns

`Promise`\<`void`\>
