[**@casehubio/graph-core**](../README.md)

***

[@casehubio/graph-core](../README.md) / ReadResult

# Type Alias: ReadResult

> **ReadResult** = \{ `status`: `"ok"`; `version`: `string`; `yaml`: `string`; \} \| \{ `status`: `"not_found"`; `uri`: `string`; \} \| \{ `message`: `string`; `raw`: `string`; `status`: `"parse_error"`; \} \| \{ `errors`: readonly [`ValidationError`](../interfaces/ValidationError.md)[]; `status`: `"schema_error"`; `version`: `string`; `yaml`: `string`; \}

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/graph-core/src/persistence.ts:6](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/graph-core/src/persistence.ts#L6)
