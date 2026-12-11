[**@casehubio/yaml-core**](../README.md)

***

[@casehubio/yaml-core](../README.md) / IncludeExpander

# Class: IncludeExpander

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/include-expander.ts:64](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/include-expander.ts#L64)

## Constructors

### Constructor

> **new IncludeExpander**(): `IncludeExpander`

#### Returns

`IncludeExpander`

## Methods

### expand()

> `static` **expand**(`parsed`, `loader`, `ancestors?`): `Promise`\<`Record`\<`string`, `unknown`\>\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/include-expander.ts:66](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/include-expander.ts#L66)

#### Parameters

##### parsed

`Record`\<`string`, `unknown`\>

##### loader

[`TemplateLoader`](../type-aliases/TemplateLoader.md)

##### ancestors?

`Set`\<`string`\>

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>\>
