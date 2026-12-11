[**@casehubio/pages-data**](../README.md)

***

[@casehubio/pages-data](../README.md) / TypedRow

# Interface: TypedRow

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/types.ts:44](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/types.ts#L44)

## Properties

### cells

> `readonly` **cells**: readonly [`CellValue`](../type-aliases/CellValue.md)[]

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/types.ts:45](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/types.ts#L45)

## Methods

### cell()

> **cell**(`columnId`): [`CellValue`](../type-aliases/CellValue.md)

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/types.ts:46](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/types.ts#L46)

#### Parameters

##### columnId

[`ColumnId`](../type-aliases/ColumnId.md)

#### Returns

[`CellValue`](../type-aliases/CellValue.md)

***

### date()

> **date**(`columnId`): `Date`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/types.ts:49](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/types.ts#L49)

#### Parameters

##### columnId

[`ColumnId`](../type-aliases/ColumnId.md)

#### Returns

`Date`

***

### number()

> **number**(`columnId`): `number`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/types.ts:47](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/types.ts#L47)

#### Parameters

##### columnId

[`ColumnId`](../type-aliases/ColumnId.md)

#### Returns

`number`

***

### text()

> **text**(`columnId`): `string`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/dataset/types.ts:48](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/dataset/types.ts#L48)

#### Parameters

##### columnId

[`ColumnId`](../type-aliases/ColumnId.md)

#### Returns

`string`
