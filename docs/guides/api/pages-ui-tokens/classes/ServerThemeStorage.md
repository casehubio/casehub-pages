[**@casehubio/pages-ui-tokens**](../README.md)

***

[@casehubio/pages-ui-tokens](../README.md) / ServerThemeStorage

# Class: ServerThemeStorage

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-ui-tokens/src/theme-storage.ts:39](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-ui-tokens/src/theme-storage.ts#L39)

## Implements

- [`ThemeStorage`](../interfaces/ThemeStorage.md)

## Constructors

### Constructor

> **new ServerThemeStorage**(`baseUrl?`): `ServerThemeStorage`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-ui-tokens/src/theme-storage.ts:40](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-ui-tokens/src/theme-storage.ts#L40)

#### Parameters

##### baseUrl?

`string` = `'/api/themes'`

#### Returns

`ServerThemeStorage`

## Methods

### list()

> **list**(): `Promise`\<`string`[]\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-ui-tokens/src/theme-storage.ts:56](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-ui-tokens/src/theme-storage.ts#L56)

#### Returns

`Promise`\<`string`[]\>

#### Implementation of

[`ThemeStorage`](../interfaces/ThemeStorage.md).[`list`](../interfaces/ThemeStorage.md#list)

***

### load()

> **load**(`name`): `Promise`\<`PresetConfig` \| `undefined`\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-ui-tokens/src/theme-storage.ts:50](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-ui-tokens/src/theme-storage.ts#L50)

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

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-ui-tokens/src/theme-storage.ts:61](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-ui-tokens/src/theme-storage.ts#L61)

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

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-ui-tokens/src/theme-storage.ts:42](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-ui-tokens/src/theme-storage.ts#L42)

#### Parameters

##### name

`string`

##### config

`PresetConfig`

#### Returns

`Promise`\<`void`\>

#### Implementation of

[`ThemeStorage`](../interfaces/ThemeStorage.md).[`save`](../interfaces/ThemeStorage.md#save)
