[**@casehubio/yaml-core**](../README.md)

***

[@casehubio/yaml-core](../README.md) / YamlTestExecutor

# Class: YamlTestExecutor

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/test/yaml-test-executor.ts:48](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/test/yaml-test-executor.ts#L48)

## Constructors

### Constructor

> **new YamlTestExecutor**(`catalog`, `services`): `YamlTestExecutor`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/test/yaml-test-executor.ts:52](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/test/yaml-test-executor.ts#L52)

#### Parameters

##### catalog

`Catalog`

##### services

`ServiceRegistry`

#### Returns

`YamlTestExecutor`

## Methods

### run()

> **run**(`testFile`): `Promise`\<[`TestSuiteResult`](../interfaces/TestSuiteResult.md)\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/test/yaml-test-executor.ts:57](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/test/yaml-test-executor.ts#L57)

#### Parameters

##### testFile

[`TestFile`](../interfaces/TestFile.md)

#### Returns

`Promise`\<[`TestSuiteResult`](../interfaces/TestSuiteResult.md)\>
