[**@casehubio/pages-component**](../README.md)

***

[@casehubio/pages-component](../README.md) / resolveTemplate

# Function: resolveTemplate()

> **resolveTemplate**(`template`, `context`, `escape`): `string`

Defined in: [pages-component/src/context/template-parser.ts:74](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/context/template-parser.ts#L74)

Resolve template variables in a string.
Syntax: #{path.to.value}
Applies escaping based on the specified mode.

## Parameters

### template

`string`

### context

[`RuntimeContext`](../interfaces/RuntimeContext.md)

### escape

[`EscapeMode`](../type-aliases/EscapeMode.md)

## Returns

`string`
