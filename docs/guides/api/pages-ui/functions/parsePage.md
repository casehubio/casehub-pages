[**@casehubio/pages-ui**](../README.md)

***

[@casehubio/pages-ui](../README.md) / parsePage

# Function: parsePage()

> **parsePage**(`raw`): [`Component`](../interfaces/Component.md)

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-ui/src/parser/page-parser.ts:20](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-ui/src/parser/page-parser.ts#L20)

Main entry point for parsing raw YAML dashboard objects into the Component model.

Orchestrates:
1. Property substitution (${name} → value)
2. Component desugaring (YAML shorthands → typed components)
3. Layout desugaring (components list → grid items)
4. Navigation resolution (navGroupId + navTree → slots)
5. Deterministic ID generation for grid items

## Parameters

### raw

`unknown`

A raw YAML object (output of yaml.load()). Does NOT import js-yaml itself.

## Returns

[`Component`](../interfaces/Component.md)

A frozen root Component of type "page" containing the full dashboard tree.
