[**@casehubio/pages-primitives**](../README.md)

***

[@casehubio/pages-primitives](../README.md) / RangeSelectController

# Class: RangeSelectController

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-primitives/src/status-step/range-select-controller.ts:5](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-primitives/src/status-step/range-select-controller.ts#L5)

## Implements

- `ReactiveController`

## Constructors

### Constructor

> **new RangeSelectController**(`host`, `getItems`): `RangeSelectController`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-primitives/src/status-step/range-select-controller.ts:15](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-primitives/src/status-step/range-select-controller.ts#L15)

#### Parameters

##### host

`ReactiveControllerHost` & `HTMLElement`

##### getItems

() => [`StatusStepNode`](../interfaces/StatusStepNode.md)[]

#### Returns

`RangeSelectController`

## Accessors

### anchorIndex

#### Get Signature

> **get** **anchorIndex**(): `number` \| `null`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-primitives/src/status-step/range-select-controller.ts:12](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-primitives/src/status-step/range-select-controller.ts#L12)

##### Returns

`number` \| `null`

***

### extentIndex

#### Get Signature

> **get** **extentIndex**(): `number` \| `null`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-primitives/src/status-step/range-select-controller.ts:13](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-primitives/src/status-step/range-select-controller.ts#L13)

##### Returns

`number` \| `null`

## Methods

### handleClick()

> **handleClick**(`index`, `shiftKey`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-primitives/src/status-step/range-select-controller.ts:36](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-primitives/src/status-step/range-select-controller.ts#L36)

#### Parameters

##### index

`number`

##### shiftKey

`boolean`

#### Returns

`void`

***

### hostConnected()

> **hostConnected**(): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-primitives/src/status-step/range-select-controller.ts:24](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-primitives/src/status-step/range-select-controller.ts#L24)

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

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-primitives/src/status-step/range-select-controller.ts:28](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-primitives/src/status-step/range-select-controller.ts#L28)

Called when the host is disconnected from the component tree. For custom
element hosts, this corresponds to the `disconnectedCallback()` lifecycle,
which is called the host or an ancestor component is disconnected from the
document.

#### Returns

`void`

#### Implementation of

`ReactiveController.hostDisconnected`

***

### isAnchor()

> **isAnchor**(`index`): `boolean`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-primitives/src/status-step/range-select-controller.ts:62](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-primitives/src/status-step/range-select-controller.ts#L62)

#### Parameters

##### index

`number`

#### Returns

`boolean`

***

### isExtent()

> **isExtent**(`index`): `boolean`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-primitives/src/status-step/range-select-controller.ts:66](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-primitives/src/status-step/range-select-controller.ts#L66)

#### Parameters

##### index

`number`

#### Returns

`boolean`

***

### isInRange()

> **isInRange**(`index`): `boolean`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-primitives/src/status-step/range-select-controller.ts:54](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-primitives/src/status-step/range-select-controller.ts#L54)

#### Parameters

##### index

`number`

#### Returns

`boolean`

***

### setRange()

> **setRange**(`anchorIndex`, `extentIndex`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-primitives/src/status-step/range-select-controller.ts:70](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-primitives/src/status-step/range-select-controller.ts#L70)

#### Parameters

##### anchorIndex

`number` \| `null`

##### extentIndex

`number` \| `null`

#### Returns

`void`

***

### teardown()

> **teardown**(): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-primitives/src/status-step/range-select-controller.ts:32](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-primitives/src/status-step/range-select-controller.ts#L32)

#### Returns

`void`
