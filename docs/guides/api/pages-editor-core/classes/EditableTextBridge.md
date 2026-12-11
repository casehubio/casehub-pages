[**@casehubio/pages-editor-core**](../README.md)

***

[@casehubio/pages-editor-core](../README.md) / EditableTextBridge

# Abstract Class: EditableTextBridge

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/editable-text-bridge.ts:17](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/editable-text-bridge.ts#L17)

## Implements

- [`EditableText`](../interfaces/EditableText.md)

## Constructors

### Constructor

> **new EditableTextBridge**(): `EditableTextBridge`

#### Returns

`EditableTextBridge`

## Properties

### \_highlights

> `protected` **\_highlights**: `Map`\<`string`, \{ `from`: [`Position`](../interfaces/Position.md); `style`: [`HighlightOptions`](../interfaces/HighlightOptions.md); `to`: [`Position`](../interfaces/Position.md); \}\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/editable-text-bridge.ts:18](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/editable-text-bridge.ts#L18)

## Accessors

### activeAnnotations

#### Get Signature

> **get** **activeAnnotations**(): `ReadonlyMap`\<`string`, [`StoredAnnotation`](../interfaces/StoredAnnotation.md)\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/editable-text-bridge.ts:219](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/editable-text-bridge.ts#L219)

##### Returns

`ReadonlyMap`\<`string`, [`StoredAnnotation`](../interfaces/StoredAnnotation.md)\>

***

### activeHighlights

#### Get Signature

> **get** **activeHighlights**(): `ReadonlyMap`\<`string`, \{ `from`: [`Position`](../interfaces/Position.md); `style`: [`HighlightOptions`](../interfaces/HighlightOptions.md); `to`: [`Position`](../interfaces/Position.md); \}\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/editable-text-bridge.ts:215](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/editable-text-bridge.ts#L215)

##### Returns

`ReadonlyMap`\<`string`, \{ `from`: [`Position`](../interfaces/Position.md); `style`: [`HighlightOptions`](../interfaces/HighlightOptions.md); `to`: [`Position`](../interfaces/Position.md); \}\>

***

### annotationCount

#### Get Signature

> **get** **annotationCount**(): `number`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/editable-text-bridge.ts:211](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/editable-text-bridge.ts#L211)

##### Returns

`number`

***

### isSessionActive

#### Get Signature

> **get** **isSessionActive**(): `boolean`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/editable-text-bridge.ts:270](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/editable-text-bridge.ts#L270)

##### Returns

`boolean`

## Methods

### \_genId()

> `protected` **\_genId**(`prefix`): `string`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/editable-text-bridge.ts:39](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/editable-text-bridge.ts#L39)

#### Parameters

##### prefix

`string`

#### Returns

`string`

***

### addAnnotation()

> **addAnnotation**(`anchor`, `options`): `string`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/editable-text-bridge.ts:193](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/editable-text-bridge.ts#L193)

#### Parameters

##### anchor

[`Position`](../interfaces/Position.md)

##### options

[`AnnotationOptions`](../interfaces/AnnotationOptions.md)

#### Returns

`string`

#### Implementation of

[`EditableText`](../interfaces/EditableText.md).[`addAnnotation`](../interfaces/EditableText.md#addannotation)

***

### applyHighlight()

> `abstract` `protected` **applyHighlight**(`id`, `from`, `to`, `style`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/editable-text-bridge.ts:43](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/editable-text-bridge.ts#L43)

#### Parameters

##### id

`string`

##### from

[`Position`](../interfaces/Position.md)

##### to

[`Position`](../interfaces/Position.md)

##### style

[`HighlightOptions`](../interfaces/HighlightOptions.md)

#### Returns

`void`

***

### beginEditSession()

> **beginEditSession**(`owner`): [`EditSession`](../interfaces/EditSession.md)

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/editable-text-bridge.ts:223](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/editable-text-bridge.ts#L223)

#### Parameters

##### owner

`string`

#### Returns

[`EditSession`](../interfaces/EditSession.md)

#### Implementation of

[`EditableText`](../interfaces/EditableText.md).[`beginEditSession`](../interfaces/EditableText.md#begineditsession)

***

### clearAnnotations()

> **clearAnnotations**(): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/editable-text-bridge.ts:203](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/editable-text-bridge.ts#L203)

#### Returns

`void`

#### Implementation of

[`EditableText`](../interfaces/EditableText.md).[`clearAnnotations`](../interfaces/EditableText.md#clearannotations)

***

### clearHighlightDecorations()

> `abstract` `protected` **clearHighlightDecorations**(): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/editable-text-bridge.ts:45](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/editable-text-bridge.ts#L45)

#### Returns

`void`

***

### clearHighlightGroup()

> **clearHighlightGroup**(`group`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/editable-text-bridge.ts:77](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/editable-text-bridge.ts#L77)

#### Parameters

##### group

`string`

#### Returns

`void`

#### Implementation of

[`EditableText`](../interfaces/EditableText.md).[`clearHighlightGroup`](../interfaces/EditableText.md#clearhighlightgroup)

***

### clearHighlights()

> **clearHighlights**(): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/editable-text-bridge.ts:72](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/editable-text-bridge.ts#L72)

#### Returns

`void`

#### Implementation of

[`EditableText`](../interfaces/EditableText.md).[`clearHighlights`](../interfaces/EditableText.md#clearhighlights)

***

### createReader()

> **createReader**(`style?`): [`LineReader`](../interfaces/LineReader.md)

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/editable-text-bridge.ts:189](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/editable-text-bridge.ts#L189)

#### Parameters

##### style?

[`HighlightOptions`](../interfaces/HighlightOptions.md) \| [`HighlightStyle`](../type-aliases/HighlightStyle.md)

#### Returns

[`LineReader`](../interfaces/LineReader.md)

#### Implementation of

[`EditableText`](../interfaces/EditableText.md).[`createReader`](../interfaces/EditableText.md#createreader)

***

### deleteRange()

> `abstract` **deleteRange**(`from`, `to`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/editable-text-bridge.ts:54](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/editable-text-bridge.ts#L54)

#### Parameters

##### from

[`Position`](../interfaces/Position.md)

##### to

[`Position`](../interfaces/Position.md)

#### Returns

`void`

#### Implementation of

[`EditableText`](../interfaces/EditableText.md).[`deleteRange`](../interfaces/EditableText.md#deleterange)

***

### endEditSession()

> **endEditSession**(`session`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/editable-text-bridge.ts:263](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/editable-text-bridge.ts#L263)

#### Parameters

##### session

[`EditSession`](../interfaces/EditSession.md)

#### Returns

`void`

#### Implementation of

[`EditableText`](../interfaces/EditableText.md).[`endEditSession`](../interfaces/EditableText.md#endeditsession)

***

### findText()

> `abstract` **findText**(`query`): [`Position`](../interfaces/Position.md)[]

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/editable-text-bridge.ts:51](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/editable-text-bridge.ts#L51)

#### Parameters

##### query

`string`

#### Returns

[`Position`](../interfaces/Position.md)[]

#### Implementation of

[`EditableText`](../interfaces/EditableText.md).[`findText`](../interfaces/EditableText.md#findtext)

***

### getAnnotation()

> **getAnnotation**(`id`): [`StoredAnnotation`](../interfaces/StoredAnnotation.md) \| `undefined`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/editable-text-bridge.ts:207](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/editable-text-bridge.ts#L207)

#### Parameters

##### id

`string`

#### Returns

[`StoredAnnotation`](../interfaces/StoredAnnotation.md) \| `undefined`

***

### getCursor()

> `abstract` **getCursor**(): [`Position`](../interfaces/Position.md)

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/editable-text-bridge.ts:56](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/editable-text-bridge.ts#L56)

#### Returns

[`Position`](../interfaces/Position.md)

#### Implementation of

[`EditableText`](../interfaces/EditableText.md).[`getCursor`](../interfaces/EditableText.md#getcursor)

***

### getHighlightText()

> **getHighlightText**(`id`): `string` \| `undefined`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/editable-text-bridge.ts:86](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/editable-text-bridge.ts#L86)

#### Parameters

##### id

`string`

#### Returns

`string` \| `undefined`

#### Implementation of

[`EditableText`](../interfaces/EditableText.md).[`getHighlightText`](../interfaces/EditableText.md#gethighlighttext)

***

### getLine()

> `abstract` **getLine**(`line`): `string`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/editable-text-bridge.ts:48](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/editable-text-bridge.ts#L48)

#### Parameters

##### line

`number`

#### Returns

`string`

#### Implementation of

[`EditableText`](../interfaces/EditableText.md).[`getLine`](../interfaces/EditableText.md#getline)

***

### getLineCount()

> `abstract` **getLineCount**(): `number`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/editable-text-bridge.ts:49](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/editable-text-bridge.ts#L49)

#### Returns

`number`

#### Implementation of

[`EditableText`](../interfaces/EditableText.md).[`getLineCount`](../interfaces/EditableText.md#getlinecount)

***

### getText()

> `abstract` **getText**(): `string`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/editable-text-bridge.ts:47](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/editable-text-bridge.ts#L47)

#### Returns

`string`

#### Implementation of

[`EditableText`](../interfaces/EditableText.md).[`getText`](../interfaces/EditableText.md#gettext)

***

### highlight()

> **highlight**(`from`, `to`, `style?`): `string`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/editable-text-bridge.ts:58](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/editable-text-bridge.ts#L58)

#### Parameters

##### from

[`Position`](../interfaces/Position.md)

##### to

[`Position`](../interfaces/Position.md)

##### style?

[`HighlightOptions`](../interfaces/HighlightOptions.md) \| [`HighlightStyle`](../type-aliases/HighlightStyle.md)

#### Returns

`string`

#### Implementation of

[`EditableText`](../interfaces/EditableText.md).[`highlight`](../interfaces/EditableText.md#highlight)

***

### highlightBlock()

> **highlightBlock**(`pos`, `style?`): `string`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/editable-text-bridge.ts:131](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/editable-text-bridge.ts#L131)

#### Parameters

##### pos

[`Position`](../interfaces/Position.md)

##### style?

[`HighlightOptions`](../interfaces/HighlightOptions.md) \| [`HighlightStyle`](../type-aliases/HighlightStyle.md)

#### Returns

`string`

#### Implementation of

[`EditableText`](../interfaces/EditableText.md).[`highlightBlock`](../interfaces/EditableText.md#highlightblock)

***

### highlightLine()

> **highlightLine**(`line`, `count?`, `style?`): `string`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/editable-text-bridge.ts:120](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/editable-text-bridge.ts#L120)

#### Parameters

##### line

`number`

##### count?

`number`

##### style?

[`HighlightOptions`](../interfaces/HighlightOptions.md) \| [`HighlightStyle`](../type-aliases/HighlightStyle.md)

#### Returns

`string`

#### Implementation of

[`EditableText`](../interfaces/EditableText.md).[`highlightLine`](../interfaces/EditableText.md#highlightline)

***

### highlightRange()

> **highlightRange**(`from`, `to`, `style?`): `string`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/editable-text-bridge.ts:116](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/editable-text-bridge.ts#L116)

#### Parameters

##### from

[`Position`](../interfaces/Position.md)

##### to

[`Position`](../interfaces/Position.md)

##### style?

[`HighlightOptions`](../interfaces/HighlightOptions.md) \| [`HighlightStyle`](../type-aliases/HighlightStyle.md)

#### Returns

`string`

#### Implementation of

[`EditableText`](../interfaces/EditableText.md).[`highlightRange`](../interfaces/EditableText.md#highlightrange)

***

### highlightSentence()

> **highlightSentence**(`pos?`, `style?`): `string`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/editable-text-bridge.ts:148](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/editable-text-bridge.ts#L148)

#### Parameters

##### pos?

[`Position`](../interfaces/Position.md)

##### style?

[`HighlightOptions`](../interfaces/HighlightOptions.md) \| [`HighlightStyle`](../type-aliases/HighlightStyle.md)

#### Returns

`string`

#### Implementation of

[`EditableText`](../interfaces/EditableText.md).[`highlightSentence`](../interfaces/EditableText.md#highlightsentence)

***

### highlightText()

> **highlightText**(`query`, `style?`): `string`[]

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/editable-text-bridge.ts:182](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/editable-text-bridge.ts#L182)

#### Parameters

##### query

`string`

##### style?

[`HighlightOptions`](../interfaces/HighlightOptions.md) \| [`HighlightStyle`](../type-aliases/HighlightStyle.md)

#### Returns

`string`[]

#### Implementation of

[`EditableText`](../interfaces/EditableText.md).[`highlightText`](../interfaces/EditableText.md#highlighttext)

***

### insertText()

> `abstract` **insertText**(`text`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/editable-text-bridge.ts:52](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/editable-text-bridge.ts#L52)

#### Parameters

##### text

`string`

#### Returns

`void`

#### Implementation of

[`EditableText`](../interfaces/EditableText.md).[`insertText`](../interfaces/EditableText.md#inserttext)

***

### listHighlights()

> **listHighlights**(): `object`[]

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/editable-text-bridge.ts:103](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/editable-text-bridge.ts#L103)

#### Returns

`object`[]

#### Implementation of

[`EditableText`](../interfaces/EditableText.md).[`listHighlights`](../interfaces/EditableText.md#listhighlights)

***

### notifyCursorChange()

> `protected` **notifyCursorChange**(`position`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/editable-text-bridge.ts:35](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/editable-text-bridge.ts#L35)

#### Parameters

##### position

[`Position`](../interfaces/Position.md)

#### Returns

`void`

***

### onCursorChange()

> **onCursorChange**(`callback`): [`Disposable`](../interfaces/Disposable.md)

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/editable-text-bridge.ts:25](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/editable-text-bridge.ts#L25)

#### Parameters

##### callback

(`position`) => `void`

#### Returns

[`Disposable`](../interfaces/Disposable.md)

#### Implementation of

[`EditableText`](../interfaces/EditableText.md).[`onCursorChange`](../interfaces/EditableText.md#oncursorchange)

***

### removeAnnotation()

> **removeAnnotation**(`id`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/editable-text-bridge.ts:199](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/editable-text-bridge.ts#L199)

#### Parameters

##### id

`string`

#### Returns

`void`

#### Implementation of

[`EditableText`](../interfaces/EditableText.md).[`removeAnnotation`](../interfaces/EditableText.md#removeannotation)

***

### removeHighlight()

> **removeHighlight**(`id`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/editable-text-bridge.ts:66](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/editable-text-bridge.ts#L66)

#### Parameters

##### id

`string`

#### Returns

`void`

#### Implementation of

[`EditableText`](../interfaces/EditableText.md).[`removeHighlight`](../interfaces/EditableText.md#removehighlight)

***

### removeHighlightDecoration()

> `abstract` `protected` **removeHighlightDecoration**(`id`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/editable-text-bridge.ts:44](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/editable-text-bridge.ts#L44)

#### Parameters

##### id

`string`

#### Returns

`void`

***

### replaceRange()

> `abstract` **replaceRange**(`from`, `to`, `text`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/editable-text-bridge.ts:53](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/editable-text-bridge.ts#L53)

#### Parameters

##### from

[`Position`](../interfaces/Position.md)

##### to

[`Position`](../interfaces/Position.md)

##### text

`string`

#### Returns

`void`

#### Implementation of

[`EditableText`](../interfaces/EditableText.md).[`replaceRange`](../interfaces/EditableText.md#replacerange)

***

### setContent()

> `abstract` **setContent**(`text`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/editable-text-bridge.ts:50](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/editable-text-bridge.ts#L50)

#### Parameters

##### text

`string`

#### Returns

`void`

#### Implementation of

[`EditableText`](../interfaces/EditableText.md).[`setContent`](../interfaces/EditableText.md#setcontent)

***

### setCursor()

> `abstract` **setCursor**(`line`, `col`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/editable-text-bridge.ts:55](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/editable-text-bridge.ts#L55)

#### Parameters

##### line

`number`

##### col

`number`

#### Returns

`void`

#### Implementation of

[`EditableText`](../interfaces/EditableText.md).[`setCursor`](../interfaces/EditableText.md#setcursor)
