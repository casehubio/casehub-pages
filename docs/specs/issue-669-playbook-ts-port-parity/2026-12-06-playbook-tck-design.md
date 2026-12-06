# Playbook TCK and TypeScript Port Parity

**Issue:** casehubio/casehub-pages#669
**Parent epic:** casehubio/parent#540 — Playbook language direction
**Date:** 2026-12-06
**Scope:** Define conformance levels for the playbook language, build a TCK (Technology Compatibility Kit), refresh the TS port parity audit, and implement fixes

---

## 1. Problem Statement

The CaseHub playbook language has four executors:
1. Platform interpreter (`PlaybookRunnerCore` in `yaml-step-runtime`)
2. Engine compiler
3. Pages scenario executor (UI: navigate/wait/assert/graphql/rest/simulate)
4. Pages TypeScript port of `yaml-core` (12.5k TS lines)

The language direction (LD-1 "One Semantics") requires that every executor claiming a conformance level passes it with zero expected failures. Platform has landed all planned language changes (WS-1 through WS-6, 362 commits since the Nov 7 parity audit). Platform already defines 5 levels in `MapPlaybookLevelRegistry` using a cumulative model with `PlaybookCapabilities` strings — the scaffolding is live, not empty.

The Nov 7 parity audit (#608) identified 27 gaps across 5 phases. Some may have been addressed; platform changes since then may have introduced new gaps.

**Conformance target (DECISION NEEDED):** Issue #669's acceptance criteria require a decision on which conformance levels the pages executor will pass. Based on the parity gap analysis (§5), the pages executor has full parity at Level 4 (advanced) and near-parity at Levels 1–3. The recommended target is **Level 3 (intermediate)** at initial TCK launch, with Level 4–5 conformance following after remaining gaps are closed. Level 5 features (mcp-invoke, graphql-invoke) are server-only on pages — the executor correctly produces printout traces. The human must decide whether the conformance target should be Level 3 or Level 5 (with the printout-trace model for server-only features).

**This work:**
1. Adopts the existing 5-level taxonomy from `MapPlaybookLevelRegistry`
2. Refreshes the parity audit (hybrid: validate existing + identify new gaps)
3. Writes TCK test fixtures organised by level
4. Updates level definitions on platform where needed
5. Implements parity fixes on the pages TS port

---

## 2. Governing Principles

### 2.1 Schema Parity Is Non-Negotiable

Every valid playbook YAML that parses on one runtime must parse on all runtimes. Conformance levels gate **execution behaviour**, not parsing. A playbook that uses Level 4 (Orchestration) features must still parse cleanly on a Level 2 executor — unsupported features produce **printout traces** rather than parse errors.

This follows the existing portability pattern: `aria` steps on Java produce a printout; `mcp` steps in the browser produce a printout. The step executes in the trace (observable), but the action is a no-op with an informational output.

### 2.2 TCK Levels Are the Shared Taxonomy

The levels define the vocabulary for the playbook language's capability surface. TCK tests and tutorials both use this taxonomy. When platform adds a capability, it slots into one level, and both the TCK tests and future tutorials reference the same grouping.

### 2.3 Progressive Execution Complexity

Levels are ordered by execution complexity, not architectural tiers. Each level subsumes the previous — a Level 3 executor passes all Level 1, 2, and 3 tests.

### 2.4 What "Passing a Level" Means

Conformance has three tiers, each with distinct TCK verification:

1. **Schema conformance** (non-negotiable, all executors): every valid playbook YAML must parse on all runtimes. This is not level-gated — a Level 1 executor must still parse Level 5 syntax. Verified by schema-acceptance TCK tests that run unconditionally.

2. **Execution conformance** (claimed levels): an executor **claims** specific levels and correctly executes all features at those levels. "Pages passes Level 3" means pages correctly executes all structural features and plugin actions through Level 3, with zero expected failures. TCK tests at a claimed level assert correct execution outcomes, not just parse acceptance.

3. **Graceful degradation** (above claimed levels): features above the executor's claimed level produce **printout traces** rather than errors. A Level 3 executor encountering a Level 5 `agent-session-open` step recognises it, produces a printout trace, and continues. Graceful degradation is verified by separate TCK tests — it is not part of "passing a level."

An executor opts into levels per LD-1: "each level runs on every executor that **claims** it, with zero expected failures." This means conformance is a declaration, not automatic — producing printout traces for Level 5 features does not constitute Level 5 conformance.

---

## 3. TCK Level Definitions

This section adopts the existing 5-level taxonomy from `MapPlaybookLevelRegistry` in platform's `yaml-core`. The levels represent progressive execution complexity using a **cumulative model** — each level subsumes all previous levels.

### 3.1 Conformance Axes

TCK conformance operates on two axes:

1. **Plugin capability conformance** — Each plugin action declares a capability string via `Definition.capability()` (default: `"steps"`). The `LevelFilteredRegistry` gates which actions are available at each level by filtering against the level's capability set. TCK tests verify that the correct plugin actions are available and behave correctly.

2. **Structural feature conformance** — Language constructs (if-else, match, try-catch, block, parallel, barrier, etc.) are resolved by the Walker and evaluated by the `StructuralEvaluator`/`StructuralStepEvaluator`. These are not plugin actions and are not filtered by `LevelFilteredRegistry`. The Walker and StructuralEvaluator dispatch all structural features unconditionally — there is no runtime gating. TCK tests verify that structural features execute correctly.

`PlaybookLevel.capabilities()` contains the coarse-grained `PlaybookCapabilities` strings that gate plugin action availability via `LevelFilteredRegistry`. Structural features are **not** runtime-gated by levels — the TCK level directories organise structural feature tests by complexity tier (matching the progressive-complexity model), but both runtimes handle all structural features regardless of claimed level. Schema-level gating (which structural keywords appear in generated JSON Schemas per capability set) is handled by `StepSchemaComposer`, not by the Walker or StructuralEvaluator.

### 3.2 Level Definitions

| Level | Name | Plugin Capabilities (cumulative) |
|-------|------|----------------------------------|
| 1 | foundational | `steps`, `variable-resolution`, `control-flow` |
| 2 | basic-patterns | + `decorators` |
| 3 | intermediate | + `concurrency`, `modules` |
| 4 | advanced | + `orchestration`, `correlation`, `state-machine` |
| 5 | expert | + `mcp-invoke`, `graphql-invoke`, `codegen` |

#### Level 1 — Foundational

**Plugin capabilities:** `steps`, `variable-resolution`, `control-flow`

**Structural features tested:**

| Feature | Description |
|---------|-------------|
| Linear execution | Execute steps sequentially |
| Variable resolution | Resolve `${var}` from variables, params, step outputs |
| If-else | Conditional execution with optional else branch |
| Match dispatch | Pattern matching with typed variable flow |
| Try-catch-finally | Error handling with typed catch scope (`${error.type/message/step/detail}`) |
| Select | First-match branching |
| Block | Named step groups |
| Loop | Loop as combined-key step type |
| Control step | `pause`/`resume` lifecycle control (parse + printout at minimum) |
| forEach expansion | Expand `forEach` iterations |
| Canonical form | Accept bare-list format; reject `steps:` wrapper |
| Combined-key parsing | `"block myBlock":`, `"if condition":` syntax |
| Scalar subject | Map scalar step values to `_subject` parameter |
| Primary input | Map scalar values to action definition's first required input |
| Result types | Typed `Result` (success/failure/skipped) with category and detail |
| Printout traces | Trace output for steps the runtime cannot natively execute |
| Front matter | Parse and apply playbook front matter |
| Portability check | Determine step portability (universal/java/ts/both) |

#### Level 2 — Basic Patterns

**Plugin capabilities:** + `decorators`

**Structural features tested:**

| Feature | Description |
|---------|-------------|
| Decorator chain | timeout, retry, on-error, transform, capture, guard/when, background, cancel, from, delay, on-success/on-failure, on-complete, trigger, priority, resource, at |
| Decorator ordering | Correct composition order matching platform |
| Annotation syntax | Parse `#@Name(args)` annotation comments |
| Annotation map | Produce `AnnotationMap` with step-level and document-level entries |
| Absorb siblings | Plugin steps with `absorbSiblings: true` absorb unknown sibling keys |

#### Level 3 — Intermediate

**Plugin capabilities:** + `concurrency`, `modules`

**Structural features tested:**

| Feature | Description |
|---------|-------------|
| Parallel | Concurrent step execution |
| Race | First-to-complete semantics |
| Module expansion | Expand module imports with parameter substitution |
| Module cross-root | Cross-root module resolution |
| Include expansion | Expand `include` references |

#### Level 4 — Advanced

**Plugin capabilities:** + `orchestration`, `correlation`, `state-machine`

**Structural features tested:**

| Feature | Description |
|---------|-------------|
| Barrier | Synchronisation point |
| Quorum | N-of-M completion |
| Signal | Named signal publish/wait |
| Semaphore | Concurrency limiting |
| Mutex | Mutual exclusion |
| Channel | Producer/consumer coordination |
| State machine | State transition management |
| Spawn-join | Task spawning with join |
| Latch | Countdown coordination |
| Shared state | Counter, gauge, flag, accumulator primitives |
| Pools | Agent pool declarations |
| Orchestration block | Top-level `orchestration:` pre-declarations |

#### Level 5 — Expert

**Plugin capabilities:** + `mcp-invoke`, `graphql-invoke`, `codegen`

**Structural features tested:**

| Feature | Description |
|---------|-------------|
| REST invocation | Compact syntax (`rest-request GET /url:`) |
| GraphQL invocation | Compact syntax |
| MCP invocation | MCP tool invocation |
| Process execution | External process execution |
| Agent sessions | Lifecycle: open/query/clear/close |
| Invoke bindings | All binding types with compact syntax |
| Compact enforcement | Reject verbose `invoke: { binding: X }` forms |
| Simulated binding | Simulation invoke binding with corpus |
| Domain variable sources | Auto-registered domain prefixes |

### 3.3 Capability Categories

`PlaybookCapabilities` defines three additional categories not in the level taxonomy:

**Client-only capabilities:** `chapters`, `sections`, `aria`, `spotlight`, `tutorials` — pages-specific (scenario engine, tutorial system). Out of scope for cross-runtime conformance. TCK tests for client-only capabilities run only on the pages executor.

**Server-only capabilities:** `orchestration`, `correlation`, `mcp-invoke`, `graphql-invoke`, `codegen` — in Levels 4–5. The pages executor produces printout traces for server-only plugin actions (existing portability pattern: `aria` on Java → printout, `mcp` in browser → printout).

**Risk-bearing capabilities:** `process-execution`, `raw-http`, `expression-mvel`, `env-access` — excluded from assisted authoring contexts (LD-9 Trust model, TN-2). TCK tests for risk-bearing capabilities carry a `trust: elevated` marker and are excluded from sandboxed TCK runs.

### 3.4 Testing Infrastructure

Testing infrastructure is not a conformance level. Test plugins (`assert`, `assertThat`, `verify-simulation`, `run-playbook`, `validate-playbook`) are registered with `capability = "steps"` and are available at all levels. Test infrastructure conformance — the ability to discover, parse, and execute `.test.yaml` files — is verified as a cross-cutting prerequisite, not a level gate.

---

## 4. TCK Infrastructure

### 4.1 Fixture Location

TCK test fixtures live in a new `yaml-tck` submodule in the platform repo. This module contains only `.test.yaml` fixture files — no code. Separating fixtures from the Java test infrastructure (`yaml-test-core`) makes them consumable by both runtimes: `yaml-test` (Java, JUnit Platform) depends on `yaml-tck` for fixtures, and the pages TS runner references the same files via a build-time copy or git submodule.

```
yaml-tck/
  src/main/resources/tck/
    level-1-foundational/
      linear-execution.test.yaml
      variable-resolution.test.yaml
      if-else.test.yaml
      match-dispatch.test.yaml
      try-catch-typed-error.test.yaml
      select.test.yaml
      block.test.yaml
      canonical-form.test.yaml
      combined-key.test.yaml
      scalar-subject.test.yaml
      primary-input.test.yaml
      printout-unsupported.test.yaml
      ...
    level-2-basic-patterns/
      timeout.test.yaml
      retry.test.yaml
      decorator-chain-ordering.test.yaml
      annotation-syntax.test.yaml
      absorb-siblings.test.yaml
      ...
    level-3-intermediate/
      parallel.test.yaml
      race.test.yaml
      module-expansion.test.yaml
      ...
    level-4-advanced/
      barrier.test.yaml
      quorum.test.yaml
      signal.test.yaml
      state-machine.test.yaml
      ...
    level-5-expert/
      rest-request-compact.test.yaml
      agent-session-lifecycle.test.yaml
      mcp-call.test.yaml
      ...
    schema-acceptance/
      parse-all-keywords.test.yaml
      ...
```

The `schema-acceptance/` directory contains tests that verify all executors parse all valid YAML (§2.4 tier 1). These run unconditionally, not gated by level.

### 4.2 Test Format

Tests use the existing `.test.yaml` format with assertions as **inline steps**, not a separate `assert:` block. Both the Java `YamlTestExecutor` and TS `YamlTestExecutor` process `testCase.steps` — there is no code path for a top-level `assert:` key.

```yaml
name: "L1 — variable resolution"
vars:
  greeting: hello
tests:
  - name: "resolves simple variable"
    steps:
      - log: ${greeting}
        capture: logOutput
      - assertThat: ${logOutput}
        contains: "hello"

  - name: "resolves variable with default"
    steps:
      - log: ${missing:-fallback}
        capture: logOutput
      - assertThat: ${logOutput}
        contains: "fallback"
```

The `TestCase` record (Java) has fields: `name`, `setupSteps`, `steps`, `teardownSteps`, `simulateBlock`. The TS `TestCase` interface mirrors this: `name`, `steps`, optional `simulate`. All assertions are inline steps within the `steps` list.

### 4.3 Platform Level Registration

Level definitions are already registered in `MapPlaybookLevelRegistry`'s constructor using `PlaybookCapabilities` strings. Each level cumulatively adds capabilities:

```java
// Existing code in MapPlaybookLevelRegistry constructor
Set<String> cumulative = new LinkedHashSet<>();
cumulative.addAll(Set.of(STEPS, VARIABLE_RESOLUTION, CONTROL_FLOW));
register(new PlaybookLevel("foundational", 1, Set.copyOf(cumulative)));

cumulative.add(DECORATORS);
register(new PlaybookLevel("basic-patterns", 2, Set.copyOf(cumulative)));

cumulative.addAll(Set.of(CONCURRENCY, MODULES));
register(new PlaybookLevel("intermediate", 3, Set.copyOf(cumulative)));

cumulative.addAll(Set.of(ORCHESTRATION, CORRELATION, STATE_MACHINE));
register(new PlaybookLevel("advanced", 4, Set.copyOf(cumulative)));

cumulative.addAll(Set.of(MCP_INVOKE, GRAPHQL_INVOKE, CODEGEN));
register(new PlaybookLevel("expert", 5, Set.copyOf(cumulative)));
```

The `LevelFilteredRegistry` wraps a `PluginRegistry` and filters `resolve()` calls against the level's capability set — only plugin actions whose `Definition.capability()` is in the level's allowed set are returned.

### 4.4 Pages TCK Runner

The TS port already has the test infrastructure needed to run TCK fixtures (audit gap H4, status: FIXED):

- `YamlTestDiscovery` (23 lines) — recursive `.test.yaml` scanner
- `YamlTestExecutor` (182 lines) — full setup/teardown lifecycle with simulation overlay support
- `YamlTestParser` — parses test structure (name, vars, params, simulate, setup, teardown, tests/steps)
- `TestCatalog` — registers all 5 test plugins: `assert`, `assertThat`, `verify-simulation`, `run-playbook`, `validate-playbook`

For TCK execution, the existing runner needs two extensions:
1. **Level-filtered discovery** — discover `.test.yaml` files for a declared level (filter by directory)
2. **Standardised result format** — output pass/fail per test in a format comparable with Java's `TestReport`

The Java TCK runner uses `yaml-test`'s `YamlTestEngine` (JUnit Platform integration). Both runtimes execute the same `.test.yaml` fixtures from `yaml-tck` but through their own test execution stacks.

---

## 5. Parity Gap Refresh

Delta audit of Nov 7 (#608) gaps against current platform HEAD, plus new gaps from 362 platform commits since.

### 5.1 Original #608 Gaps — Status

**22 of 27 gaps FIXED.** The TS port has been actively maintained.

| ID | Description | Status | TCK Level | Effort |
|----|-------------|--------|-----------|--------|
| C1 | Scalar subject `value` → `_subject` | FIXED | — | — |
| C2 | `capture` keyword missing | FIXED | — | — |
| C3 | `absorbSiblings` missing | FIXED | — | — |
| C4 | `annotations` field on all step types | FIXED | — | — |
| H1 | Annotation system (#@ syntax, parser, extractor, map, injection) | FIXED | — | — |
| **H2** | **Type-aware expression resolution** | **OPEN** | **L1** | **XL** |
| H3 | Typed error handling in catch scope | FIXED | — | — |
| H4 | Test infrastructure (.test.yaml) | FIXED | — | — |
| H5 | Agent session bindings (parse) | FIXED | — | — |
| H6 | Missing DECORATOR_KEYS (at, on-complete, resource, priority) | FIXED | — | — |
| H7 | VariableResolver dual-registration | FIXED | — | — |
| H8 | Result.failure.detail field | FIXED | — | — |
| M1 | barrier/quorum in COMBINED_KEY_PREFIXES | FIXED | — | — |
| M2 | `concurrent:` keyword | FIXED | — | — |
| M3 | `pools:` / `orchestration:` top-level keys | FIXED | — | — |
| M4 | ControlStep (pause/resume) | FIXED (parse + types) | — | — |
| M5 | FusedPipelineStep | FIXED | — | — |
| M6 | SimulateBlockParser | FIXED | — | — |
| **M7** | **DecoratorChain loop position** | **OPEN** (verify Java alignment) | **L2** | **XS** |
| M8 | `vars:`/`params:` key naming | FIXED | — | — |
| M9 | AgentBinding fields | FIXED | — | — |
| L1 | OnCompleteExpander `name` → `step:` | FIXED | — | — |
| **L2** | **Decorator badge rendering (22 missing)** | **OPEN** | **L2** | **M** |
| **L3** | **Action icon coverage** | **OPEN** | **L5** | **S** |
| **L4-vis** | **Step-viewer missing step types** | **OPEN** (parse done, rendering TBD) | **L1** | **S** |
| #742 | `name` as structural key | FIXED | — | — |
| #735 | Combined-key invoke shorthand | FIXED | — | — |
| P1 | primaryInput() scalar-to-definition mapping | FIXED | — | — |
| P2 | Compact invoke binding syntax + reject verbose | FIXED | — | — |
| P5 | Enforce combined-key form | FIXED | — | — |

### 5.2 New Gaps Since Nov 7

13 new gaps from platform changes (WS-1 through WS-6 landing, plus additional features).

| ID | Description | Status | TCK Level | Effort |
|----|-------------|--------|-----------|--------|
| N1 | FailureRecoveryHandler SPI (RecoveryState, RECOVERED outcome) | NEW | L2 | M |
| N2 | UserInputProvider / PromptUser (manual intervention) | NEW | L5 | M |
| N3 | WaitProvider / AwaitStep (request-intervention wait-state) | PARTIAL | L5 | S |
| N4 | ModuleLoader (cross-root resolution) | NEW | L3 | M |
| N5 | CompositeStepExecutionListener (multi-listener) | NEW | L1 | S |
| N6 | OTelStepExecutionListener (observability) | NEW | L1 | M |
| N7 | Bare-list format enforcement (reject `steps:` globally) | PARTIAL | L1 | S |
| N8 | PluginMeta / @GeneratePlugin (runtime plugin name derivation) | NEW | L1 | S |
| N9 | Template match dispatch (UnifiedTemplateRegistry, MatchCompiler) | NEW | L1 | L |
| N10 | DomainAnnotationHandler SPI (AnnotationContext threading) | NEW | L2 | M |
| N11 | DomainVariableSource (auto-register domain prefixes) | NEW | L1 | S |
| N12 | Date coercion (String → LocalDate) | NEW | L1 | XS |
| N13 | PlaybookLevel / PlaybookLevelRegistry / LevelFilteredRegistry | NEW | L1 | M |
| N14 | TS Definition missing `capability` and `domain` fields | NEW | L1 | S |

### 5.3 Summary by TCK Level

| Level | Name | Open Gaps | Total Effort |
|-------|------|-----------|-------------|
| L1 | Foundational | 10 (H2, N5, N6, N7, N8, N9, N11, N12, N13, N14) + 1 visual (L4-vis) | XL (driven by H2, N9) |
| L2 | Basic Patterns | 3 (M7, N1, N10) + 1 visual (L2-badges) | M aggregate |
| L3 | Intermediate | 1 (N4) | M |
| L4 | Advanced | 0 | — (full parity) |
| L5 | Expert | 3 (N2, N3, L3-icons) | M aggregate |

**Total: 19 open gaps.** L4 (Advanced) is at full parity. Testing infrastructure exists on both runtimes (H4 FIXED).

---

## 6. Implementation Sequence

### Phase 0 — Prerequisites
1. Add `capability` and `domain` fields to TS `Definition` interface (gap N14) — prerequisite for `LevelFilteredRegistry` on the TS port.
2. Create `yaml-tck` submodule in platform repo (fixture-only, no code).
3. Verify existing `MapPlaybookLevelRegistry` levels are correct — the 5 levels and their capabilities are already registered. Update if needed.

### Phase 1 — Schema Parity
All parsing/acceptance gaps from the parity audit. The TS Walker must accept every keyword, step type, and structural key that Java accepts. This was already the #608 Phase 1 scope. Schema-acceptance TCK tests run unconditionally on all executors (§2.4 tier 1).

### Phase 2 — Write TCK Fixtures
Write `.test.yaml` test fixtures for each level, starting from Level 1. Run against platform's `YamlTestEngine` first (should pass). Then run against pages' `YamlTestExecutor` to identify failures. Extend the pages test runner with level-filtered discovery and standardised result format.

### Phase 3 — Runtime Parity Fixes
Fix TS port gaps identified by TCK test failures, working through levels 1–5 progressively.

### Phase 4 — Cross-Runtime Parity Test
No `cross-parser-test` module exists in either codebase (despite references in `code-review-notes.md` and issue #669). The TCK fixtures themselves serve as the cross-runtime parity test: both runtimes execute the same `.test.yaml` files and must produce the same outcomes. Create a CI job that runs the TCK suite on both runtimes and compares results.

---

## 7. Deliverables

| Deliverable | Repo | Description |
|------------|------|-------------|
| `yaml-tck` module | platform | `.test.yaml` fixture files organised by level |
| Level verification | platform | Verify existing `MapPlaybookLevelRegistry` 5-level definitions are complete |
| TS `Definition` update | pages | Add `capability` and `domain` fields to TS `Definition` interface |
| Test runner extensions | pages | Level-filtered discovery and standardised result format |
| Schema parity fixes | pages | Walker keyword/step type/structural key acceptance |
| Runtime parity fixes | pages | Execution behaviour fixes identified by TCK |
| Updated parity audit | pages | Refreshed gap document with TCK level mapping |
| Conformance declaration | pages | Which levels the pages executor passes (DECISION NEEDED) |
| Cross-runtime CI | pages | CI job running TCK on both runtimes and comparing results |
| GitHub issues | pages | File tracking issues for all deferred parity gaps |

---

## References

- `/Users/mdproctor/claude/casehub/slots/224/pages/docs/specs/2026-11-07-ts-platform-parity-audit.md` — existing parity audit (#608)
- `yaml-step-runtime/src/main/java/io/casehub/yaml/step/runner/PlaybookRunnerCore.java` — canonical platform runner
- `yaml-core/src/main/java/io/casehub/yaml/core/playbook/PlaybookLevel.java` — level record
- `yaml-core/src/main/java/io/casehub/yaml/core/playbook/PlaybookLevelRegistry.java` — level registry interface
- `yaml-core/src/main/java/io/casehub/yaml/core/playbook/LevelFilteredRegistry.java` — level-filtered plugin registry
- `playbook-direction.md` — LD-1 "One Semantics" direction
- `code-review-notes.md` — PG8 pages executor finding
- casehubio/platform#827 — platform playbook language epic (all WS steps landed)
- casehubio/casehub-pages#608 — original parity audit issue
