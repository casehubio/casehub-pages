[**@casehubio/yaml-core**](../README.md)

***

[@casehubio/yaml-core](../README.md) / TestCatalog

# Class: TestCatalog

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/test/plugins/test-catalog.ts:8](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/test/plugins/test-catalog.ts#L8)

## Implements

- `Catalog`

## Constructors

### Constructor

> **new TestCatalog**(): `TestCatalog`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/test/plugins/test-catalog.ts:11](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/test/plugins/test-catalog.ts#L11)

#### Returns

`TestCatalog`

## Methods

### availableActions()

> **availableActions**(): `Set`\<`string`\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/test/plugins/test-catalog.ts:25](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/test/plugins/test-catalog.ts#L25)

#### Returns

`Set`\<`string`\>

#### Implementation of

`Catalog.availableActions`

***

### resolve()

> **resolve**(`actionName`): `CatalogEntry` \| `undefined`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/test/plugins/test-catalog.ts:21](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/test/plugins/test-catalog.ts#L21)

#### Parameters

##### actionName

`string`

#### Returns

`CatalogEntry` \| `undefined`

#### Implementation of

`Catalog.resolve`
