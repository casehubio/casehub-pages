<!-- GENERATED FILE — do not edit directly.
     Edit claude-md.yaml in this repo + platform.yaml in parent,
     then run: python3 ../parent/docs/claude-md/generate.py
     Source: docs/claude-md/template.md + platform.yaml + claude-md.yaml -->

# CLAUDE.md

**Name:** casehub-pages

## CaseHub Platform Context

**This repo:** Web component framework, data pipelines, layouts

**CaseHub** is a 31-repo Quarkus/Java platform for accountable multi-agent AI systems.
Four tiers:
- **Foundation:** platform, ledger, work, qhorus, eidos, neocortex, connectors, worker, ras, desiredstate, iot, pages, mosaic
- **Orchestration:** engine
- **Integration:** agency, claudony, workers, openclaw, ops, chat-app, casehub-langchain4j
- **Applications:** aml, clinical, devtown, life, drafthouse, quarkmind, soc, fsitrading, scaffold

This repo sits in the **foundation** tier.

**Pre-release discipline:**
- Best design is paramount — APIs can change across repos. No backward compatibility constraints.
- Right work in the right repo. Check platform docs first: does this already exist? Is this the right owner?
- Check decisions against the platform for coherence. Don't reinvent what another repo provides.

**Documentation — read via parent, write locally:**

Read all docs — including this repo's — through parent:
- `../parent/docs/INDEX.md` — start here, links to every repo and topic
- `../parent/docs/brief/PLATFORM-BRIEF.md` — full capability catalog
- `../parent/docs/repos/<name>/` — any repo's guides via submodule
- GitHub fallback: `https://raw.githubusercontent.com/casehubio/parent/main/docs/`

Parent aggregates all 31 repos as submodules under `docs/repos/<name>/`.
That includes this repo — don't follow links back into your own repo
through parent; you're already here.

Parent is READ-ONLY. Never commit or write to parent.

Write guide updates to this repo's local copies:
- `docs/guides/consumer-guide.md`
- `docs/guides/contributor-guide.md`

CI syncs local guides into parent's copies automatically.

---

## Project Type

**Type:** typescript
**Stack:** TypeScript/Lit, Yarn Berry 4.x monorepo + Java backend (Quarkus 3.39.3)

---

## Work Tracking

**Issue tracking:** enabled
**Repository:** casehubio/casehub-pages

All commits reference an issue — `Refs #N` or `Closes #N`. Before implementation,
check for an active issue. If none, run issue-workflow Phase 1 first.

---

## Documentation Index

| Topic | Document | Section |
|-------|----------|---------|
| Data flow, DataSet model, rendering pipeline | `docs/guides/contributor-guide.md` | §Internal Architecture |
| Module details (core packages, graph, backend) | `docs/guides/contributor-guide.md` | §Full Module Details |
| Push wire protocol (server internals) | `docs/guides/contributor-guide.md` | §Push Wire Protocol |
| OKLCH token system | `docs/guides/contributor-guide.md` | §OKLCH Token System |
| Build system (monorepo, order, testing) | `docs/guides/contributor-guide.md` | §Build System |
| Consumer APIs (ConfigurablePanel, DataReceiver) | `docs/guides/consumer-guide.md` | §Key Consumer APIs |
| Push wire protocol (client side) | `docs/guides/consumer-guide.md` | §Push Wire Protocol (Client Side) |
| Theme system | `docs/guides/consumer-guide.md` | §Pluggable Theme System |
| Quinoa integration pattern | `docs/guides/consumer-guide.md` | §Quinoa Integration Pattern |
| Schema-driven forms | `docs/guides/consumer-guide.md` | §Schema-Driven Forms |

Living docs — check for drift after significant changes:
- `ARC42STORIES.MD` — primary architecture record; check §9–10 after module, SPI, or structural changes

---

## Build & Test

```bash
yarn install && yarn build              # full TypeScript build
yarn test                                # run all tests
mvn --batch-mode install -f backend/pom.xml  # Java backend only
```

**Yarn Berry 4.x** — corepack manages Yarn version. Do NOT use npm.


---

## IntelliJ Plugin

`plugins/intellij/` — Kotlin/Gradle project (not managed by Yarn). Requires JDK 21.


---

## Editor Packages

Three packages provide editor infrastructure:
- `packages/pages-editor-core/` — `EditableText` interface, MCP tool adapter, edit sessions
- `packages/pages-markdown-editor/` — Milkdown/ProseMirror Lit component (WYSIWYG/source/split)
- `packages/pages-document-diff/` — LCS diff, word highlights, canvas minimap


---

## Grid Editing

`packages/pages-component/src/renderer/` — drag-and-drop, compaction, cross-grid coordination.
Vite cache: after editing controller/coordinator source, `rm -rf packages/pages-builder/node_modules/.vite`.


---

## Step Viewer

`packages/pages-step-viewer/` — Lit web components for playbook step YAML as visual cards
and control flow diagrams. Gallery at `gallery.html` (run via Vite).


---

## IntelliJ MCP Tools

Two servers available: `mcp__intellij__*` and `mcp__intellij-index__*`. Prefer IntelliJ over Bash for all code navigation. Check availability at session start.


---

## Writing Style Guide

Blog and diary entries: load `~/claude-workspace/writing-styles/blog-technical.md` before drafting.
