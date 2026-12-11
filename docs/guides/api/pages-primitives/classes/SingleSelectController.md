[**@casehubio/pages-primitives**](../README.md)

***

[@casehubio/pages-primitives](../README.md) / SingleSelectController

# Class: SingleSelectController

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-primitives/src/status-step/single-select-controller.ts:5](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-primitives/src/status-step/single-select-controller.ts#L5)

## Implements

- `ReactiveController`

## Constructors

### Constructor

> **new SingleSelectController**(`host`, `getItems`): `SingleSelectController`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-primitives/src/status-step/single-select-controller.ts:9](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-primitives/src/status-step/single-select-controller.ts#L9)

#### Parameters

##### host

`ReactiveControllerHost` & `HTMLElement`

##### getItems

() => [`StatusStepNode`](../interfaces/StatusStepNode.md)[]

#### Returns

`SingleSelectController`

## Methods

### handleClick()

> **handleClick**(`index`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-primitives/src/status-step/single-select-controller.ts:30](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-primitives/src/status-step/single-select-controller.ts#L30)

#### Parameters

##### index

`number`

#### Returns

`void`

***

### hostConnected()

> **hostConnected**(): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-primitives/src/status-step/single-select-controller.ts:18](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-primitives/src/status-step/single-select-controller.ts#L18)

Called when the host is connected to the component tree. For custom
element hosts, this corresponds to the `connectedCallback()` lifecycle,
which is only called when the component is connected to the document.

#### Returns

`void`

#### Implementation of

`ReactiveController.hostConnected`

***

### hostDisconnected()

> **hostDisconnected**(): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-primitives/src/status-step/single-select-controller.ts:22](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-primitives/src/status-step/single-select-controller.ts#L22)

Called when the host is disconnected from the component tree. For custom
element hosts, this corresponds to the `disconnectedCallback()` lifecycle,
which is called the host or an ancestor component is disconnected from the
document.

#### Returns

`void`

#### Implementation of

`ReactiveController.hostDisconnected`

***

### teardown()

> **teardown**(): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-primitives/src/status-step/single-select-controller.ts:26](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-primitives/src/status-step/single-select-controller.ts#L26)

#### Returns

`void`
