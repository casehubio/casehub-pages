[**@casehubio/pages-data**](../README.md)

***

[@casehubio/pages-data](../README.md) / DataAction

# Type Alias: DataAction

> **DataAction** = \{ `changes`: `Record`\<`string`, `unknown`\>; `key`: `string`; `type`: `"update"`; `version?`: `string`; \} \| \{ `data`: `Record`\<`string`, `unknown`\>; `type`: `"create"`; \} \| \{ `key`: `string`; `type`: `"delete"`; `version?`: `string`; \}

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/types.ts:24](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/types.ts#L24)
