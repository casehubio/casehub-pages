[**@casehubio/pages-data**](../README.md)

***

[@casehubio/pages-data](../README.md) / PlaybookController

# Interface: PlaybookController

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/controller.ts:29](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/controller.ts#L29)

## Properties

### activeAnnotations

> `readonly` **activeAnnotations**: readonly [`PlaybookAnnotation`](PlaybookAnnotation.md)[]

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/controller.ts:39](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/controller.ts#L39)

***

### elapsed

> `readonly` **elapsed**: `number`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/controller.ts:38](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/controller.ts#L38)

***

### pending

> `readonly` **pending**: `number`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/controller.ts:36](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/controller.ts#L36)

***

### playing

> `readonly` **playing**: `boolean`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/controller.ts:34](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/controller.ts#L34)

***

### speed

> `readonly` **speed**: `number`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/controller.ts:30](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/controller.ts#L30)

## Methods

### logEvent()

> **logEvent**(`entry`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/controller.ts:42](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/controller.ts#L42)

#### Parameters

##### entry

[`EventLogEntry`](EventLogEntry.md)

#### Returns

`void`

***

### onAnnotation()

> **onAnnotation**(`listener`): [`Disposable`](Disposable.md)

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/controller.ts:40](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/controller.ts#L40)

#### Parameters

##### listener

(`annotations`) => `void`

#### Returns

[`Disposable`](Disposable.md)

***

### onEvent()

> **onEvent**(`listener`): [`Disposable`](Disposable.md)

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/controller.ts:41](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/controller.ts#L41)

#### Parameters

##### listener

(`entry`) => `void`

#### Returns

[`Disposable`](Disposable.md)

***

### pause()

> **pause**(): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/controller.ts:33](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/controller.ts#L33)

#### Returns

`void`

***

### play()

> **play**(): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/controller.ts:32](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/controller.ts#L32)

#### Returns

`void`

***

### schedule()

> **schedule**(`delayMs`, `callback`): [`Disposable`](Disposable.md)

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/controller.ts:37](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/controller.ts#L37)

#### Parameters

##### delayMs

`number`

##### callback

() => `void`

#### Returns

[`Disposable`](Disposable.md)

***

### setSpeed()

> **setSpeed**(`multiplier`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/controller.ts:31](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/controller.ts#L31)

#### Parameters

##### multiplier

`number`

#### Returns

`void`

***

### step()

> **step**(): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/controller.ts:35](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/controller.ts#L35)

#### Returns

`void`
