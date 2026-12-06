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

The language direction (LD-1 "One Semantics") requires that every executor claiming a conformance level passes it with zero expected failures. Platform has landed all planned language changes (WS-1 through WS-6, 362 commits since the Nov 7 parity audit), but no conformance levels are defined — the scaffolding exists (`PlaybookLevel`, `PlaybookLevelRegistry`, `LevelFilteredRegistry`) but is empty.

The Nov 7 parity audit (#608) identified 27 gaps across 5 phases. Some may have been addressed; platform changes since then may have introduced new gaps.

**This work:**
1. Defines TCK levels and their capability sets
2. Refreshes the parity audit (hybrid: validate existing + identify new gaps)
3. Writes TCK test fixtures organised by level
4. Lands level definitions on platform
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

An executor **passes** a level when all TCK tests for that level produce the expected outcomes. For capabilities the executor supports natively, this means correct execution results. For capabilities the executor does not natively support, this means correct **printout traces** — the step is encountered, logged as unsupported, and the playbook continues without error.

A TCK test for `agent-session-open` on a browser-based executor would expect: the step is recognised, a printout trace is produced (not a parse error or crash), and the playbook continues. The test does NOT expect a real agent session to open — that's a native-execution concern, not a conformance concern.

This distinction means every executor can potentially pass every level. The levels measure "does your runner handle this complexity correctly?" not "does your runtime have this integration?"

---

## 3. TCK Level Definitions

### Level 1 — Core

**Capabilities:** Parse all YAML, linear step execution, variable resolution, printout traces for unsupported steps.

| Capability | Description |
|-----------|-------------|
| `parse` | Accept all valid playbook YAML (all keywords, step types, decorators, structural keys) |
| `linear-execution` | Execute steps sequentially, one after another |
| `variable-resolution` | Resolve `${var}` references from variables, params, and step outputs |
| `printout-unsupported` | Produce trace output for steps the runtime cannot natively execute |
| `module-expansion` | Expand module imports with parameter substitution |
| `foreach-expansion` | Expand `forEach` iterations |
| `include-expansion` | Expand `include` references |
| `front-matter` | Parse and apply playbook front matter |
| `portability-check` | Determine step portability (universal/java/ts/both) |
| `result-types` | Produce typed `Result` (success/failure/skipped) with category and detail |
| `canonical-form` | Accept bare-list format; reject `steps:` wrapper |
| `combined-key-parsing` | Parse combined-key syntax (`"block myBlock":`, `"if condition":`) |
| `scalar-subject` | Map scalar step values to `_subject` parameter |
| `primary-input` | Map scalar values to the action definition's first required input |

### Level 2 — Control Flow

**Capabilities:** Conditional execution, branching, error handling, iteration.

| Capability | Description |
|-----------|-------------|
| `if-else` | Conditional step execution with optional else branch |
| `match-dispatch` | Pattern matching with typed variable flow |
| `try-catch-finally` | Error handling with typed catch scope (`${error.type/message/step/detail}`) |
| `select` | First-match branching |
| `block` | Named step groups |
| `loop-step` | Loop as a combined-key step type |
| `control-step` | `pause`/`resume` lifecycle control (parse + printout at minimum) |

### Level 3 — Decorators

**Capabilities:** Step decoration with cross-cutting behaviour.

| Capability | Description |
|-----------|-------------|
| `timeout` | Execution time limit with interrupt |
| `retry` | Automatic retry on failure with configurable policy |
| `on-error` | Error handling decorator (not catch — step-level recovery) |
| `transform` | Output transformation |
| `capture` | Output capture to named variables |
| `guard` / `when` | Conditional execution decorator |
| `background` | Async execution |
| `cancel` | Cancellation support |
| `from` | Input source binding |
| `delay` | Execution delay |
| `on-success` / `on-failure` | Outcome-conditional callbacks |
| `on-complete` | Completion callback |
| `trigger` | Event trigger |
| `priority` | Execution priority |
| `resource` | Resource binding |
| `at` | Temporal trigger |
| `decorator-chain-ordering` | Correct composition order matching platform |
| `annotation-syntax` | Parse `#@Name(args)` annotation comments |
| `annotation-map` | Produce `AnnotationMap` with step-level and document-level entries |
| `absorb-siblings` | Plugin steps with `absorbSiblings: true` absorb unknown sibling keys |

### Level 4 — Orchestration

**Capabilities:** Multi-step coordination across concurrent execution paths.

| Capability | Description |
|-----------|-------------|
| `parallel` | Concurrent step execution |
| `race` | First-to-complete |
| `barrier` | Synchronisation point |
| `quorum` | N-of-M completion |
| `signal` | Named signal publish/wait |
| `semaphore` | Concurrency limiting |
| `mutex` | Mutual exclusion |
| `channel` | Producer/consumer coordination |
| `state-machine` | State transition management |
| `spawn-join` | Task spawning with join |
| `latch` | Countdown coordination |
| `counter` / `gauge` / `flag` / `accumulator` | Shared state primitives |
| `pools` | Agent pool declarations |
| `orchestration-block` | Top-level `orchestration:` pre-declarations |

### Level 5 — Invoke and Agent

**Capabilities:** External service invocation and agent session management.

| Capability | Description |
|-----------|-------------|
| `rest-request` | HTTP invocation with compact syntax (`rest-request GET /url:`) |
| `graphql` | GraphQL invocation with compact syntax |
| `mcp-call` | MCP tool invocation |
| `process-exec` | External process execution |
| `agent-invoke` | Ephemeral agent invocation (open/query/close) |
| `agent-session-open` | Agent session lifecycle — open |
| `agent-session-query` | Agent session lifecycle — query |
| `agent-session-clear` | Agent session lifecycle — clear |
| `agent-session-close` | Agent session lifecycle — close |
| `invoke-bindings` | All invoke binding types with compact syntax |
| `compact-enforcement` | Reject verbose `invoke: { binding: X }` forms |
| `simulated` | Simulation invoke binding with corpus |
| `domain-variable-sources` | Auto-registered domain variable prefixes |

### Level 6 — Testing

**Capabilities:** Playbook testing infrastructure.

| Capability | Description |
|-----------|-------------|
| `test-discovery` | Discover and load `.test.yaml` files |
| `test-execution` | Execute test cases with setup/teardown lifecycle |
| `assert` | Expression-based assertion |
| `assert-that` | Matcher-based assertions (12 matchers) |
| `run-playbook` | Sub-playbook execution in tests |
| `validate-playbook` | Compilation check returning step count, names, declarations |
| `verify-simulation` | Invocation journal assertions (called, calledAtLeast, neverCalled, inOrder, exhaustive) |
| `simulate-block` | Inline `simulate:` block parsing in test YAML |

---

## 4. TCK Infrastructure

### 4.1 Fixture Location

TCK test fixtures live in platform's `yaml-test-core` module (or a new `yaml-tck` submodule), organised by level:

```
yaml-tck/
  src/main/resources/tck/
    level-1-core/
      parse-all-keywords.test.yaml
      linear-execution.test.yaml
      variable-resolution.test.yaml
      printout-unsupported.test.yaml
      module-expansion.test.yaml
      ...
    level-2-control-flow/
      if-else.test.yaml
      match-dispatch.test.yaml
      try-catch-typed-error.test.yaml
      ...
    level-3-decorators/
      timeout.test.yaml
      retry.test.yaml
      decorator-chain-ordering.test.yaml
      ...
    level-4-orchestration/
      parallel.test.yaml
      barrier.test.yaml
      signal.test.yaml
      ...
    level-5-invoke-agent/
      rest-request-compact.test.yaml
      agent-session-lifecycle.test.yaml
      ...
    level-6-testing/
      assert-matchers.test.yaml
      verify-simulation.test.yaml
      ...
```

### 4.2 Test Format

Tests use the existing `.test.yaml` format:

```yaml
name: "L1 — variable resolution"
vars:
  greeting: hello
tests:
  - name: "resolves simple variable"
    steps:
      - log: ${greeting}
    assert:
      - output: contains "hello"

  - name: "resolves variable with default"
    steps:
      - log: ${missing:-fallback}
    assert:
      - output: contains "fallback"
```

### 4.3 Platform Level Registration

Level definitions are registered in `PlaybookLevelRegistry`. Each level lists its capabilities as strings matching the capability column in Section 3.

```java
var registry = new MapPlaybookLevelRegistry();
registry.register(new PlaybookLevel("core", 1, Set.of(
    "parse", "linear-execution", "variable-resolution",
    "printout-unsupported", "module-expansion", ...)));
registry.register(new PlaybookLevel("control-flow", 2, Set.of(
    "if-else", "match-dispatch", "try-catch-finally", ...)));
// ... levels 3-6
```

### 4.4 Pages TCK Runner

Pages needs a TS implementation of `YamlTestDiscovery` and `YamlTestExecutor` (audit gap H4) to run TCK fixtures. This is a prerequisite for TCK execution on pages and was already Phase 2 in the existing audit.

The runner:
1. Discovers `.test.yaml` files for the declared level
2. Parses test structure (name, vars, params, simulate, setup, teardown, tests/steps)
3. Executes each test case against the pages executor
4. Reports pass/fail per test with standard output format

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
| **H2** | **Type-aware expression resolution** | **OPEN** | **L3** | **XL** |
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
| **M7** | **DecoratorChain loop position** | **OPEN** (verify Java alignment) | **L3** | **XS** |
| M8 | `vars:`/`params:` key naming | FIXED | — | — |
| M9 | AgentBinding fields | FIXED | — | — |
| L1 | OnCompleteExpander `name` → `step:` | FIXED | — | — |
| **L2** | **Decorator badge rendering (22 missing)** | **OPEN** | **L3** | **M** |
| **L3** | **Action icon coverage** | **OPEN** | **L5** | **S** |
| **L4** | **Step-viewer missing step types** | **OPEN** (parse done, rendering TBD) | **L1** | **S** |
| #742 | `name` as structural key | FIXED | — | — |
| #735 | Combined-key invoke shorthand | FIXED | — | — |
| P1 | primaryInput() scalar-to-definition mapping | FIXED | — | — |
| P2 | Compact invoke binding syntax + reject verbose | FIXED | — | — |
| P5 | Enforce combined-key form | FIXED | — | — |

### 5.2 New Gaps Since Nov 7

13 new gaps from platform changes (WS-1 through WS-6 landing, plus additional features).

| ID | Description | Status | TCK Level | Effort |
|----|-------------|--------|-----------|--------|
| N1 | FailureRecoveryHandler SPI (RecoveryState, RECOVERED outcome) | NEW | L3 | M |
| N2 | UserInputProvider / PromptUser (manual intervention) | NEW | L5 | M |
| N3 | WaitProvider / AwaitStep (request-intervention wait-state) | PARTIAL | L5 | S |
| N4 | ModuleLoader (cross-root resolution) | NEW | L1 | M |
| N5 | CompositeStepExecutionListener (multi-listener) | NEW | L3 | S |
| N6 | OTelStepExecutionListener (observability) | NEW | L3 | M |
| N7 | Bare-list format enforcement (reject `steps:` globally) | PARTIAL | L1 | S |
| N8 | PluginMeta / @GeneratePlugin (runtime plugin name derivation) | NEW | L1 | S |
| N9 | Template match dispatch (UnifiedTemplateRegistry, MatchCompiler) | NEW | L2 | L |
| N10 | DomainAnnotationHandler SPI (AnnotationContext threading) | NEW | L3 | M |
| N11 | DomainVariableSource (auto-register domain prefixes) | NEW | L1 | S |
| N12 | Date coercion (String → LocalDate) | NEW | L1 | XS |
| N13 | PlaybookLevel / PlaybookLevelRegistry / LevelFilteredRegistry | NEW | L1 | M |

### 5.3 Summary by TCK Level

| Level | Open Gaps | Total Effort |
|-------|-----------|-------------|
| L1 Core | 6 (N4, N7, N8, N11, N12, N13) + 1 visual (L4) | ~M aggregate |
| L2 Control Flow | 1 (N9) | L |
| L3 Decorators | 6 (H2, M7, N1, N5, N6, N10) + 1 visual (L2) | XL (driven by H2) |
| L4 Orchestration | 0 | — (full parity) |
| L5 Invoke+Agent | 3 (N2, N3, L3-icons) | M aggregate |
| L6 Testing | 0 | — (test infra now exists) |

**Total: 18 open gaps.** L4 (Orchestration) and L6 (Testing) are at full parity.

---

## 6. Implementation Sequence

### Phase 0 — Platform: Level Definitions
Land `PlaybookLevel` definitions in platform's `yaml-core`. Define the 6 levels with their capability sets. Write basic registration tests.

### Phase 1 — Schema Parity (TCK Level 1 prerequisite)
All parsing/acceptance gaps from the parity audit. The TS Walker must accept every keyword, step type, and structural key that Java accepts. This was already the #608 Phase 1 scope.

### Phase 2 — Test Infrastructure (TCK Level 6 prerequisite for running TCK)
Implement `.test.yaml` runner on pages TS port (H4). This unblocks running TCK fixtures on pages.

### Phase 3 — Write TCK Fixtures
Write `.test.yaml` test fixtures for each level, starting from Level 1. Run against platform's runner first (should pass). Then run against pages to identify failures.

### Phase 4 — Runtime Parity Fixes
Fix TS port gaps identified by TCK test failures, working through levels 1-6 progressively.

### Phase 5 — Cross-Parser-Test Extension
Extend the existing cross-parser-test from parsing-only to execution-semantics. The TCK fixtures subsume this — if both runtimes pass the same `.test.yaml` files, execution semantics are verified.

---

## 7. Deliverables

| Deliverable | Repo | Description |
|------------|------|-------------|
| Level definitions | platform | `PlaybookLevel` registrations for 6 levels |
| TCK fixtures | platform | `.test.yaml` files organised by level |
| Test runner | pages | TS `.test.yaml` discovery and execution |
| Schema parity fixes | pages | Walker keyword/step type/structural key acceptance |
| Runtime parity fixes | pages | Execution behaviour fixes identified by TCK |
| Updated parity audit | pages | Refreshed gap document with TCK level mapping |
| Conformance declaration | pages | Which levels the pages executor passes |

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
