[**@casehubio/pages-diagram-core**](../README.md)

***

[@casehubio/pages-diagram-core](../README.md) / YamlSyncController

# Class: YamlSyncController

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/yaml-sync-controller.ts:32](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/yaml-sync-controller.ts#L32)

## Implements

- `ReactiveController`

## Constructors

### Constructor

> **new YamlSyncController**(`host`, `options?`): `YamlSyncController`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/yaml-sync-controller.ts:46](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/yaml-sync-controller.ts#L46)

#### Parameters

##### host

`ReactiveControllerHost` & `HTMLElement`

##### options?

[`SyncOptions`](../interfaces/SyncOptions.md)

#### Returns

`YamlSyncController`

## Properties

### editMode

> **editMode**: `boolean` = `false`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/yaml-sync-controller.ts:44](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/yaml-sync-controller.ts#L44)

***

### syncedNodeId

> **syncedNodeId**: `string` \| `undefined` = `undefined`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/yaml-sync-controller.ts:43](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/yaml-sync-controller.ts#L43)

## Methods

### hostConnected()

> **hostConnected**(): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/yaml-sync-controller.ts:70](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/yaml-sync-controller.ts#L70)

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

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/yaml-sync-controller.ts:74](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/yaml-sync-controller.ts#L74)

Called when the host is disconnected from the component tree. For custom
element hosts, this corresponds to the `disconnectedCallback()` lifecycle,
which is called the host or an ancestor component is disconnected from the
document.

#### Returns

`void`

#### Implementation of

`ReactiveController.hostDisconnected`

***

### setEditorBridge()

> **setEditorBridge**(`bridge`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/yaml-sync-controller.ts:56](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/yaml-sync-controller.ts#L56)

#### Parameters

##### bridge

`EditableTextBridge`

#### Returns

`void`

***

### setResolver()

> **setResolver**(`resolver`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/yaml-sync-controller.ts:52](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/yaml-sync-controller.ts#L52)

#### Parameters

##### resolver

[`YamlPathResolver`](YamlPathResolver.md)

#### Returns

`void`

***

### setScrollTo()

> **setScrollTo**(`fn`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/yaml-sync-controller.ts:61](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/yaml-sync-controller.ts#L61)

#### Parameters

##### fn

(`offset`) => `void`

#### Returns

`void`

***

### toggleEditMode()

> **toggleEditMode**(): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/yaml-sync-controller.ts:65](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/yaml-sync-controller.ts#L65)

#### Returns

`void`
