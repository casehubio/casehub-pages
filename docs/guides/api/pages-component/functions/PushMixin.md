[**@casehubio/pages-component**](../README.md)

***

[@casehubio/pages-component](../README.md) / PushMixin

# Function: PushMixin()

> **PushMixin**\<`T`\>(`Base`): `Constructor`\<\{ `pushConnected`: `boolean`; `pushLatest`: `unknown`; `pushStatus`: `ConnectionStatus`; `pushTopics`: `string`[]; `pushUrl`: `string`; `createPushOptions`(): `Partial`\<`EventStreamOptions`\>; `onPushEvent`(`event`): `void`; \}\> & `T`

Defined in: [pages-component/src/controller/push-mixin.ts:8](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/controller/push-mixin.ts#L8)

## Type Parameters

### T

`T` *extends* `Constructor`\<`LitElement`\>

## Parameters

### Base

`T`

## Returns

`Constructor`\<\{ `pushConnected`: `boolean`; `pushLatest`: `unknown`; `pushStatus`: `ConnectionStatus`; `pushTopics`: `string`[]; `pushUrl`: `string`; `createPushOptions`(): `Partial`\<`EventStreamOptions`\>; `onPushEvent`(`event`): `void`; \}\> & `T`
