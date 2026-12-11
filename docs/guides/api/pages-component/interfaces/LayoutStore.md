[**@casehubio/pages-component**](../README.md)

***

[@casehubio/pages-component](../README.md) / LayoutStore

# Interface: LayoutStore

Defined in: [pages-component/src/model/types.ts:60](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/types.ts#L60)

## Methods

### delete()

> **delete**(`key`): `Promise`\<`void`\>

Defined in: [pages-component/src/model/types.ts:63](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/types.ts#L63)

#### Parameters

##### key

`string`

#### Returns

`Promise`\<`void`\>

***

### load()

> **load**(`key`): `Promise`\<[`LayoutState`](LayoutState.md) \| `null`\>

Defined in: [pages-component/src/model/types.ts:61](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/types.ts#L61)

#### Parameters

##### key

`string`

#### Returns

`Promise`\<[`LayoutState`](LayoutState.md) \| `null`\>

***

### save()

> **save**(`key`, `state`): `Promise`\<`void`\>

Defined in: [pages-component/src/model/types.ts:62](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/types.ts#L62)

#### Parameters

##### key

`string`

##### state

[`LayoutState`](LayoutState.md)

#### Returns

`Promise`\<`void`\>
