# CLAUDE.md

**Name:** casehub-pages

## CaseHub Platform Context

This repo is one of 31 in the CaseHub platform — a multi-repo Quarkus/Java
infrastructure stack for accountable multi-agent AI systems. You are working
in ONE repo. Other repos own adjacent capabilities. Before designing anything,
check what already exists and where boundaries are.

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

**Type:** custom (TypeScript/Yarn)
**Stage:** pre-release

## Repository Role

Web application framework for the CaseHub platform — TypeScript runtime for composing
applications from layouts, data pipelines, visualization, forms, hosted components,
and inter-component communication.

**Tier:** Integration (UI layer consumed by application-tier repos)

---

## Work Tracking

**Issue tracking:** enabled
**GitHub repo:** casehubio/casehub-pages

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

Two servers available: `mcp__intellij__*` and `mcp__intellij-index__*`. Prefer
IntelliJ over Bash for all code navigation. Check availability at session start.
