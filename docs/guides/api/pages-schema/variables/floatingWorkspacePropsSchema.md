[**@casehubio/pages-schema**](../README.md)

***

[@casehubio/pages-schema](../README.md) / floatingWorkspacePropsSchema

# Variable: floatingWorkspacePropsSchema

> `const` **floatingWorkspacePropsSchema**: `ZodObject`\<\{ `centre`: `ZodUnion`\<readonly \[`ZodRecord`\<`ZodString`, `ZodUnknown`\>, `ZodArray`\<`ZodRecord`\<`ZodString`, `ZodUnknown`\>\>\]\>; `frames`: `ZodOptional`\<`ZodArray`\<`ZodObject`\<\{ `allowAddTab`: `ZodOptional`\<`ZodBoolean`\>; `allowArrangement`: `ZodOptional`\<`ZodBoolean`\>; `allowViewToggle`: `ZodOptional`\<`ZodBoolean`\>; `key`: `ZodString`; `pinned`: `ZodOptional`\<`ZodBoolean`\>; `position`: `ZodOptional`\<`ZodObject`\<\{ `x`: `ZodNumber`; `y`: `ZodNumber`; \}, `$strip`\>\>; `size`: `ZodOptional`\<`ZodObject`\<\{ `height`: `ZodNumber`; `width`: `ZodNumber`; \}, `$strip`\>\>; `tabs`: `ZodArray`\<`ZodObject`\<\{ `children`: `ZodOptional`\<`ZodObject`\<..., ...\>\>; `content`: `ZodUnion`\<readonly \[..., ...\]\>; `icon`: `ZodOptional`\<`ZodString`\>; `key`: `ZodString`; `label`: `ZodString`; \}, `$strip`\>\>; `viewMode`: `ZodOptional`\<`ZodEnum`\<\{ `accordion`: `"accordion"`; `tab`: `"tab"`; \}\>\>; \}, `$strip`\>\>\>; `organisers`: `ZodOptional`\<`ZodBoolean`\>; \}, `$strip`\>

Defined in: [pages-schema/src/component-schemas.generated.ts:86](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-schema/src/component-schemas.generated.ts#L86)
