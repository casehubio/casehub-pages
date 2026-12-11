[**@casehubio/pages-markdown-editor**](../README.md)

***

[@casehubio/pages-markdown-editor](../README.md) / MarkdownEditorBridge

# Class: MarkdownEditorBridge

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-markdown-editor/src/markdown-editor-bridge.ts:12](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-markdown-editor/src/markdown-editor-bridge.ts#L12)

## Extends

- `EditableTextBridge`

## Constructors

### Constructor

> **new MarkdownEditorBridge**(`view`, `serializer`, `parser?`): `MarkdownEditorBridge`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-markdown-editor/src/markdown-editor-bridge.ts:18](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-markdown-editor/src/markdown-editor-bridge.ts#L18)

#### Parameters

##### view

`EditorView`

##### serializer

`Serializer`

##### parser?

`Parser`

#### Returns

`MarkdownEditorBridge`

#### Overrides

`EditableTextBridge.constructor`

## Properties

### \_highlights

> `protected` **\_highlights**: `Map`\<`string`, \{ `from`: `Position`; `style`: `HighlightOptions`; `to`: `Position`; \}\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/editable-text-bridge.ts:18](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/editable-text-bridge.ts#L18)

#### Inherited from

`EditableTextBridge._highlights`

## Accessors

### activeAnnotations

#### Get Signature

> **get** **activeAnnotations**(): `ReadonlyMap`\<`string`, `StoredAnnotation`\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/editable-text-bridge.ts:219](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/editable-text-bridge.ts#L219)

##### Returns

`ReadonlyMap`\<`string`, `StoredAnnotation`\>

#### Inherited from

`EditableTextBridge.activeAnnotations`

***

### activeHighlights

#### Get Signature

> **get** **activeHighlights**(): `ReadonlyMap`\<`string`, \{ `from`: `Position`; `style`: `HighlightOptions`; `to`: `Position`; \}\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/editable-text-bridge.ts:215](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/editable-text-bridge.ts#L215)

##### Returns

`ReadonlyMap`\<`string`, \{ `from`: `Position`; `style`: `HighlightOptions`; `to`: `Position`; \}\>

#### Inherited from

`EditableTextBridge.activeHighlights`

***

### annotationCount

#### Get Signature

> **get** **annotationCount**(): `number`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/editable-text-bridge.ts:211](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/editable-text-bridge.ts#L211)

##### Returns

`number`

#### Inherited from

`EditableTextBridge.annotationCount`

***

### isSessionActive

#### Get Signature

> **get** **isSessionActive**(): `boolean`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/editable-text-bridge.ts:270](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/editable-text-bridge.ts#L270)

##### Returns

`boolean`

#### Inherited from

`EditableTextBridge.isSessionActive`

## Methods

### \_genId()

> `protected` **\_genId**(`prefix`): `string`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/editable-text-bridge.ts:39](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/editable-text-bridge.ts#L39)

#### Parameters

##### prefix

`string`

#### Returns

`string`

#### Inherited from

`EditableTextBridge._genId`

***

### addAnnotation()

> **addAnnotation**(`anchor`, `options`): `string`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/editable-text-bridge.ts:193](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/editable-text-bridge.ts#L193)

#### Parameters

##### anchor

`Position`

##### options

`AnnotationOptions`

#### Returns

`string`

#### Inherited from

`EditableTextBridge.addAnnotation`

***

### applyHighlight()

> `protected` **applyHighlight**(`id`, `from`, `to`, `style`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-markdown-editor/src/markdown-editor-bridge.ts:209](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-markdown-editor/src/markdown-editor-bridge.ts#L209)

#### Parameters

##### id

`string`

##### from

`Position`

##### to

`Position`

##### style

`HighlightOptions`

#### Returns

`void`

#### Overrides

`EditableTextBridge.applyHighlight`

***

### beginEditSession()

> **beginEditSession**(`owner`): `EditSession`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/editable-text-bridge.ts:223](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/editable-text-bridge.ts#L223)

#### Parameters

##### owner

`string`

#### Returns

`EditSession`

#### Inherited from

`EditableTextBridge.beginEditSession`

***

### clearAnnotations()

> **clearAnnotations**(): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/editable-text-bridge.ts:203](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/editable-text-bridge.ts#L203)

#### Returns

`void`

#### Inherited from

`EditableTextBridge.clearAnnotations`

***

### clearHighlightDecorations()

> `protected` **clearHighlightDecorations**(): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-markdown-editor/src/markdown-editor-bridge.ts:232](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-markdown-editor/src/markdown-editor-bridge.ts#L232)

#### Returns

`void`

#### Overrides

`EditableTextBridge.clearHighlightDecorations`

***

### clearHighlightGroup()

> **clearHighlightGroup**(`group`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/editable-text-bridge.ts:77](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/editable-text-bridge.ts#L77)

#### Parameters

##### group

`string`

#### Returns

`void`

#### Inherited from

`EditableTextBridge.clearHighlightGroup`

***

### clearHighlights()

> **clearHighlights**(): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/editable-text-bridge.ts:72](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/editable-text-bridge.ts#L72)

#### Returns

`void`

#### Inherited from

`EditableTextBridge.clearHighlights`

***

### createReader()

> **createReader**(`style?`): `LineReader`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-markdown-editor/src/markdown-editor-bridge.ts:336](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-markdown-editor/src/markdown-editor-bridge.ts#L336)

#### Parameters

##### style?

`HighlightOptions` \| `HighlightStyle`

#### Returns

`LineReader`

#### Overrides

`EditableTextBridge.createReader`

***

### deleteRange()

> **deleteRange**(`from`, `to`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-markdown-editor/src/markdown-editor-bridge.ts:189](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-markdown-editor/src/markdown-editor-bridge.ts#L189)

#### Parameters

##### from

`Position`

##### to

`Position`

#### Returns

`void`

#### Overrides

`EditableTextBridge.deleteRange`

***

### endEditSession()

> **endEditSession**(`session`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/editable-text-bridge.ts:263](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/editable-text-bridge.ts#L263)

#### Parameters

##### session

`EditSession`

#### Returns

`void`

#### Inherited from

`EditableTextBridge.endEditSession`

***

### findText()

> **findText**(`query`): `Position`[]

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-markdown-editor/src/markdown-editor-bridge.ts:137](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-markdown-editor/src/markdown-editor-bridge.ts#L137)

#### Parameters

##### query

`string`

#### Returns

`Position`[]

#### Overrides

`EditableTextBridge.findText`

***

### getAnnotation()

> **getAnnotation**(`id`): `StoredAnnotation` \| `undefined`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/editable-text-bridge.ts:207](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/editable-text-bridge.ts#L207)

#### Parameters

##### id

`string`

#### Returns

`StoredAnnotation` \| `undefined`

#### Inherited from

`EditableTextBridge.getAnnotation`

***

### getCursor()

> **getCursor**(): `Position`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-markdown-editor/src/markdown-editor-bridge.ts:204](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-markdown-editor/src/markdown-editor-bridge.ts#L204)

#### Returns

`Position`

#### Overrides

`EditableTextBridge.getCursor`

***

### getHighlightText()

> **getHighlightText**(`id`): `string` \| `undefined`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-markdown-editor/src/markdown-editor-bridge.ts:490](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-markdown-editor/src/markdown-editor-bridge.ts#L490)

#### Parameters

##### id

`string`

#### Returns

`string` \| `undefined`

#### Overrides

`EditableTextBridge.getHighlightText`

***

### getLine()

> **getLine**(`line`): `string`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-markdown-editor/src/markdown-editor-bridge.ts:110](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-markdown-editor/src/markdown-editor-bridge.ts#L110)

#### Parameters

##### line

`number`

#### Returns

`string`

#### Overrides

`EditableTextBridge.getLine`

***

### getLineCount()

> **getLineCount**(): `number`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-markdown-editor/src/markdown-editor-bridge.ts:117](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-markdown-editor/src/markdown-editor-bridge.ts#L117)

#### Returns

`number`

#### Overrides

`EditableTextBridge.getLineCount`

***

### getText()

> **getText**(): `string`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-markdown-editor/src/markdown-editor-bridge.ts:106](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-markdown-editor/src/markdown-editor-bridge.ts#L106)

#### Returns

`string`

#### Overrides

`EditableTextBridge.getText`

***

### highlight()

> **highlight**(`from`, `to`, `style?`): `string`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/editable-text-bridge.ts:58](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/editable-text-bridge.ts#L58)

#### Parameters

##### from

`Position`

##### to

`Position`

##### style?

`HighlightOptions` \| `HighlightStyle`

#### Returns

`string`

#### Inherited from

`EditableTextBridge.highlight`

***

### highlightBlock()

> **highlightBlock**(`pos`, `style?`): `string`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-markdown-editor/src/markdown-editor-bridge.ts:304](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-markdown-editor/src/markdown-editor-bridge.ts#L304)

#### Parameters

##### pos

`Position`

##### style?

`HighlightOptions` \| `HighlightStyle`

#### Returns

`string`

#### Overrides

`EditableTextBridge.highlightBlock`

***

### highlightLine()

> **highlightLine**(`_line`, `count?`, `style?`): `string`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-markdown-editor/src/markdown-editor-bridge.ts:240](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-markdown-editor/src/markdown-editor-bridge.ts#L240)

#### Parameters

##### \_line

`number`

##### count?

`number`

##### style?

`HighlightOptions` \| `HighlightStyle`

#### Returns

`string`

#### Overrides

`EditableTextBridge.highlightLine`

***

### highlightRange()

> **highlightRange**(`from`, `to`, `style?`): `string`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/editable-text-bridge.ts:116](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/editable-text-bridge.ts#L116)

#### Parameters

##### from

`Position`

##### to

`Position`

##### style?

`HighlightOptions` \| `HighlightStyle`

#### Returns

`string`

#### Inherited from

`EditableTextBridge.highlightRange`

***

### highlightSentence()

> **highlightSentence**(`pos?`, `style?`): `string`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-markdown-editor/src/markdown-editor-bridge.ts:451](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-markdown-editor/src/markdown-editor-bridge.ts#L451)

#### Parameters

##### pos?

`Position`

##### style?

`HighlightOptions` \| `HighlightStyle`

#### Returns

`string`

#### Overrides

`EditableTextBridge.highlightSentence`

***

### highlightText()

> **highlightText**(`query`, `style?`): `string`[]

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-markdown-editor/src/markdown-editor-bridge.ts:323](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-markdown-editor/src/markdown-editor-bridge.ts#L323)

#### Parameters

##### query

`string`

##### style?

`HighlightOptions` \| `HighlightStyle`

#### Returns

`string`[]

#### Overrides

`EditableTextBridge.highlightText`

***

### initOverlay()

> **initOverlay**(`overlay`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-markdown-editor/src/markdown-editor-bridge.ts:26](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-markdown-editor/src/markdown-editor-bridge.ts#L26)

#### Parameters

##### overlay

`HTMLElement`

#### Returns

`void`

***

### insertRawText()

> **insertRawText**(`text`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-markdown-editor/src/markdown-editor-bridge.ts:166](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-markdown-editor/src/markdown-editor-bridge.ts#L166)

#### Parameters

##### text

`string`

#### Returns

`void`

***

### insertText()

> **insertText**(`text`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-markdown-editor/src/markdown-editor-bridge.ts:151](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-markdown-editor/src/markdown-editor-bridge.ts#L151)

#### Parameters

##### text

`string`

#### Returns

`void`

#### Overrides

`EditableTextBridge.insertText`

***

### listHighlights()

> **listHighlights**(): `object`[]

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-markdown-editor/src/markdown-editor-bridge.ts:496](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-markdown-editor/src/markdown-editor-bridge.ts#L496)

#### Returns

`object`[]

#### Overrides

`EditableTextBridge.listHighlights`

***

### notifyCursorChange()

> `protected` **notifyCursorChange**(`position`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/editable-text-bridge.ts:35](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/editable-text-bridge.ts#L35)

#### Parameters

##### position

`Position`

#### Returns

`void`

#### Inherited from

`EditableTextBridge.notifyCursorChange`

***

### onCursorChange()

> **onCursorChange**(`callback`): `Disposable`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/editable-text-bridge.ts:25](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/editable-text-bridge.ts#L25)

#### Parameters

##### callback

(`position`) => `void`

#### Returns

`Disposable`

#### Inherited from

`EditableTextBridge.onCursorChange`

***

### removeAnnotation()

> **removeAnnotation**(`id`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/editable-text-bridge.ts:199](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/editable-text-bridge.ts#L199)

#### Parameters

##### id

`string`

#### Returns

`void`

#### Inherited from

`EditableTextBridge.removeAnnotation`

***

### removeHighlight()

> **removeHighlight**(`id`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/editable-text-bridge.ts:66](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/editable-text-bridge.ts#L66)

#### Parameters

##### id

`string`

#### Returns

`void`

#### Inherited from

`EditableTextBridge.removeHighlight`

***

### removeHighlightDecoration()

> `protected` **removeHighlightDecoration**(`id`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-markdown-editor/src/markdown-editor-bridge.ts:224](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-markdown-editor/src/markdown-editor-bridge.ts#L224)

#### Parameters

##### id

`string`

#### Returns

`void`

#### Overrides

`EditableTextBridge.removeHighlightDecoration`

***

### replaceRange()

> **replaceRange**(`from`, `to`, `text`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-markdown-editor/src/markdown-editor-bridge.ts:173](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-markdown-editor/src/markdown-editor-bridge.ts#L173)

#### Parameters

##### from

`Position`

##### to

`Position`

##### text

`string`

#### Returns

`void`

#### Overrides

`EditableTextBridge.replaceRange`

***

### setContent()

> **setContent**(`text`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-markdown-editor/src/markdown-editor-bridge.ts:121](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-markdown-editor/src/markdown-editor-bridge.ts#L121)

#### Parameters

##### text

`string`

#### Returns

`void`

#### Overrides

`EditableTextBridge.setContent`

***

### setCursor()

> **setCursor**(`line`, `col`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-markdown-editor/src/markdown-editor-bridge.ts:197](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-markdown-editor/src/markdown-editor-bridge.ts#L197)

#### Parameters

##### line

`number`

##### col

`number`

#### Returns

`void`

#### Overrides

`EditableTextBridge.setCursor`

***

### toOffset()

> **toOffset**(`pos`): `number`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-markdown-editor/src/markdown-editor-bridge.ts:85](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-markdown-editor/src/markdown-editor-bridge.ts#L85)

#### Parameters

##### pos

`Position`

#### Returns

`number`

***

### toPosition()

> **toPosition**(`offset`): `Position`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-markdown-editor/src/markdown-editor-bridge.ts:93](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-markdown-editor/src/markdown-editor-bridge.ts#L93)

#### Parameters

##### offset

`number`

#### Returns

`Position`
