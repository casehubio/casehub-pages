[**@casehubio/yaml-core**](../README.md)

***

[@casehubio/yaml-core](../README.md) / ParameterValidationError

# Class: ParameterValidationError

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/parameter-validator.ts:12](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/parameter-validator.ts#L12)

## Extends

- `Error`

## Constructors

### Constructor

> **new ParameterValidationError**(`violations`): `ParameterValidationError`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/parameter-validator.ts:13](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/parameter-validator.ts#L13)

#### Parameters

##### violations

[`ParameterViolation`](../interfaces/ParameterViolation.md)[]

#### Returns

`ParameterValidationError`

#### Overrides

`Error.constructor`

## Properties

### cause?

> `optional` **cause?**: `unknown`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.es2022.error.d.ts:24

#### Inherited from

`Error.cause`

***

### message

> **message**: `string`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.es5.d.ts:1075

#### Inherited from

`Error.message`

***

### name

> **name**: `string`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.es5.d.ts:1074

#### Inherited from

`Error.name`

***

### stack?

> `optional` **stack?**: `string`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.es5.d.ts:1076

#### Inherited from

`Error.stack`

***

### violations

> `readonly` **violations**: [`ParameterViolation`](../interfaces/ParameterViolation.md)[]

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/parameter-validator.ts:13](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/parameter-validator.ts#L13)

***

### prepareStackTrace?

> `static` `optional` **prepareStackTrace?**: (`err`, `stackTraces`) => `any`

Defined in: claude/agents/fix-ci/clones/casehub-pages/node\_modules/@types/node/globals.d.ts:143

Optional override for formatting stack traces

#### Parameters

##### err

`Error`

##### stackTraces

`CallSite`[]

#### Returns

`any`

#### See

https://v8.dev/docs/stack-trace-api#customizing-stack-traces

#### Inherited from

`Error.prepareStackTrace`

***

### stackTraceLimit

> `static` **stackTraceLimit**: `number`

Defined in: claude/agents/fix-ci/clones/casehub-pages/node\_modules/@types/node/globals.d.ts:145

#### Inherited from

`Error.stackTraceLimit`

## Methods

### captureStackTrace()

> `static` **captureStackTrace**(`targetObject`, `constructorOpt?`): `void`

Defined in: claude/agents/fix-ci/clones/casehub-pages/node\_modules/@types/node/globals.d.ts:136

Create .stack property on a target object

#### Parameters

##### targetObject

`object`

##### constructorOpt?

`Function`

#### Returns

`void`

#### Inherited from

`Error.captureStackTrace`
