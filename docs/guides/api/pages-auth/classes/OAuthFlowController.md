[**@casehubio/pages-auth**](../README.md)

***

[@casehubio/pages-auth](../README.md) / OAuthFlowController

# Class: OAuthFlowController

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-auth/src/controllers/oauth-flow-controller.ts:15](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-auth/src/controllers/oauth-flow-controller.ts#L15)

## Constructors

### Constructor

> **new OAuthFlowController**(): `OAuthFlowController`

#### Returns

`OAuthFlowController`

## Methods

### cancel()

> **cancel**(): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-auth/src/controllers/oauth-flow-controller.ts:74](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-auth/src/controllers/oauth-flow-controller.ts#L74)

#### Returns

`void`

***

### start()

> **start**(`options`): `Promise`\<[`OAuthFlowResult`](../interfaces/OAuthFlowResult.md)\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-auth/src/controllers/oauth-flow-controller.ts:18](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-auth/src/controllers/oauth-flow-controller.ts#L18)

#### Parameters

##### options

[`OAuthFlowOptions`](../interfaces/OAuthFlowOptions.md)

#### Returns

`Promise`\<[`OAuthFlowResult`](../interfaces/OAuthFlowResult.md)\>

***

### checkRedirectReturn()

> `static` **checkRedirectReturn**(): [`OAuthFlowResult`](../interfaces/OAuthFlowResult.md) \| `null`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-auth/src/controllers/oauth-flow-controller.ts:82](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-auth/src/controllers/oauth-flow-controller.ts#L82)

#### Returns

[`OAuthFlowResult`](../interfaces/OAuthFlowResult.md) \| `null`
