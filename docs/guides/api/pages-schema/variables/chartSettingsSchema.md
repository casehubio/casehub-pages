[**@casehubio/pages-schema**](../README.md)

***

[@casehubio/pages-schema](../README.md) / chartSettingsSchema

# Variable: chartSettingsSchema

> `const` **chartSettingsSchema**: `ZodObject`\<\{ `extra`: `ZodOptional`\<`ZodRecord`\<`ZodString`, `ZodUnknown`\>\>; `grid`: `ZodOptional`\<`ZodObject`\<\{ `x`: `ZodOptional`\<`ZodBoolean`\>; `y`: `ZodOptional`\<`ZodBoolean`\>; \}, `$strip`\>\>; `legend`: `ZodOptional`\<`ZodObject`\<\{ `position`: `ZodOptional`\<`ZodEnum`\<\{ `bottom`: `"bottom"`; `left`: `"left"`; `right`: `"right"`; `top`: `"top"`; \}\>\>; `show`: `ZodOptional`\<`ZodBoolean`\>; \}, `$strip`\>\>; `margin`: `ZodOptional`\<`ZodObject`\<\{ `bottom`: `ZodOptional`\<`ZodNumber`\>; `left`: `ZodOptional`\<`ZodNumber`\>; `right`: `ZodOptional`\<`ZodNumber`\>; `top`: `ZodOptional`\<`ZodNumber`\>; \}, `$strip`\>\>; `maxHeight`: `ZodOptional`\<`ZodNumber`\>; `maxWidth`: `ZodOptional`\<`ZodNumber`\>; `resizable`: `ZodOptional`\<`ZodBoolean`\>; `xAxis`: `ZodOptional`\<`ZodObject`\<\{ `labelAngle`: `ZodOptional`\<`ZodNumber`\>; `showLabels`: `ZodOptional`\<`ZodBoolean`\>; `title`: `ZodOptional`\<`ZodString`\>; \}, `$strip`\>\>; `yAxis`: `ZodOptional`\<`ZodObject`\<\{ `labelAngle`: `ZodOptional`\<`ZodNumber`\>; `showLabels`: `ZodOptional`\<`ZodBoolean`\>; `title`: `ZodOptional`\<`ZodString`\>; \}, `$strip`\>\>; `zoom`: `ZodOptional`\<`ZodBoolean`\>; \}, `$strip`\>

Defined in: [pages-schema/src/base-schemas.ts:35](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-schema/src/base-schemas.ts#L35)
