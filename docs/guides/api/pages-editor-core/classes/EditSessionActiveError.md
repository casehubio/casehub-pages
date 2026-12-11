[**@casehubio/pages-editor-core**](../README.md)

***

[@casehubio/pages-editor-core](../README.md) / EditSessionActiveError

# Class: EditSessionActiveError

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/types.ts:86](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/types.ts#L86)

## Extends

- `Error`

## Constructors

### Constructor

> **new EditSessionActiveError**(`owner`, `startedAt`): `EditSessionActiveError`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/types.ts:87](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/types.ts#L87)

#### Parameters

##### owner

`string`

##### startedAt

`string`

#### Returns

`EditSessionActiveError`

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

### owner

> `readonly` **owner**: `string`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/types.ts:88](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/types.ts#L88)

***

### stack?

> `optional` **stack?**: `string`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.es5.d.ts:1076

#### Inherited from

`Error.stack`

***

### startedAt

> `readonly` **startedAt**: `string`

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/pages-editor-core/src/types.ts:89](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-editor-core/src/types.ts#L89)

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
