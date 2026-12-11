[**@casehubio/pages-lsp**](../README.md)

***

[@casehubio/pages-lsp](../README.md) / CompletionItem

# Interface: CompletionItem

Defined in: [completion.ts:4](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-lsp/src/completion.ts#L4)

## Properties

### detail?

> `optional` **detail?**: `string`

Defined in: [completion.ts:8](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-lsp/src/completion.ts#L8)

***

### insertText?

> `optional` **insertText?**: `string`

Defined in: [completion.ts:7](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-lsp/src/completion.ts#L7)

***

### kind

> **kind**: `number`

Defined in: [completion.ts:6](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-lsp/src/completion.ts#L6)

***

### label

> **label**: `string`

Defined in: [completion.ts:5](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-lsp/src/completion.ts#L5)

***

### textEdit?

> `optional` **textEdit?**: `object`

Defined in: [completion.ts:9](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-lsp/src/completion.ts#L9)

#### newText

> **newText**: `string`

#### range

> **range**: `object`

##### range.end

> **end**: `object`

##### range.end.character

> **character**: `number`

##### range.end.line

> **line**: `number`

##### range.start

> **start**: `object`

##### range.start.character

> **character**: `number`

##### range.start.line

> **line**: `number`
