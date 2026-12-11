[**@casehubio/pages-ui**](../README.md)

***

[@casehubio/pages-ui](../README.md) / yamlRootPageSchema

# Variable: yamlRootPageSchema

> `const` **yamlRootPageSchema**: `ZodObject`\<\{ `datasets`: `ZodOptional`\<`ZodArray`\<`ZodUnknown`\>\>; `global`: `ZodOptional`\<`ZodRecord`\<`ZodString`, `ZodUnknown`\>\>; `layoutTemplates`: `ZodOptional`\<`ZodArray`\<`ZodUnknown`\>\>; `navTree`: `ZodOptional`\<`ZodUnknown`\>; `pages`: `ZodOptional`\<`ZodArray`\<`ZodUnknown`\>\>; `properties`: `ZodOptional`\<`ZodRecord`\<`ZodString`, `ZodString`\>\>; \}, `$strip`\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-ui/src/parser/page-schema.ts:9](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-ui/src/parser/page-schema.ts#L9)

Minimal Zod schema for the root YAML dashboard structure.

Validates basic shape only — the heavy lifting (desugaring, nav resolution,
property substitution) is done by parsePage and its sub-modules.
