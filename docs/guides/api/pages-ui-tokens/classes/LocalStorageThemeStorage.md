[**@casehubio/pages-ui-tokens**](../README.md)

***

[@casehubio/pages-ui-tokens](../README.md) / LocalStorageThemeStorage

# Class: LocalStorageThemeStorage

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-ui-tokens/src/theme-storage.ts:12](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-ui-tokens/src/theme-storage.ts#L12)

## Implements

- [`ThemeStorage`](../interfaces/ThemeStorage.md)

## Constructors

### Constructor

> **new LocalStorageThemeStorage**(): `LocalStorageThemeStorage`

#### Returns

`LocalStorageThemeStorage`

## Methods

### list()

> **list**(): `Promise`\<`string`[]\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-ui-tokens/src/theme-storage.ts:23](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-ui-tokens/src/theme-storage.ts#L23)

#### Returns

`Promise`\<`string`[]\>

#### Implementation of

[`ThemeStorage`](../interfaces/ThemeStorage.md).[`list`](../interfaces/ThemeStorage.md#list)

***

### load()

> **load**(`name`): `Promise`\<`PresetConfig` \| `undefined`\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-ui-tokens/src/theme-storage.ts:17](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-ui-tokens/src/theme-storage.ts#L17)

#### Parameters

##### name

`string`

#### Returns

`Promise`\<`PresetConfig` \| `undefined`\>

#### Implementation of

[`ThemeStorage`](../interfaces/ThemeStorage.md).[`load`](../interfaces/ThemeStorage.md#load)

***

### remove()

> **remove**(`name`): `Promise`\<`void`\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-ui-tokens/src/theme-storage.ts:34](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-ui-tokens/src/theme-storage.ts#L34)

#### Parameters

##### name

`string`

#### Returns

`Promise`\<`void`\>

#### Implementation of

[`ThemeStorage`](../interfaces/ThemeStorage.md).[`remove`](../interfaces/ThemeStorage.md#remove)

***

### save()

> **save**(`name`, `config`): `Promise`\<`void`\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-ui-tokens/src/theme-storage.ts:13](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-ui-tokens/src/theme-storage.ts#L13)

#### Parameters

##### name

`string`

##### config

`PresetConfig`

#### Returns

`Promise`\<`void`\>

#### Implementation of

[`ThemeStorage`](../interfaces/ThemeStorage.md).[`save`](../interfaces/ThemeStorage.md#save)
