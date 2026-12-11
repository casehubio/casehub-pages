[**@casehubio/yaml-core**](../README.md)

***

[@casehubio/yaml-core](../README.md) / ModuleBridge

# Interface: ModuleBridge\<T\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/module-expander.ts:24](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/module-expander.ts#L24)

## Type Parameters

### T

`T`

## Methods

### deriveOutputs()?

> `optional` **deriveOutputs**(`expandedContent`, `alias`, `paramScope`): `Record`\<`string`, `string`\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/module-expander.ts:28](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/module-expander.ts#L28)

#### Parameters

##### expandedContent

`T`

##### alias

`string`

##### paramScope

`Record`\<`string`, `string`\>

#### Returns

`Record`\<`string`, `string`\>

***

### fromSections()

> **fromSections**(`sections`): `T`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/module-expander.ts:25](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/module-expander.ts#L25)

#### Parameters

##### sections

`Record`\<`string`, `Record`\<`string`, `unknown`\>\>

#### Returns

`T`

***

### rewriter()?

> `optional` **rewriter**(): [`SectionContentRewriter`](../type-aliases/SectionContentRewriter.md) \| `undefined`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/module-expander.ts:27](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/module-expander.ts#L27)

#### Returns

[`SectionContentRewriter`](../type-aliases/SectionContentRewriter.md) \| `undefined`

***

### toSections()

> **toSections**(`content`): `Record`\<`string`, `Record`\<`string`, `unknown`\>\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/module-expander.ts:26](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/module-expander.ts#L26)

#### Parameters

##### content

`T`

#### Returns

`Record`\<`string`, `Record`\<`string`, `unknown`\>\>
