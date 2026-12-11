[**@casehubio/yaml-core**](../README.md)

***

[@casehubio/yaml-core](../README.md) / YamlTestParser

# Class: YamlTestParser

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/test/yaml-test-parser.ts:21](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/test/yaml-test-parser.ts#L21)

## Constructors

### Constructor

> **new YamlTestParser**(): `YamlTestParser`

#### Returns

`YamlTestParser`

## Methods

### parse()

> `static` **parse**(`raw`, `rawYaml?`): [`TestFile`](../interfaces/TestFile.md)

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/test/yaml-test-parser.ts:42](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/test/yaml-test-parser.ts#L42)

#### Parameters

##### raw

`Record`\<`string`, `unknown`\>

##### rawYaml?

`string`

#### Returns

[`TestFile`](../interfaces/TestFile.md)

***

### parseRaw()

> `static` **parseRaw**(`rawYaml`): [`TestFile`](../interfaces/TestFile.md)

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/test/yaml-test-parser.ts:22](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/test/yaml-test-parser.ts#L22)

#### Parameters

##### rawYaml

`string`

#### Returns

[`TestFile`](../interfaces/TestFile.md)
