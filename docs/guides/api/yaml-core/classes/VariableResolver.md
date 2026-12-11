[**@casehubio/yaml-core**](../README.md)

***

[@casehubio/yaml-core](../README.md) / VariableResolver

# Class: VariableResolver

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/variable-resolver.ts:6](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/variable-resolver.ts#L6)

## Constructors

### Constructor

> **new VariableResolver**(`prefixSources`, `deferredPrefixes`, `deferredPrefixHandler?`, `objectSources?`, `scopeContainers?`): `VariableResolver`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/variable-resolver.ts:13](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/variable-resolver.ts#L13)

#### Parameters

##### prefixSources

`Record`\<`string`, [`VariableSource`](../type-aliases/VariableSource.md)\>

##### deferredPrefixes

`Set`\<`string`\>

##### deferredPrefixHandler?

[`DeferredPrefixHandler`](../type-aliases/DeferredPrefixHandler.md) \| `null` = `null`

##### objectSources?

`Record`\<`string`, [`ObjectVariableSource`](../interfaces/ObjectVariableSource.md)\> = `{}`

##### scopeContainers?

`Record`\<`string`, `Record`\<`string`, `unknown`\>\> = `{}`

#### Returns

`VariableResolver`

## Methods

### buildExpressionContext()

> **buildExpressionContext**(): `Record`\<`string`, `unknown`\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/variable-resolver.ts:95](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/variable-resolver.ts#L95)

#### Returns

`Record`\<`string`, `unknown`\>

***

### resolve()

> **resolve**(`value`): `unknown`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/variable-resolver.ts:99](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/variable-resolver.ts#L99)

#### Parameters

##### value

`unknown`

#### Returns

`unknown`

***

### resolveList()

> **resolveList**(`input`, `elementContext`): `unknown`[]

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/variable-resolver.ts:163](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/variable-resolver.ts#L163)

#### Parameters

##### input

`unknown`[]

##### elementContext

`string`

#### Returns

`unknown`[]

***

### resolveMap()

> **resolveMap**(`input`, `elementContext`): `Record`\<`string`, `unknown`\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/variable-resolver.ts:146](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/variable-resolver.ts#L146)

#### Parameters

##### input

`Record`\<`string`, `unknown`\>

##### elementContext

`string`

#### Returns

`Record`\<`string`, `unknown`\>

***

### resolveString()

> **resolveString**(`template`, `elementContext`): `string`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/variable-resolver.ts:139](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/variable-resolver.ts#L139)

#### Parameters

##### template

`string`

##### elementContext

`string`

#### Returns

`string`

***

### sourceFor()

> **sourceFor**(`prefix`): [`VariableSource`](../type-aliases/VariableSource.md) \| `undefined`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/variable-resolver.ts:48](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/variable-resolver.ts#L48)

#### Parameters

##### prefix

`string`

#### Returns

[`VariableSource`](../type-aliases/VariableSource.md) \| `undefined`

***

### withChainedScope()

> **withChainedScope**(`prefix`, `source`): `VariableResolver`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/variable-resolver.ts:79](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/variable-resolver.ts#L79)

#### Parameters

##### prefix

`string`

##### source

[`VariableSource`](../type-aliases/VariableSource.md)

#### Returns

`VariableResolver`

***

### withDeferredPrefixHandler()

> **withDeferredPrefixHandler**(`handler`): `VariableResolver`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/variable-resolver.ts:86](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/variable-resolver.ts#L86)

#### Parameters

##### handler

[`DeferredPrefixHandler`](../type-aliases/DeferredPrefixHandler.md)

#### Returns

`VariableResolver`

***

### withDomainSources()

> **withDomainSources**(`sources`): `VariableResolver`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/variable-resolver.ts:72](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/variable-resolver.ts#L72)

#### Parameters

##### sources

[`DomainVariableSource`](../interfaces/DomainVariableSource.md)[]

#### Returns

`VariableResolver`

***

### withExpressionContext()

> **withExpressionContext**(`prefix`, `container`): `VariableResolver`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/variable-resolver.ts:90](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/variable-resolver.ts#L90)

#### Parameters

##### prefix

`string`

##### container

`Record`\<`string`, `unknown`\>

#### Returns

`VariableResolver`

***

### withObjectScope()

> **withObjectScope**(`prefix`, `source`): `VariableResolver`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/variable-resolver.ts:57](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/variable-resolver.ts#L57)

#### Parameters

##### prefix

`string`

##### source

[`ObjectVariableSource`](../interfaces/ObjectVariableSource.md) \| `Record`\<`string`, `unknown`\>

#### Returns

`VariableResolver`

***

### withScope()

> **withScope**(`prefix`, `source`): `VariableResolver`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/variable-resolver.ts:52](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/variable-resolver.ts#L52)

#### Parameters

##### prefix

`string`

##### source

[`VariableSource`](../type-aliases/VariableSource.md)

#### Returns

`VariableResolver`

***

### forParams()

> `static` **forParams**(`declared`, `callerParams`, `deferredPrefixes`): `VariableResolver`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/variable-resolver.ts:27](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/variable-resolver.ts#L27)

#### Parameters

##### declared

`Record`\<`string`, `Pick`\<[`YamlModuleParameter`](../interfaces/YamlModuleParameter.md), `"defaultValue"`\>\>

##### callerParams

`Record`\<`string`, `string`\>

##### deferredPrefixes

`Set`\<`string`\>

#### Returns

`VariableResolver`
