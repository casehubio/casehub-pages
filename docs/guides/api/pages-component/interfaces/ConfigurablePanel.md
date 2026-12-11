[**@casehubio/pages-component**](../README.md)

***

[@casehubio/pages-component](../README.md) / ConfigurablePanel

# Interface: ConfigurablePanel\<P\>

Defined in: [pages-component/src/model/hosting.ts:22](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/hosting.ts#L22)

Pre-attachment configuration contract for hosted Web Components.

**Call timing:** When all panelProps values are immediately available
(no template variables), `configure(props)` is called before the element
is appended to the DOM — before `connectedCallback()` fires.

When panelProps contain template variables (`#{...}`), configure() is
deferred until all variables resolve. In this case, `connectedCallback()`
fires first. Implementations must handle both orderings and provide a
valid default state from the constructor.

**Re-configuration:** `configure()` may be called again after initial render
(e.g. navigation to a different item, context change). Implementations must
handle re-entry: tear down prior state and re-initialize with the new props.

**Props content:** `props` contains the YAML `panelProps` values with all
template variables resolved. The generic `P` gives component authors type
safety for their specific props shape; the runtime calls with
`Record<string, unknown>`.

## Type Parameters

### P

`P` *extends* `Record`\<`string`, `unknown`\> = `Record`\<`string`, `unknown`\>

## Methods

### configure()

> **configure**(`props`): `void`

Defined in: [pages-component/src/model/hosting.ts:23](https://github.com/casehubio/casehub-pages/blob/5a955fee26e563a41264ade94e9bb8090c796054/packages/pages-component/src/model/hosting.ts#L23)

#### Parameters

##### props

`P`

#### Returns

`void`
