[**@casehubio/pages-lsp**](../README.md)

***

[@casehubio/pages-lsp](../README.md) / ServerCapabilities

# Interface: ServerCapabilities

Defined in: [server.ts:9](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-lsp/src/server.ts#L9)

## Properties

### completionProvider

> **completionProvider**: `object`

Defined in: [server.ts:11](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-lsp/src/server.ts#L11)

#### resolveProvider

> **resolveProvider**: `boolean`

#### triggerCharacters

> **triggerCharacters**: `string`[]

***

### definitionProvider?

> `optional` **definitionProvider?**: `boolean`

Defined in: [server.ts:17](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-lsp/src/server.ts#L17)

***

### hoverProvider

> **hoverProvider**: `boolean`

Defined in: [server.ts:15](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-lsp/src/server.ts#L15)

***

### referencesProvider?

> `optional` **referencesProvider?**: `boolean`

Defined in: [server.ts:18](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-lsp/src/server.ts#L18)

***

### renameProvider?

> `optional` **renameProvider?**: `object`

Defined in: [server.ts:16](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-lsp/src/server.ts#L16)

#### prepareProvider

> **prepareProvider**: `boolean`

***

### textDocumentSync

> **textDocumentSync**: `number`

Defined in: [server.ts:10](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-lsp/src/server.ts#L10)
