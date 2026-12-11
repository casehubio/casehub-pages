[**@casehubio/pages-schema**](../README.md)

***

[@casehubio/pages-schema](../README.md) / dropdownPropsSchema

# Variable: dropdownPropsSchema

> `const` **dropdownPropsSchema**: `ZodObject`\<\{ `field`: `ZodString`; `label`: `ZodOptional`\<`ZodString`\>; `options`: `ZodUnion`\<readonly \[`ZodObject`\<\{ `values`: `ZodArray`\<`ZodString`\>; \}, `$strip`\>, `ZodObject`\<\{ `dataset`: `ZodString`; `filterColumn`: `ZodOptional`\<`ZodString`\>; `filterField`: `ZodOptional`\<`ZodString`\>; `labelColumn`: `ZodString`; `valueColumn`: `ZodString`; \}, `$strip`\>\]\>; `readonly`: `ZodOptional`\<`ZodBoolean`\>; `required`: `ZodOptional`\<`ZodBoolean`\>; `submit`: `ZodOptional`\<`ZodObject`\<\{ `clearOnSubmit`: `ZodOptional`\<`ZodBoolean`\>; `fieldName`: `ZodOptional`\<`ZodString`\>; `method`: `ZodOptional`\<`ZodEnum`\<\{ `POST`: `"POST"`; `PUT`: `"PUT"`; \}\>\>; `onError`: `ZodOptional`\<`ZodObject`\<\{ `message`: `ZodOptional`\<`ZodString`\>; \}, `$strip`\>\>; `onSuccess`: `ZodOptional`\<`ZodObject`\<\{ `message`: `ZodOptional`\<`ZodString`\>; `refresh`: `ZodOptional`\<`ZodArray`\<`ZodString`\>\>; \}, `$strip`\>\>; `url`: `ZodString`; \}, `$strip`\>\>; \}, `$strip`\>

Defined in: [pages-schema/src/component-schemas.generated.ts:2540](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-schema/src/component-schemas.generated.ts#L2540)
