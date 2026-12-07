## D1: OTel integration approach — direct API vs custom Tracer interface

**Choice:** Use `@opentelemetry/api` directly as a dependency of yaml-core
**Alternatives:**
- Custom Tracer interface — avoids external dep, but reinvents exactly what `@opentelemetry/api` provides; weaker parity
- Custom interface + OTel adapter package — no core dep but two packages to maintain and adapter tax on consumers
**Rationale:** `@opentelemetry/api` is specifically designed for library consumption. Zero runtime cost when no SDK is registered (all calls become no-ops). The custom Tracer approach would be NIH — creating an abstraction over an abstraction that already exists for this exact use case. First-principles analysis confirms this: the API is thin (~50KB), stable (1.x), and works in both Node and browser.
**Trade-offs:** External dependency version coordination across packages. Mitigated by OTel API's stability guarantee (semver 1.x).
**Sources:** Java `OTelStepExecutionListener.java` (uses `io.opentelemetry.api`), `@opentelemetry/api` package design docs, TS `structural-evaluator.ts`, TS `step-execution-listener.ts` (#775)
**Exploration:** deep-analysis
**Status:** captured
