[**@casehubio/pages-editor-core**](../README.md)

***

[@casehubio/pages-editor-core](../README.md) / EditableText

# Interface: EditableText

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/types.ts:42](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/types.ts#L42)

## Methods

### addAnnotation()

> **addAnnotation**(`anchor`, `options`): `string`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/types.ts:69](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/types.ts#L69)

#### Parameters

##### anchor

[`Position`](Position.md)

##### options

[`AnnotationOptions`](AnnotationOptions.md)

#### Returns

`string`

***

### beginEditSession()

> **beginEditSession**(`owner`): [`EditSession`](EditSession.md)

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/types.ts:75](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/types.ts#L75)

#### Parameters

##### owner

`string`

#### Returns

[`EditSession`](EditSession.md)

***

### clearAnnotations()

> **clearAnnotations**(): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/types.ts:71](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/types.ts#L71)

#### Returns

`void`

***

### clearHighlightGroup()

> **clearHighlightGroup**(`group`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/types.ts:67](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/types.ts#L67)

#### Parameters

##### group

`string`

#### Returns

`void`

***

### clearHighlights()

> **clearHighlights**(): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/types.ts:66](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/types.ts#L66)

#### Returns

`void`

***

### createReader()

> **createReader**(`style?`): [`LineReader`](LineReader.md)

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/types.ts:73](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/types.ts#L73)

#### Parameters

##### style?

[`HighlightOptions`](HighlightOptions.md) \| [`HighlightStyle`](../type-aliases/HighlightStyle.md)

#### Returns

[`LineReader`](LineReader.md)

***

### deleteRange()

> **deleteRange**(`from`, `to`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/types.ts:52](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/types.ts#L52)

#### Parameters

##### from

[`Position`](Position.md)

##### to

[`Position`](Position.md)

#### Returns

`void`

***

### endEditSession()

> **endEditSession**(`session`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/types.ts:76](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/types.ts#L76)

#### Parameters

##### session

[`EditSession`](EditSession.md)

#### Returns

`void`

***

### findText()

> **findText**(`query`): [`Position`](Position.md)[]

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/types.ts:48](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/types.ts#L48)

#### Parameters

##### query

`string`

#### Returns

[`Position`](Position.md)[]

***

### getCursor()

> **getCursor**(): [`Position`](Position.md)

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/types.ts:55](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/types.ts#L55)

#### Returns

[`Position`](Position.md)

***

### getHighlightText()

> **getHighlightText**(`id`): `string` \| `undefined`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/types.ts:63](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/types.ts#L63)

#### Parameters

##### id

`string`

#### Returns

`string` \| `undefined`

***

### getLine()

> **getLine**(`line`): `string`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/types.ts:44](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/types.ts#L44)

#### Parameters

##### line

`number`

#### Returns

`string`

***

### getLineCount()

> **getLineCount**(): `number`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/types.ts:45](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/types.ts#L45)

#### Returns

`number`

***

### getText()

> **getText**(): `string`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/types.ts:43](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/types.ts#L43)

#### Returns

`string`

***

### highlight()

> **highlight**(`from`, `to`, `style?`): `string`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/types.ts:57](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/types.ts#L57)

#### Parameters

##### from

[`Position`](Position.md)

##### to

[`Position`](Position.md)

##### style?

[`HighlightOptions`](HighlightOptions.md) \| [`HighlightStyle`](../type-aliases/HighlightStyle.md)

#### Returns

`string`

***

### highlightBlock()

> **highlightBlock**(`pos`, `style?`): `string`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/types.ts:59](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/types.ts#L59)

#### Parameters

##### pos

[`Position`](Position.md)

##### style?

[`HighlightOptions`](HighlightOptions.md) \| [`HighlightStyle`](../type-aliases/HighlightStyle.md)

#### Returns

`string`

***

### highlightLine()

> **highlightLine**(`line`, `count?`, `style?`): `string`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/types.ts:58](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/types.ts#L58)

#### Parameters

##### line

`number`

##### count?

`number`

##### style?

[`HighlightOptions`](HighlightOptions.md) \| [`HighlightStyle`](../type-aliases/HighlightStyle.md)

#### Returns

`string`

***

### highlightRange()

> **highlightRange**(`from`, `to`, `style?`): `string`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/types.ts:60](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/types.ts#L60)

#### Parameters

##### from

[`Position`](Position.md)

##### to

[`Position`](Position.md)

##### style?

[`HighlightOptions`](HighlightOptions.md) \| [`HighlightStyle`](../type-aliases/HighlightStyle.md)

#### Returns

`string`

***

### highlightSentence()

> **highlightSentence**(`pos?`, `style?`): `string`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/types.ts:61](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/types.ts#L61)

#### Parameters

##### pos?

[`Position`](Position.md)

##### style?

[`HighlightOptions`](HighlightOptions.md) \| [`HighlightStyle`](../type-aliases/HighlightStyle.md)

#### Returns

`string`

***

### highlightText()

> **highlightText**(`query`, `style?`): `string`[]

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/types.ts:62](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/types.ts#L62)

#### Parameters

##### query

`string`

##### style?

[`HighlightOptions`](HighlightOptions.md) \| [`HighlightStyle`](../type-aliases/HighlightStyle.md)

#### Returns

`string`[]

***

### insertRawText()?

> `optional` **insertRawText**(`text`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/types.ts:78](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/types.ts#L78)

#### Parameters

##### text

`string`

#### Returns

`void`

***

### insertText()

> **insertText**(`text`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/types.ts:50](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/types.ts#L50)

#### Parameters

##### text

`string`

#### Returns

`void`

***

### listHighlights()

> **listHighlights**(): `object`[]

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/types.ts:64](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/types.ts#L64)

#### Returns

`object`[]

***

### onCursorChange()?

> `optional` **onCursorChange**(`callback`): [`Disposable`](Disposable.md)

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/types.ts:80](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/types.ts#L80)

#### Parameters

##### callback

(`position`) => `void`

#### Returns

[`Disposable`](Disposable.md)

***

### removeAnnotation()

> **removeAnnotation**(`id`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/types.ts:70](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/types.ts#L70)

#### Parameters

##### id

`string`

#### Returns

`void`

***

### removeHighlight()

> **removeHighlight**(`id`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/types.ts:65](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/types.ts#L65)

#### Parameters

##### id

`string`

#### Returns

`void`

***

### replaceRange()

> **replaceRange**(`from`, `to`, `text`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/types.ts:51](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/types.ts#L51)

#### Parameters

##### from

[`Position`](Position.md)

##### to

[`Position`](Position.md)

##### text

`string`

#### Returns

`void`

***

### selectCompletion()?

> `optional` **selectCompletion**(`label`): `boolean`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/types.ts:83](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/types.ts#L83)

#### Parameters

##### label

`string`

#### Returns

`boolean`

***

### setContent()

> **setContent**(`text`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/types.ts:46](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/types.ts#L46)

#### Parameters

##### text

`string`

#### Returns

`void`

***

### setCursor()

> **setCursor**(`line`, `col`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/types.ts:54](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/types.ts#L54)

#### Parameters

##### line

`number`

##### col

`number`

#### Returns

`void`

***

### triggerCompletion()?

> `optional` **triggerCompletion**(): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/types.ts:82](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/types.ts#L82)

#### Returns

`void`
