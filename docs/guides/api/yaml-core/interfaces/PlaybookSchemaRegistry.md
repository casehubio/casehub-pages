[**@casehubio/yaml-core**](../README.md)

***

[@casehubio/yaml-core](../README.md) / PlaybookSchemaRegistry

# Interface: PlaybookSchemaRegistry

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/playbook-schema.ts:64](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/playbook-schema.ts#L64)

## Methods

### all()

> **all**(): [`PlaybookSchemaDescriptor`](PlaybookSchemaDescriptor.md)[]

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/playbook-schema.ts:67](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/playbook-schema.ts#L67)

#### Returns

[`PlaybookSchemaDescriptor`](PlaybookSchemaDescriptor.md)[]

***

### isKnown()

> **isKnown**(`schemaName`): `boolean`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/playbook-schema.ts:68](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/playbook-schema.ts#L68)

#### Parameters

##### schemaName

`string`

#### Returns

`boolean`

***

### register()

> **register**(`descriptor`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/playbook-schema.ts:65](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/playbook-schema.ts#L65)

#### Parameters

##### descriptor

[`PlaybookSchemaDescriptor`](PlaybookSchemaDescriptor.md)

#### Returns

`void`

***

### resolve()

> **resolve**(`schemaName`): [`PlaybookSchemaDescriptor`](PlaybookSchemaDescriptor.md) \| `null`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/playbook-schema.ts:66](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/playbook-schema.ts#L66)

#### Parameters

##### schemaName

`string`

#### Returns

[`PlaybookSchemaDescriptor`](PlaybookSchemaDescriptor.md) \| `null`
