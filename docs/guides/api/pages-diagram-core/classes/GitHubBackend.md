[**@casehubio/pages-diagram-core**](../README.md)

***

[@casehubio/pages-diagram-core](../README.md) / GitHubBackend

# Class: GitHubBackend

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/github-backend.ts:11](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/github-backend.ts#L11)

## Implements

- `PersistenceBackend`

## Constructors

### Constructor

> **new GitHubBackend**(`config`): `GitHubBackend`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/github-backend.ts:18](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/github-backend.ts#L18)

#### Parameters

##### config

[`GitHubBackendConfig`](../interfaces/GitHubBackendConfig.md)

#### Returns

`GitHubBackend`

## Methods

### read()

> **read**(`uri`): `Promise`\<`ReadResult`\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/github-backend.ts:26](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/github-backend.ts#L26)

#### Parameters

##### uri

`string`

#### Returns

`Promise`\<`ReadResult`\>

#### Implementation of

`PersistenceBackend.read`

***

### write()

> **write**(`uri`, `yaml`, `expectedVersion`): `Promise`\<`WriteResult`\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/github-backend.ts:40](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/github-backend.ts#L40)

#### Parameters

##### uri

`string`

##### yaml

`string`

##### expectedVersion

`string`

#### Returns

`Promise`\<`WriteResult`\>

#### Implementation of

`PersistenceBackend.write`
