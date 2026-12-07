---
layout: post
title: "A TCK for Playbook — Conformance Levels for a Shared Language"
date: 2026-12-07
entry_type: note
subtype: diary
projects: [casehubio/casehub-pages]
tags: [playbook, tck, conformance, yaml-core, parity]
series: issue-669-playbook-ts-port-parity
---

# A TCK for Playbook — Conformance Levels for a Shared Language

The playbook language now has four executors. The platform interpreter, the engine compiler, the pages scenario executor, and the TypeScript port of yaml-core. Four runtimes parsing the same YAML, each with its own understanding of what a decorator does or how a catch block injects error info. That's the kind of drift that starts quiet and compounds until someone's playbook runs differently depending on where it landed.

LD-1 — "One Semantics" — says every executor that claims a conformance level must pass it with zero expected failures. Platform already had the scaffolding: a `PlaybookLevel` record with a name, ordinal, and capabilities set. A `LevelFilteredRegistry` that wraps a plugin registry and filters by capability. Five levels registered in `MapPlaybookLevelRegistry` from foundational through expert. But no tests. The infrastructure was live and the test suite was empty.

## What conformance actually means

We landed on a three-tier model. Schema conformance is non-negotiable — every valid playbook YAML must parse on every runtime, regardless of what levels that runtime claims. If Java accepts `barrier:` as a decorator key, TypeScript must too. No exceptions.

Execution conformance is per-level. An executor claims specific levels and correctly executes all features at those levels. "Pages passes Level 3" means it handles concurrency, modules, and everything below with zero failures.

Graceful degradation covers everything above the claimed level. A Level 3 executor encountering a Level 5 `agent-session-open` step recognises it, produces a printout trace, and continues. The existing portability system already does this — `aria` on the Java backend produces a printout, `mcp` in the browser produces a printout. The pattern was already proven; we just hadn't formalised it.

## The key design insight

The question that unlocked the right framing: does conformance mean mechanism parity or outcome parity?

The TypeScript port doesn't use MVEL or JQ for expression evaluation. It uses JavaScript's own expression engine. The original parity audit had flagged this as an XL gap — "type-aware expression resolution is entirely missing from TS." But that audit was measuring mechanism identity. The TS port doesn't need MVEL. It needs to produce correct results for the same inputs. If `${price * 1.1}` evaluates to the right number, the expression engine behind it is irrelevant. TCK tests verify outcomes, not plumbing.

This reframing dropped what looked like the biggest blocker from XL to M. And it clarified the conformance target: Level 5, full, with printout traces for server-only capabilities. No exclusions needed.

## The gap refresh

A month ago, issue #608 produced a thorough parity audit: 27 gaps across 5 phases. I expected to find most still open. Instead, 22 of 27 were already fixed. The TS port had been actively maintained — annotations, test infrastructure, agent session bindings, all the critical and high-priority items from the original audit were done.

Platform, meanwhile, had landed 362 commits since that audit. All the WS-1 through WS-6 work steps from the playbook direction epic — canonical runner, decorator semantics, canonical form, trust model, lint rules, validator MCP. We found 13 new gaps from those changes. Total open: 18, down from 27, but with fresh ones mixed in.

The gap distribution by level told an interesting story. L4 (Advanced — orchestration, correlation, state machines) was at full parity. The TS port had implemented every orchestration primitive: signals, semaphores, latches, channels, state machines, counters, gauges, flags, accumulators, maps. L6 (testing infrastructure) was also complete — `YamlTestDiscovery`, `YamlTestExecutor`, all five test plugins present and working. The gaps clustered at L1 (foundational — 10 gaps, mostly new platform features that hadn't propagated yet) and L2 (basic patterns — 3 gaps in decorator handling).

## The TCK module

The fixtures live in a new `yaml-tck` module on platform — resource-only, no code. Just `.test.yaml` files organised by level directory. Both runtimes execute the same fixtures through their own test stacks: Java via `YamlTestEngine` on JUnit Platform, TypeScript via `YamlTestExecutor` on Vitest. Same inputs, same expected outcomes.

![TCK Architecture — shared fixtures consumed by both runtimes](images/tck-architecture.svg)

We wrote schema-acceptance fixtures first — 39 tests covering all 27 shared decorator keys, 7 structural step types, and canonical form enforcement. These run unconditionally on every executor at every level. The TS port passed all 39 on the first run, confirming what the audit already showed: schema parity was solid.

One thing the code review caught that the tests didn't: the fixture used `forEach` (camelCase) instead of `for-each` (kebab-case). The test passed because the stub catalog was too permissive — it resolved any action name, so `forEach` silently passed as an action lookup instead of exercising the decorator path. The fix was two characters. The lesson was that permissive test stubs can mask exactly the kind of naming mismatch a TCK is supposed to catch.

## Levels as shared taxonomy

The levels aren't just a testing framework. They're the shared vocabulary for the playbook language's capability surface. When platform adds a new feature, it slots into one level. TCK tests and tutorials reference the same grouping. The platform already has tutorials that teach playbook concepts progressively — variables, modules, forEach, conditionals. The TCK levels follow a similar arc: foundational execution, then control flow through decorators, then concurrency and modules, then orchestration, then external integration. Neither constrains the other, but the alignment is natural because both track progressive complexity.

This matters for the long term. The next time someone asks "what does the pages executor actually support?" the answer is a level number, not a 492-line audit document.

## What's next

Three batches of implementation remain. Quick parity fixes for the XS/S gaps — bare-list enforcement, date coercion, decorator chain ordering. Then L1/L2 execution fixtures with a level-filtered TCK runner on the pages side. Then filing tracking issues for the larger gaps (template match dispatch, ModuleLoader cross-root resolution) and writing the formal conformance declaration.

The 18 remaining gaps are real work, but nothing is XL any more. The largest is N9 (template match dispatch with `UnifiedTemplateRegistry` and `MatchCompiler`) at effort L. Everything else is M or below. The hardest part — deciding what conformance means and how to test it — is done.
