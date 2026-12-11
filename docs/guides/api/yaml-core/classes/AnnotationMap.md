[**@casehubio/yaml-core**](../README.md)

***

[@casehubio/yaml-core](../README.md) / AnnotationMap

# Class: AnnotationMap

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/annotation/annotation-map.ts:6](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/annotation/annotation-map.ts#L6)

## Constructors

### Constructor

> **new AnnotationMap**(`stepAnnotations`, `documentAnnotations`): `AnnotationMap`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/annotation/annotation-map.ts:10](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/annotation/annotation-map.ts#L10)

#### Parameters

##### stepAnnotations

`Map`\<`string`, [`Annotation`](../interfaces/Annotation.md)[]\>

##### documentAnnotations

[`Annotation`](../interfaces/Annotation.md)[]

#### Returns

`AnnotationMap`

## Methods

### allDocumentAnnotations()

> **allDocumentAnnotations**(): [`Annotation`](../interfaces/Annotation.md)[]

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/annotation/annotation-map.ts:27](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/annotation/annotation-map.ts#L27)

#### Returns

[`Annotation`](../interfaces/Annotation.md)[]

***

### forDocument()

> **forDocument**(`name`): [`Annotation`](../interfaces/Annotation.md) \| `undefined`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/annotation/annotation-map.ts:19](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/annotation/annotation-map.ts#L19)

#### Parameters

##### name

`string`

#### Returns

[`Annotation`](../interfaces/Annotation.md) \| `undefined`

***

### forStep()

> **forStep**(`address`): [`Annotation`](../interfaces/Annotation.md)[]

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/annotation/annotation-map.ts:15](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/annotation/annotation-map.ts#L15)

#### Parameters

##### address

`string`

#### Returns

[`Annotation`](../interfaces/Annotation.md)[]

***

### hasStepAnnotation()

> **hasStepAnnotation**(`address`, `name`): `boolean`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/annotation/annotation-map.ts:23](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/annotation/annotation-map.ts#L23)

#### Parameters

##### address

`string`

##### name

`string`

#### Returns

`boolean`

***

### empty()

> `static` **empty**(): `AnnotationMap`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/annotation/annotation-map.ts:31](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/annotation/annotation-map.ts#L31)

#### Returns

`AnnotationMap`
