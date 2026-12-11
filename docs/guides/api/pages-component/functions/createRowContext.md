[**@casehubio/pages-component**](../README.md)

***

[@casehubio/pages-component](../README.md) / createRowContext

# Function: createRowContext()

> **createRowContext**(`base`, `row`): [`RuntimeContext`](../interfaces/RuntimeContext.md)

Defined in: [pages-component/src/context/expression-evaluator.ts:8](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/context/expression-evaluator.ts#L8)

Create a new RuntimeContext with the row property set.
Row values are accessible via #{row.fieldName}.

## Parameters

### base

[`RuntimeContext`](../interfaces/RuntimeContext.md)

### row

`Record`\<`string`, `unknown`\>

## Returns

[`RuntimeContext`](../interfaces/RuntimeContext.md)
