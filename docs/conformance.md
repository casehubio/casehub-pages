# Pages Executor Conformance Declaration

**Target:** Level 5 (expert) — full conformance
**Date:** 2026-12-07
**TCK version:** Initial
**Spec:** `docs/specs/issue-669-playbook-ts-port-parity/2026-12-06-playbook-tck-design.md`

## Status

| Level | Name | Status | Notes |
|-------|------|--------|-------|
| Schema | Schema acceptance | PASS | 39 schema-acceptance tests pass |
| 1 | Foundational | PARTIAL | H2 (#770), N5 (#775), N6 (#776), N8 (#777), N9 (#778), N13 (#780), L4-vis (#783) pending |
| 2 | Basic Patterns | PARTIAL | N1 (#771), N10 (#779), L2-badges (#781) pending |
| 3 | Intermediate | PARTIAL | N4 (#774) pending |
| 4 | Advanced | PASS | Full parity — orchestration is structural |
| 5 | Expert | PARTIAL | N2 (#772), N3 (#773), L3-icons (#782) pending — printout traces active |

## TCK Test Results

- Schema acceptance: 39/39 pass
- L1 execution: 7/7 pass (variable resolution, linear execution)
- L2 execution: 4/4 pass (timeout, retry, capture)
- Total: 50/50 pass

## Closed Gaps (This Plan)

| Gap | Fix |
|-----|-----|
| N14 | Added `capability`, `domain`, `variants` to TS Definition interface |
| M7 | Reordered DecoratorChain — loop now wraps outside on-error/from (Java parity) |
| N11 | Added `DomainVariableSource` interface and `withDomainSources()` method |
| N7 | Walker REMOVED_KEYS already rejects `steps:`/`do:` at all levels |
| N12 | Not applicable — TS YAML 1.2 core schema leaves dates as strings |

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
