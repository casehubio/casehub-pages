[**@casehubio/pages-markdown-editor**](../README.md)

***

[@casehubio/pages-markdown-editor](../README.md) / AnnotationRenderer

# Class: AnnotationRenderer

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-markdown-editor/src/overlay/annotation-renderer.ts:12](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-markdown-editor/src/overlay/annotation-renderer.ts#L12)

## Constructors

### Constructor

> **new AnnotationRenderer**(`overlay`, `coordsAt`): `AnnotationRenderer`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-markdown-editor/src/overlay/annotation-renderer.ts:16](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-markdown-editor/src/overlay/annotation-renderer.ts#L16)

#### Parameters

##### overlay

`HTMLElement`

##### coordsAt

`CoordsProvider`

#### Returns

`AnnotationRenderer`

## Accessors

### count

#### Get Signature

> **get** **count**(): `number`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-markdown-editor/src/overlay/annotation-renderer.ts:43](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-markdown-editor/src/overlay/annotation-renderer.ts#L43)

##### Returns

`number`

## Methods

### add()

> **add**(`id`, `anchor`, `options`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-markdown-editor/src/overlay/annotation-renderer.ts:21](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-markdown-editor/src/overlay/annotation-renderer.ts#L21)

#### Parameters

##### id

`string`

##### anchor

`Position`

##### options

`AnnotationOptions`

#### Returns

`void`

***

### clear()

> **clear**(): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-markdown-editor/src/overlay/annotation-renderer.ts:36](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-markdown-editor/src/overlay/annotation-renderer.ts#L36)

#### Returns

`void`

***

### destroy()

> **destroy**(): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-markdown-editor/src/overlay/annotation-renderer.ts:69](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-markdown-editor/src/overlay/annotation-renderer.ts#L69)

#### Returns

`void`

***

### remove()

> **remove**(`id`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-markdown-editor/src/overlay/annotation-renderer.ts:28](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-markdown-editor/src/overlay/annotation-renderer.ts#L28)

#### Parameters

##### id

`string`

#### Returns

`void`

***

### reposition()

> **reposition**(): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-markdown-editor/src/overlay/annotation-renderer.ts:47](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-markdown-editor/src/overlay/annotation-renderer.ts#L47)

#### Returns

`void`

***

### startTracking()

> **startTracking**(): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-markdown-editor/src/overlay/annotation-renderer.ts:53](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-markdown-editor/src/overlay/annotation-renderer.ts#L53)

#### Returns

`void`

***

### stopTracking()

> **stopTracking**(): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-markdown-editor/src/overlay/annotation-renderer.ts:62](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-markdown-editor/src/overlay/annotation-renderer.ts#L62)

#### Returns

`void`
