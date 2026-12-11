[**@casehubio/yaml-core**](../README.md)

***

[@casehubio/yaml-core](../README.md) / ForEachAdapter

# Interface: ForEachAdapter\<E\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/foreach-expander.ts:12](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/foreach-expander.ts#L12)

## Type Parameters

### E

`E`

## Methods

### getCondition()

> **getCondition**(`element`): `string` \| `null`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/foreach-expander.ts:15](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/foreach-expander.ts#L15)

#### Parameters

##### element

`E`

#### Returns

`string` \| `null`

***

### getForEach()

> **getForEach**(`element`): [`ForEachDirective`](../type-aliases/ForEachDirective.md) \| `null`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/foreach-expander.ts:14](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/foreach-expander.ts#L14)

#### Parameters

##### element

`E`

#### Returns

[`ForEachDirective`](../type-aliases/ForEachDirective.md) \| `null`

***

### getReferences()

> **getReferences**(`element`): [`Reference`](Reference.md)[]

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/foreach-expander.ts:16](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/foreach-expander.ts#L16)

#### Parameters

##### element

`E`

#### Returns

[`Reference`](Reference.md)[]

***

### stamp()

> **stamp**(`template`, `stampedId`, `scopedResolver`): `E`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/foreach-expander.ts:13](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/foreach-expander.ts#L13)

#### Parameters

##### template

`E`

##### stampedId

`string`

##### scopedResolver

[`VariableResolver`](../classes/VariableResolver.md)

#### Returns

`E`

***

### withReferences()

> **withReferences**(`element`, `rewritten`): `E`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/foreach-expander.ts:17](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/foreach-expander.ts#L17)

#### Parameters

##### element

`E`

##### rewritten

[`Reference`](Reference.md)[]

#### Returns

`E`
