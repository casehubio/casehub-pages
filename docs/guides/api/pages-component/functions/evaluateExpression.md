[**@casehubio/pages-component**](../README.md)

***

[@casehubio/pages-component](../README.md) / evaluateExpression

# Function: evaluateExpression()

> **evaluateExpression**(`expression`, `context`): `boolean`

Defined in: [pages-component/src/context/expression-evaluator.ts:26](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/context/expression-evaluator.ts#L26)

Evaluate a boolean expression against the runtime context.
Supports: &&, ||, !, ==, !=, <, >, <=, >=, parentheses, #{...} references,
string literals (single/double quotes), numeric literals, true/false/null.

Type coercion: when both operands parse as finite numbers, compare numerically.
Otherwise compare as strings. Consistent across all operators.

## Parameters

### expression

`string`

### context

[`RuntimeContext`](../interfaces/RuntimeContext.md)

## Returns

`boolean`
