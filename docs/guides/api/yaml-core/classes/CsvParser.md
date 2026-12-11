[**@casehubio/yaml-core**](../README.md)

***

[@casehubio/yaml-core](../README.md) / CsvParser

# Class: CsvParser

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/csv-parser.ts:87](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/csv-parser.ts#L87)

## Constructors

### Constructor

> **new CsvParser**(): `CsvParser`

#### Returns

`CsvParser`

## Methods

### fromDataBlock()

> `static` **fromDataBlock**(`data`): `Record`\<`string`, [`CsvDataSource`](../interfaces/CsvDataSource.md)\>

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/csv-parser.ts:107](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/csv-parser.ts#L107)

#### Parameters

##### data

`Record`\<`string`, `unknown`\>

#### Returns

`Record`\<`string`, [`CsvDataSource`](../interfaces/CsvDataSource.md)\>

***

### parse()

> `static` **parse**(`name`, `csvContent`): [`CsvDataSource`](../interfaces/CsvDataSource.md)

Defined in: [claude/agents/fix-ci/clones/casehub-pages/packages/yaml-core/src/csv-parser.ts:88](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/yaml-core/src/csv-parser.ts#L88)

#### Parameters

##### name

`string`

##### csvContent

`string`

#### Returns

[`CsvDataSource`](../interfaces/CsvDataSource.md)
