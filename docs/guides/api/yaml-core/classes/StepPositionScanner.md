[**@casehubio/yaml-core**](../README.md)

***

[@casehubio/yaml-core](../README.md) / StepPositionScanner

# Class: StepPositionScanner

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/annotation/step-position-scanner.ts:354](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/annotation/step-position-scanner.ts#L354)

## Constructors

### Constructor

> **new StepPositionScanner**(): `StepPositionScanner`

#### Returns

`StepPositionScanner`

## Methods

### findByAddress()

> `static` **findByAddress**(`infos`, `address`): [`StepLineInfo`](../interfaces/StepLineInfo.md) \| `undefined`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/annotation/step-position-scanner.ts:388](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/annotation/step-position-scanner.ts#L388)

#### Parameters

##### infos

readonly [`StepLineInfo`](../interfaces/StepLineInfo.md)[]

##### address

`string`

#### Returns

[`StepLineInfo`](../interfaces/StepLineInfo.md) \| `undefined`

***

### findByLine()

> `static` **findByLine**(`infos`, `line`): [`StepLineInfo`](../interfaces/StepLineInfo.md) \| `undefined`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/annotation/step-position-scanner.ts:376](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/annotation/step-position-scanner.ts#L376)

#### Parameters

##### infos

readonly [`StepLineInfo`](../interfaces/StepLineInfo.md)[]

##### line

`number`

#### Returns

[`StepLineInfo`](../interfaces/StepLineInfo.md) \| `undefined`

***

### scan()

> `static` **scan**(`rawYaml`): [`StepLineInfo`](../interfaces/StepLineInfo.md)[]

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/annotation/step-position-scanner.ts:355](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/annotation/step-position-scanner.ts#L355)

#### Parameters

##### rawYaml

`string`

#### Returns

[`StepLineInfo`](../interfaces/StepLineInfo.md)[]
