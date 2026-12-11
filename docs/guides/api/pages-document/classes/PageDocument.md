[**@casehubio/pages-document**](../README.md)

***

[@casehubio/pages-document](../README.md) / PageDocument

# Class: PageDocument

Defined in: [page-document.ts:22](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L22)

## Accessors

### diagnostics

#### Get Signature

> **get** **diagnostics**(): readonly [`Diagnostic`](../interfaces/Diagnostic.md)[]

Defined in: [page-document.ts:73](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L73)

##### Returns

readonly [`Diagnostic`](../interfaces/Diagnostic.md)[]

## Methods

### \_getDoc()

> **\_getDoc**(): `Document`

Defined in: [page-document.ts:272](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L272)

**`Internal`**

#### Returns

`Document`

***

### \_notifyInternal()

> **\_notifyInternal**(): `void`

Defined in: [page-document.ts:282](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L282)

**`Internal`**

#### Returns

`void`

***

### \_pushUndoInternal()

> **\_pushUndoInternal**(): `void`

Defined in: [page-document.ts:277](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L277)

**`Internal`**

#### Returns

`void`

***

### abortTransaction()

> **abortTransaction**(): `void`

Defined in: [page-document.ts:131](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L131)

#### Returns

`void`

***

### addDataset()

> **addDataset**(`uuid`, `defaults?`): [`DatasetNode`](DatasetNode.md)

Defined in: [page-document.ts:221](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L221)

#### Parameters

##### uuid

`string`

##### defaults?

`Record`\<`string`, `unknown`\>

#### Returns

[`DatasetNode`](DatasetNode.md)

***

### addPage()

> **addPage**(`name`): [`PageNode`](PageNode.md)

Defined in: [page-document.ts:194](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L194)

#### Parameters

##### name

`string`

#### Returns

[`PageNode`](PageNode.md)

***

### beginTransaction()

> **beginTransaction**(): `void`

Defined in: [page-document.ts:112](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L112)

#### Returns

`void`

***

### canRedo()

> **canRedo**(): `boolean`

Defined in: [page-document.ts:164](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L164)

#### Returns

`boolean`

***

### canUndo()

> **canUndo**(): `boolean`

Defined in: [page-document.ts:160](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L160)

#### Returns

`boolean`

***

### commitTransaction()

> **commitTransaction**(): `void`

Defined in: [page-document.ts:125](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L125)

#### Returns

`void`

***

### getDatasets()

> **getDatasets**(): [`DatasetNode`](DatasetNode.md)[]

Defined in: [page-document.ts:215](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L215)

#### Returns

[`DatasetNode`](DatasetNode.md)[]

***

### getImports()

> **getImports**(): `Record`\<`string`, `unknown`\>[] \| `undefined`

Defined in: [page-document.ts:257](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L257)

#### Returns

`Record`\<`string`, `unknown`\>[] \| `undefined`

***

### getModules()

> **getModules**(): `Record`\<`string`, `Record`\<`string`, `unknown`\>\> \| `undefined`

Defined in: [page-document.ts:251](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L251)

#### Returns

`Record`\<`string`, `Record`\<`string`, `unknown`\>\> \| `undefined`

***

### getNavTree()

> **getNavTree**(): [`NavTreeNode`](NavTreeNode.md) \| `undefined`

Defined in: [page-document.ts:243](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L243)

#### Returns

[`NavTreeNode`](NavTreeNode.md) \| `undefined`

***

### getPages()

> **getPages**(): [`PageNode`](PageNode.md)[]

Defined in: [page-document.ts:188](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L188)

#### Returns

[`PageNode`](PageNode.md)[]

***

### getProperties()

> **getProperties**(): `Record`\<`string`, `string`\>

Defined in: [page-document.ts:170](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L170)

#### Returns

`Record`\<`string`, `string`\>

***

### getVariables()

> **getVariables**(): `Record`\<`string`, `unknown`\> \| `undefined`

Defined in: [page-document.ts:263](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L263)

#### Returns

`Record`\<`string`, `unknown`\> \| `undefined`

***

### onChange()

> **onChange**(`listener`): [`Unsubscribe`](../type-aliases/Unsubscribe.md)

Defined in: [page-document.ts:83](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L83)

#### Parameters

##### listener

(`yaml`) => `void`

#### Returns

[`Unsubscribe`](../type-aliases/Unsubscribe.md)

***

### redo()

> **redo**(): `boolean`

Defined in: [page-document.ts:151](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L151)

#### Returns

`boolean`

***

### removeDataset()

> **removeDataset**(`index`): `void`

Defined in: [page-document.ts:235](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L235)

#### Parameters

##### index

`number`

#### Returns

`void`

***

### removePage()

> **removePage**(`index`): `void`

Defined in: [page-document.ts:207](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L207)

#### Parameters

##### index

`number`

#### Returns

`void`

***

### setProperty()

> **setProperty**(`key`, `value`): `void`

Defined in: [page-document.ts:180](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L180)

#### Parameters

##### key

`string`

##### value

`string`

#### Returns

`void`

***

### toString()

> **toString**(): `string`

Defined in: [page-document.ts:77](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L77)

#### Returns

`string`

***

### undo()

> **undo**(): `boolean`

Defined in: [page-document.ts:142](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L142)

#### Returns

`boolean`

***

### empty()

> `static` **empty**(): `PageDocument`

Defined in: [page-document.ts:63](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L63)

#### Returns

`PageDocument`

***

### parse()

> `static` **parse**(`yaml`): `PageDocument`

Defined in: [page-document.ts:37](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L37)

#### Parameters

##### yaml

`string`

#### Returns

`PageDocument`

***

### parseCoordinated()

> `static` **parseCoordinated**(`yaml`): `PageDocument`

Defined in: [page-document.ts:67](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-document/src/page-document.ts#L67)

#### Parameters

##### yaml

`string`

#### Returns

`PageDocument`
