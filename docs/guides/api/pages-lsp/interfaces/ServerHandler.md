[**@casehubio/pages-lsp**](../README.md)

***

[@casehubio/pages-lsp](../README.md) / ServerHandler

# Interface: ServerHandler

Defined in: [server.ts:40](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-lsp/src/server.ts#L40)

## Properties

### capabilities

> **capabilities**: [`ServerCapabilities`](ServerCapabilities.md)

Defined in: [server.ts:41](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-lsp/src/server.ts#L41)

## Methods

### onCompletion()

> **onCompletion**(`uri`, `position`): `object`[]

Defined in: [server.ts:45](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-lsp/src/server.ts#L45)

#### Parameters

##### uri

`string`

##### position

`Position`

#### Returns

`object`[]

***

### onDefinition()

> **onDefinition**(`uri`, `position`): `object`[]

Defined in: [server.ts:61](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-lsp/src/server.ts#L61)

#### Parameters

##### uri

`string`

##### position

`Position`

#### Returns

`object`[]

***

### onDidChange()

> **onDidChange**(`uri`, `text`): `DiagnosticsNotification`

Defined in: [server.ts:43](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-lsp/src/server.ts#L43)

#### Parameters

##### uri

`string`

##### text

`string`

#### Returns

`DiagnosticsNotification`

***

### onDidClose()

> **onDidClose**(`uri`): `void`

Defined in: [server.ts:44](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-lsp/src/server.ts#L44)

#### Parameters

##### uri

`string`

#### Returns

`void`

***

### onDidOpen()

> **onDidOpen**(`uri`, `text`): `DiagnosticsNotification`

Defined in: [server.ts:42](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-lsp/src/server.ts#L42)

#### Parameters

##### uri

`string`

##### text

`string`

#### Returns

`DiagnosticsNotification`

***

### onHover()

> **onHover**(`uri`, `position`): \{ `contents`: \{ `kind`: `string`; `value`: `string`; \}; `range?`: \{ `end`: `Position`; `start`: `Position`; \}; \} \| `null`

Defined in: [server.ts:55](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-lsp/src/server.ts#L55)

#### Parameters

##### uri

`string`

##### position

`Position`

#### Returns

\{ `contents`: \{ `kind`: `string`; `value`: `string`; \}; `range?`: \{ `end`: `Position`; `start`: `Position`; \}; \} \| `null`

***

### onPrepareRename()

> **onPrepareRename**(`uri`, `position`): \{ `placeholder`: `string`; `range`: \{ `end`: `Position`; `start`: `Position`; \}; \} \| `null`

Defined in: [server.ts:59](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-lsp/src/server.ts#L59)

#### Parameters

##### uri

`string`

##### position

`Position`

#### Returns

\{ `placeholder`: `string`; `range`: \{ `end`: `Position`; `start`: `Position`; \}; \} \| `null`

***

### onReferences()

> **onReferences**(`uri`, `position`): `object`[]

Defined in: [server.ts:62](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-lsp/src/server.ts#L62)

#### Parameters

##### uri

`string`

##### position

`Position`

#### Returns

`object`[]

***

### onRename()

> **onRename**(`uri`, `position`, `newName`): \{ `changes`: `Record`\<`string`, [`TextEdit`](TextEdit.md)[]\>; \} \| `null`

Defined in: [server.ts:60](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-lsp/src/server.ts#L60)

#### Parameters

##### uri

`string`

##### position

`Position`

##### newName

`string`

#### Returns

\{ `changes`: `Record`\<`string`, [`TextEdit`](TextEdit.md)[]\>; \} \| `null`
