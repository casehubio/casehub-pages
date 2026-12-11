[**@casehubio/pages-diagram-core**](../README.md)

***

[@casehubio/pages-diagram-core](../README.md) / YamlPathResolver

# Class: YamlPathResolver

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/yaml-path-resolver.ts:18](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/yaml-path-resolver.ts#L18)

## Constructors

### Constructor

> **new YamlPathResolver**(`yaml`, `yamlPaths`): `YamlPathResolver`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/yaml-path-resolver.ts:24](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/yaml-path-resolver.ts#L24)

#### Parameters

##### yaml

`string`

##### yamlPaths

`ReadonlyMap`\<`string`, readonly (`string` \| `number`)[]\>

#### Returns

`YamlPathResolver`

## Methods

### findNodeAtCursor()

> **findNodeAtCursor**(`line`, `col`): `string` \| `undefined`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/yaml-path-resolver.ts:41](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/yaml-path-resolver.ts#L41)

#### Parameters

##### line

`number`

##### col

`number`

#### Returns

`string` \| `undefined`

***

### rebuildIndex()

> **rebuildIndex**(`yaml`, `yamlPaths`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/yaml-path-resolver.ts:56](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/yaml-path-resolver.ts#L56)

#### Parameters

##### yaml

`string`

##### yamlPaths

`ReadonlyMap`\<`string`, readonly (`string` \| `number`)[]\>

#### Returns

`void`

***

### resolveRange()

> **resolveRange**(`nodeId`): [`SourceRange`](../interfaces/SourceRange.md) \| `undefined`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/yaml-path-resolver.ts:30](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/yaml-path-resolver.ts#L30)

#### Parameters

##### nodeId

`string`

#### Returns

[`SourceRange`](../interfaces/SourceRange.md) \| `undefined`
