[**@casehubio/pages-diagram-core**](../README.md)

***

[@casehubio/pages-diagram-core](../README.md) / DiagramBaseInterface

# Interface: DiagramBaseInterface

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:32](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L32)

## Properties

### \_adapterResult

> **\_adapterResult**: [`AdapterResult`](AdapterResult.md) \| `null`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:50](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L50)

***

### \_chooserState

> **\_chooserState**: \{ `sourceNodeId?`: `string`; `x`: `number`; `y`: `number`; \} \| `null`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:82](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L82)

***

### \_confirmMessage

> **\_confirmMessage**: `string`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:46](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L46)

***

### \_currentYaml

> **\_currentYaml**: `string`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:48](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L48)

***

### \_edges

> **\_edges**: `Edge`[]

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:39](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L39)

***

### \_error

> **\_error**: `string`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:40](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L40)

***

### \_handleCanvasEvent

> **\_handleCanvasEvent**: (`e`) => `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:95](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L95)

#### Parameters

##### e

`CustomEvent`

#### Returns

`void`

***

### \_handleMutation

> **\_handleMutation**: (`edit`) => `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:72](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L72)

#### Parameters

##### edit

`GraphEdit`

#### Returns

`void`

***

### \_handleNodeClick

> **\_handleNodeClick**: (`e`) => `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:67](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L67)

#### Parameters

##### e

`Event`

#### Returns

`void`

***

### \_handlePaletteSelect

> **\_handlePaletteSelect**: (`e`) => `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:71](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L71)

#### Parameters

##### e

`Event`

#### Returns

`void`

***

### \_handlePropertyChange

> **\_handlePropertyChange**: (`e`) => `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:69](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L69)

#### Parameters

##### e

`Event`

#### Returns

`void`

***

### \_handleSelectionChange

> **\_handleSelectionChange**: (`e`) => `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:68](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L68)

#### Parameters

##### e

`Event`

#### Returns

`void`

***

### \_lastLayout

> **\_lastLayout**: `ElkLayoutResult` \| `undefined`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:55](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L55)

***

### \_lastPointerX

> **\_lastPointerX**: `number`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:83](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L83)

***

### \_lastPointerY

> **\_lastPointerY**: `number`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:84](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L84)

***

### \_mode

> **\_mode**: `"design"` \| `"runtime"`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:47](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L47)

***

### \_nodes

> **\_nodes**: `Node`[]

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:38](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L38)

***

### \_onCanvasPointerDown

> **\_onCanvasPointerDown**: (`e`) => `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:85](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L85)

#### Parameters

##### e

`PointerEvent`

#### Returns

`void`

***

### \_onChooserDismiss

> **\_onChooserDismiss**: () => `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:90](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L90)

#### Returns

`void`

***

### \_onChooserSelect

> **\_onChooserSelect**: (`e`) => `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:89](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L89)

#### Parameters

##### e

`Event`

#### Returns

`void`

***

### \_pendingConfirm

> **\_pendingConfirm**: ((`v`) => `void`) \| `null`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:56](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L56)

***

### \_pendingRenderYaml

> **\_pendingRenderYaml**: `string`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:54](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L54)

***

### \_redoStack

> **\_redoStack**: `string`[]

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:52](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L52)

***

### \_renderInProgress

> **\_renderInProgress**: `boolean`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:53](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L53)

***

### \_savedYaml

> **\_savedYaml**: `string`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:49](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L49)

***

### \_saving

> **\_saving**: `boolean`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:44](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L44)

***

### \_selectedData

> **\_selectedData**: `Record`\<`string`, `unknown`\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:42](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L42)

***

### \_selectedNodeId

> **\_selectedNodeId**: `string`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:41](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L41)

***

### \_selectedSchema

> **\_selectedSchema**: `Record`\<`string`, `unknown`\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:43](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L43)

***

### \_showConflict

> **\_showConflict**: `boolean`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:45](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L45)

***

### \_undoStack

> **\_undoStack**: `string`[]

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:51](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L51)

***

### backend

> **backend**: `PersistenceBackend` \| `null`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:35](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L35)

***

### readonly

> **readonly**: `boolean`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:37](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L37)

***

### src

> **src**: `string`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:34](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L34)

***

### uri

> **uri**: `string`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:36](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L36)

***

### yaml

> **yaml**: `string`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:33](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L33)

## Accessors

### \_isDirty

#### Get Signature

> **get** **\_isDirty**(): `boolean`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:57](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L57)

##### Returns

`boolean`

***

### \_propertyPaletteSource

#### Get Signature

> **get** `protected` **\_propertyPaletteSource**(): `PropertyPaletteSource` \| `undefined`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:103](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L103)

##### Returns

`PropertyPaletteSource` \| `undefined`

## Methods

### \_applyGraphEdit()

> `protected` **\_applyGraphEdit**(`yaml`, `edit`): `string`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:73](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L73)

#### Parameters

##### yaml

`string`

##### edit

`GraphEdit`

#### Returns

`string`

***

### \_chooserItems()

> **\_chooserItems**(): `PaletteItem`[]

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:88](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L88)

#### Returns

`PaletteItem`[]

***

### \_clearErrorAndRetry()

> **\_clearErrorAndRetry**(): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:76](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L76)

#### Returns

`void`

***

### \_computeLayout()

> `protected` **\_computeLayout**(`model`, `options`): `Promise`\<[`LayoutResult`](LayoutResult.md)\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:93](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L93)

#### Parameters

##### model

`GraphModel`

##### options

`ElkLayoutOptions`

#### Returns

`Promise`\<[`LayoutResult`](LayoutResult.md)\>

***

### \_decorations()

> `protected` **\_decorations**(): `ReadonlyMap`\<`string`, `NodeDecoration`\> \| `undefined`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:99](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L99)

#### Returns

`ReadonlyMap`\<`string`, `NodeDecoration`\> \| `undefined`

***

### \_editorResolver()

> `protected` **\_editorResolver**(): `EditorResolver` \| `undefined`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:101](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L101)

#### Returns

`EditorResolver` \| `undefined`

***

### \_editPolicy()

> `protected` **\_editPolicy**(): `EditPolicy` \| `undefined`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:100](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L100)

#### Returns

`EditPolicy` \| `undefined`

***

### \_exportDiagram()

> **\_exportDiagram**(`format`): `Promise`\<`void`\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:74](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L74)

#### Parameters

##### format

[`ExportFormat`](../type-aliases/ExportFormat.md)

#### Returns

`Promise`\<`void`\>

***

### \_fullRender()

> **\_fullRender**(`yamlStr`): `Promise`\<`void`\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:58](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L58)

#### Parameters

##### yamlStr

`string`

#### Returns

`Promise`\<`void`\>

***

### \_handleEdgeClick()

> **\_handleEdgeClick**(`e`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:96](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L96)

#### Parameters

##### e

`CustomEvent`

#### Returns

`void`

***

### \_iconRenderer()

> `protected` **\_iconRenderer**(): ((`icon`) => `TemplateResult`) \| `undefined`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:102](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L102)

#### Returns

((`icon`) => `TemplateResult`) \| `undefined`

***

### \_layoutOptions()

> `protected` **\_layoutOptions**(): `ElkLayoutOptions`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:92](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L92)

#### Returns

`ElkLayoutOptions`

***

### \_load()

> **\_load**(): `Promise`\<`void`\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:64](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L64)

#### Returns

`Promise`\<`void`\>

***

### \_onPropertyChange()

> **\_onPropertyChange**(`field`, `value`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:70](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L70)

#### Parameters

##### field

(`string` \| `number`)[]

##### value

`unknown`

#### Returns

`void`

***

### \_paletteItems()

> **\_paletteItems**(): `PaletteItem`[]

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:81](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L81)

#### Returns

`PaletteItem`[]

***

### \_postLayout()

> `protected` **\_postLayout**(`nodes`, `edges`): `object`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:94](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L94)

#### Parameters

##### nodes

`Node`[]

##### edges

`Edge`[]

#### Returns

`object`

##### edges

> **edges**: `Edge`[]

##### nodes

> **nodes**: `Node`[]

***

### \_pushUndo()

> **\_pushUndo**(): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:61](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L61)

#### Returns

`void`

***

### \_redo()

> **\_redo**(): `Promise`\<`void`\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:63](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L63)

#### Returns

`Promise`\<`void`\>

***

### \_renderCanvas()

> **\_renderCanvas**(): `TemplateResult`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:97](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L97)

#### Returns

`TemplateResult`

***

### \_renderConflictDialog()

> **\_renderConflictDialog**(): `TemplateResult`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:77](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L77)

#### Returns

`TemplateResult`

***

### \_renderDeleteConfirm()

> **\_renderDeleteConfirm**(): `TemplateResult`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:78](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L78)

#### Returns

`TemplateResult`

***

### \_renderDialogs()

> **\_renderDialogs**(): `TemplateResult`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:98](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L98)

#### Returns

`TemplateResult`

***

### \_renderError()

> **\_renderError**(): `TemplateResult`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:75](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L75)

#### Returns

`TemplateResult`

***

### \_renderNodePicker()

> **\_renderNodePicker**(): *typeof* `nothing` \| `TemplateResult`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:91](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L91)

#### Returns

*typeof* `nothing` \| `TemplateResult`

***

### \_renderPropertyPanel()

> **\_renderPropertyPanel**(): `TemplateResult`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:79](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L79)

#### Returns

`TemplateResult`

***

### \_renderStencilPalette()

> **\_renderStencilPalette**(): `TemplateResult`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:80](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L80)

#### Returns

`TemplateResult`

***

### \_resolveConflict()

> **\_resolveConflict**(`action`): `Promise`\<`void`\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:66](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L66)

#### Parameters

##### action

`"cancel"` \| `"overwrite"` \| `"reload"`

#### Returns

`Promise`\<`void`\>

***

### \_save()

> **\_save**(): `Promise`\<`void`\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:65](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L65)

#### Returns

`Promise`\<`void`\>

***

### \_showPickerAtConnectEnd()

> **\_showPickerAtConnectEnd**(`payload`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:87](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L87)

#### Parameters

##### payload

###### sourceNodeId?

`string`

#### Returns

`void`

***

### \_showPickerAtPaneClick()

> **\_showPickerAtPaneClick**(): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:86](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L86)

#### Returns

`void`

***

### \_undo()

> **\_undo**(): `Promise`\<`void`\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:62](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L62)

#### Returns

`Promise`\<`void`\>

***

### \_updateSelectedNode()

> **\_updateSelectedNode**(): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:60](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L60)

#### Returns

`void`

***

### \_updateWithoutLayout()

> **\_updateWithoutLayout**(`yamlStr`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts:59](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-diagram-core/src/diagram-base-mixin.ts#L59)

#### Parameters

##### yamlStr

`string`

#### Returns

`void`
