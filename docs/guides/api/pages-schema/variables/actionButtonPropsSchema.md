[**@casehubio/pages-schema**](../README.md)

***

[@casehubio/pages-schema](../README.md) / actionButtonPropsSchema

# Variable: actionButtonPropsSchema

> `const` **actionButtonPropsSchema**: `ZodObject`\<\{ `body`: `ZodOptional`\<`ZodRecord`\<`ZodString`, `ZodUnknown`\>\>; `confirm`: `ZodOptional`\<`ZodString`\>; `disabled`: `ZodOptional`\<`ZodBoolean`\>; `disabledWhen`: `ZodOptional`\<`ZodString`\>; `headers`: `ZodOptional`\<`ZodRecord`\<`ZodString`, `ZodString`\>\>; `label`: `ZodString`; `method`: `ZodOptional`\<`ZodEnum`\<\{ `DELETE`: `"DELETE"`; `POST`: `"POST"`; `PUT`: `"PUT"`; \}\>\>; `onError`: `ZodOptional`\<`ZodObject`\<\{ `message`: `ZodOptional`\<`ZodString`\>; \}, `$strip`\>\>; `onSuccess`: `ZodOptional`\<`ZodObject`\<\{ `message`: `ZodOptional`\<`ZodString`\>; `refresh`: `ZodOptional`\<`ZodArray`\<`ZodString`\>\>; \}, `$strip`\>\>; `style`: `ZodOptional`\<`ZodEnum`\<\{ `danger`: `"danger"`; `ghost`: `"ghost"`; `outline`: `"outline"`; `primary`: `"primary"`; `secondary`: `"secondary"`; \}\>\>; `url`: `ZodString`; \}, `$strip`\>

Defined in: [pages-schema/src/component-schemas.generated.ts:2647](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-schema/src/component-schemas.generated.ts#L2647)
