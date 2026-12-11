[**@casehubio/pages-component**](../README.md)

***

[@casehubio/pages-component](../README.md) / TableColumnConfig

# Interface: TableColumnConfig

Defined in: [pages-component/src/model/displayer-types.ts:130](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L130)

## Properties

### align?

> `readonly` `optional` **align?**: [`ColumnAlign`](../type-aliases/ColumnAlign.md)

Defined in: [pages-component/src/model/displayer-types.ts:137](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L137)

***

### cellSpan?

> `readonly` `optional` **cellSpan?**: (`row`, `rowIndex`) => \{ `colSpan?`: `number`; `rowSpan?`: `number`; \} \| `undefined`

Defined in: [pages-component/src/model/displayer-types.ts:139](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L139)

#### Parameters

##### row

`TypedRow`

##### rowIndex

`number`

#### Returns

\{ `colSpan?`: `number`; `rowSpan?`: `number`; \} \| `undefined`

***

### filterable?

> `readonly` `optional` **filterable?**: `boolean`

Defined in: [pages-component/src/model/displayer-types.ts:138](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L138)

***

### id

> `readonly` **id**: `ColumnId`

Defined in: [pages-component/src/model/displayer-types.ts:131](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L131)

***

### label?

> `readonly` `optional` **label?**: `string`

Defined in: [pages-component/src/model/displayer-types.ts:132](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L132)

***

### mergeRows?

> `readonly` `optional` **mergeRows?**: `boolean` \| ((`valueA`, `valueB`) => `boolean`)

Defined in: [pages-component/src/model/displayer-types.ts:141](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L141)

***

### minWidth?

> `readonly` `optional` **minWidth?**: `string`

Defined in: [pages-component/src/model/displayer-types.ts:136](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L136)

***

### sortable?

> `readonly` `optional` **sortable?**: `boolean`

Defined in: [pages-component/src/model/displayer-types.ts:133](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L133)

***

### visible?

> `readonly` `optional` **visible?**: `boolean`

Defined in: [pages-component/src/model/displayer-types.ts:134](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L134)

***

### width?

> `readonly` `optional` **width?**: `string`

Defined in: [pages-component/src/model/displayer-types.ts:135](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/displayer-types.ts#L135)
