[**@casehubio/pages-runtime**](../README.md)

***

[@casehubio/pages-runtime](../README.md) / AccordionHandle

# Interface: AccordionHandle

Defined in: [pages-runtime/src/frame-accordion.ts:8](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/frame-accordion.ts#L8)

## Methods

### addSection()

> **addSection**(`tab`): `void`

Defined in: [pages-runtime/src/frame-accordion.ts:13](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/frame-accordion.ts#L13)

#### Parameters

##### tab

`FrameTabConfig`

#### Returns

`void`

***

### dispose()

> **dispose**(): `void`

Defined in: [pages-runtime/src/frame-accordion.ts:9](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/frame-accordion.ts#L9)

#### Returns

`void`

***

### getState()

> **getState**(): [`AccordionState`](AccordionState.md)

Defined in: [pages-runtime/src/frame-accordion.ts:10](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/frame-accordion.ts#L10)

#### Returns

[`AccordionState`](AccordionState.md)

***

### onSectionClose()

> **onSectionClose**(`cb`): `void`

Defined in: [pages-runtime/src/frame-accordion.ts:12](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/frame-accordion.ts#L12)

#### Parameters

##### cb

(`key`) => `void`

#### Returns

`void`

***

### onStateChange()

> **onStateChange**(`cb`): `void`

Defined in: [pages-runtime/src/frame-accordion.ts:11](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/frame-accordion.ts#L11)

#### Parameters

##### cb

(`state`) => `void`

#### Returns

`void`

***

### removeSection()

> **removeSection**(`key`): `void`

Defined in: [pages-runtime/src/frame-accordion.ts:14](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/frame-accordion.ts#L14)

#### Parameters

##### key

`string`

#### Returns

`void`
