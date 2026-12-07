# Pages Executor Conformance Declaration

**Target:** Level 5 (expert) — full conformance
**Date:** 2026-12-07
**TCK version:** Initial
**Spec:** `docs/specs/issue-669-playbook-ts-port-parity/2026-12-06-playbook-tck-design.md`

## Status

| Level | Name | Status | Notes |
|-------|------|--------|-------|
| Schema | Schema acceptance | PASS | 39 schema-acceptance tests pass |
| 1 | Foundational | PARTIAL | N5 (#775), N6 (#776), N8 (#777), N9 (#778), N13 (#780), L4-vis (#783) pending |
| 2 | Basic Patterns | PARTIAL | N10 (#779), L2-badges (#781) pending |
| 3 | Intermediate | PASS | Full parity — module loading with cross-root resolution |
| 4 | Advanced | PASS | Full parity — orchestration is structural |
| 5 | Expert | PARTIAL | L3-icons (#782) pending — printout traces active |

## TCK Test Results

- Schema acceptance: 39/39 pass
- L1 execution: 25/25 pass (variable resolution, linear execution, if-else conditions, match expression, variable interpolation)
- L2 execution: 16/16 pass (capture, failure recovery, loop-until, retry, timeout, when-guard)
- L2 recovery inline: 7/7 pass (run-playbook, no-handler, resolved, unrecoverable, prompt-user success/cancel/no-provider)
- L2 recovery integration: 9/9 pass
- L5 execution: 5/5 pass (await-intervention: completed, timed-out, cancelled, no-provider, variable resolution)
- L3 execution: 4/4 pass (module loading, extension chain, not-found, path traversal)
- L5 await integration: 14/14 pass (walker parsing, evaluator dispatch, type contracts)
- Total: 119/119 pass

## Closed Gaps (This Plan)

| Gap | Fix |
|-----|-----|
| N14 | Added `capability`, `domain`, `variants` to TS Definition interface |
| M7 | Reordered DecoratorChain — loop now wraps outside on-error/from (Java parity) |
| N11 | Added `DomainVariableSource` interface and `withDomainSources()` method |
| N7 | Walker REMOVED_KEYS already rejects `steps:`/`do:` at all levels |
| N12 | Not applicable — TS YAML 1.2 core schema leaves dates as strings |
| H2 | Fixed variable resolution in evaluateIfElse/evaluateMatch; 21 TCK fixtures verify outcome parity |
| N1 | FailureRecoveryHandler SPI ported; L2 TCK fixtures verify recovery scenarios |
| N2 | UserInputProvider SPI ported; L5 TCK fixtures verify prompt-user recovery with manual scope |
| N3 | WaitProvider SPI ported; L5 TCK fixtures verify await-intervention with ServiceRegistry wiring |
| N4 | ModuleLoader SPI ported; L3 TCK tests verify filesystem loading with path traversal protection |

## Printout Model

Server-only capabilities produce printout traces:
- `orchestration`, `correlation`, `mcp-invoke` (when in browser context)
- `process-execution`, `raw-http` (risk-bearing, sandboxed)

Client-only capabilities are pages-specific:
- `chapters`, `sections`, `aria`, `spotlight`, `tutorials`

## Cross-Runtime CI

Both runtimes execute the same TCK fixtures from `yaml-tck`:
- **Java:** `yaml-test` module runs fixtures via `YamlTestEngine` (JUnit Platform)
- **TypeScript:** `packages/yaml-core` runs fixtures via TCK runner (Vitest)

Fixtures live in `yaml-tck/src/main/resources/tck/` on platform, copied to
`packages/yaml-core/src/test/tck/` on pages. A fixture that passes on one
runtime but fails on the other is a conformance regression.

## Open Gaps

See casehubio/casehub-pages#669 and linked issues (#770–#783) for tracking.
