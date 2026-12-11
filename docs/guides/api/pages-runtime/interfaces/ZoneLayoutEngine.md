[**@casehubio/pages-runtime**](../README.md)

***

[@casehubio/pages-runtime](../README.md) / ZoneLayoutEngine

# Interface: ZoneLayoutEngine

Defined in: [pages-runtime/src/zone-layout-engine.ts:10](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/zone-layout-engine.ts#L10)

## Properties

### config

> `readonly` **config**: `DockWorkbenchConfig`

Defined in: [pages-runtime/src/zone-layout-engine.ts:11](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/zone-layout-engine.ts#L11)

***

### zoneMap

> `readonly` **zoneMap**: `ReadonlyMap`\<`string`, `DockZone`\>

Defined in: [pages-runtime/src/zone-layout-engine.ts:12](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/zone-layout-engine.ts#L12)

## Methods

### buildTree()

> **buildTree**(): `Component`

Defined in: [pages-runtime/src/zone-layout-engine.ts:13](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/zone-layout-engine.ts#L13)

#### Returns

`Component`

***

### getConstraints()

> **getConstraints**(`panelKey`): `object`

Defined in: [pages-runtime/src/zone-layout-engine.ts:15](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/zone-layout-engine.ts#L15)

#### Parameters

##### panelKey

`string`

#### Returns

`object`

##### allowedZones

> **allowedZones**: readonly `DockZone`[]

##### fixed

> **fixed**: `boolean`

***

### getValidDropZones()

> **getValidDropZones**(`panelKey`): readonly `DockZone`[]

Defined in: [pages-runtime/src/zone-layout-engine.ts:16](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/zone-layout-engine.ts#L16)

#### Parameters

##### panelKey

`string`

#### Returns

readonly `DockZone`[]

***

### getZoneOrder()

> **getZoneOrder**(`zone`): readonly `string`[]

Defined in: [pages-runtime/src/zone-layout-engine.ts:17](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/zone-layout-engine.ts#L17)

#### Parameters

##### zone

`DockZone`

#### Returns

readonly `string`[]

***

### movePanel()

> **movePanel**(`panelKey`, `targetZone`, `insertIndex?`): `Component`

Defined in: [pages-runtime/src/zone-layout-engine.ts:14](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-runtime/src/zone-layout-engine.ts#L14)

#### Parameters

##### panelKey

`string`

##### targetZone

`DockZone`

##### insertIndex?

`number`

#### Returns

`Component`
