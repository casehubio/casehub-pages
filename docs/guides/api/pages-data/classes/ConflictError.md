[**@casehubio/pages-data**](../README.md)

***

[@casehubio/pages-data](../README.md) / ConflictError

# Class: ConflictError

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/errors.ts:12](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/errors.ts#L12)

## Extends

- `Error`

## Constructors

### Constructor

> **new ConflictError**(`currentVersion?`, `message?`): `ConflictError`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/errors.ts:16](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/errors.ts#L16)

#### Parameters

##### currentVersion?

`string`

##### message?

`string`

#### Returns

`ConflictError`

#### Overrides

`Error.constructor`

## Properties

### cause?

> `optional` **cause?**: `unknown`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.es2022.error.d.ts:24

#### Inherited from

`Error.cause`

***

### currentVersion?

> `readonly` `optional` **currentVersion?**: `string`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/errors.ts:14](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/errors.ts#L14)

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

### status

> `readonly` **status**: `409` = `409`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-data/src/datasource/errors.ts:13](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-data/src/datasource/errors.ts#L13)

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
