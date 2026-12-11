[**@casehubio/pages-lsp**](../README.md)

***

[@casehubio/pages-lsp](../README.md) / WorkspaceSymbolIndex

# Interface: WorkspaceSymbolIndex

Defined in: [refactoring/workspace-index.ts:8](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-lsp/src/refactoring/workspace-index.ts#L8)

## Methods

### crossFileRename()

> **crossFileRename**(`name`, `kind`, `newName`, `contents`): [`WorkspaceEdit`](WorkspaceEdit.md)

Defined in: [refactoring/workspace-index.ts:15](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-lsp/src/refactoring/workspace-index.ts#L15)

#### Parameters

##### name

`string`

##### kind

`string`

##### newName

`string`

##### contents

`Map`\<`string`, `string`\>

#### Returns

[`WorkspaceEdit`](WorkspaceEdit.md)

***

### findAll()

> **findAll**(`name`, `kind`): [`LocatedSymbol`](LocatedSymbol.md)[]

Defined in: [refactoring/workspace-index.ts:13](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-lsp/src/refactoring/workspace-index.ts#L13)

#### Parameters

##### name

`string`

##### kind

`string`

#### Returns

[`LocatedSymbol`](LocatedSymbol.md)[]

***

### findDefinitions()

> **findDefinitions**(`name`, `kind`): [`LocatedSymbol`](LocatedSymbol.md)[]

Defined in: [refactoring/workspace-index.ts:11](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-lsp/src/refactoring/workspace-index.ts#L11)

#### Parameters

##### name

`string`

##### kind

`string`

#### Returns

[`LocatedSymbol`](LocatedSymbol.md)[]

***

### findReferences()

> **findReferences**(`name`, `kind`): [`LocatedSymbol`](LocatedSymbol.md)[]

Defined in: [refactoring/workspace-index.ts:12](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-lsp/src/refactoring/workspace-index.ts#L12)

#### Parameters

##### name

`string`

##### kind

`string`

#### Returns

[`LocatedSymbol`](LocatedSymbol.md)[]

***

### getSymbolAt()

> **getSymbolAt**(`uri`, `line`, `character`): [`LocatedSymbol`](LocatedSymbol.md) \| `undefined`

Defined in: [refactoring/workspace-index.ts:14](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-lsp/src/refactoring/workspace-index.ts#L14)

#### Parameters

##### uri

`string`

##### line

`number`

##### character

`number`

#### Returns

[`LocatedSymbol`](LocatedSymbol.md) \| `undefined`

***

### remove()

> **remove**(`uri`): `void`

Defined in: [refactoring/workspace-index.ts:10](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-lsp/src/refactoring/workspace-index.ts#L10)

#### Parameters

##### uri

`string`

#### Returns

`void`

***

### update()

> **update**(`uri`, `content`, `extractor`): `void`

Defined in: [refactoring/workspace-index.ts:9](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-lsp/src/refactoring/workspace-index.ts#L9)

#### Parameters

##### uri

`string`

##### content

`string`

##### extractor

[`SymbolExtractor`](../type-aliases/SymbolExtractor.md)

#### Returns

`void`
