# IntelliJ FileEditorProvider with JCEF Playbook Preview — Design Spec

**Issue:** #725
**Date:** 2026-12-06
**Branch:** issue-725-intellij-playbook-preview
**Parent spec:** `docs/specs/wip-helpdesk-form-pages/2026-11-19-playbook-split-view-design.md` (Layer 5)

## Overview

Add a `FileEditorProvider` to the IntelliJ plugin that shows a JCEF-based step viewer preview alongside the standard text editor for `.playbook.yaml` files. This is Layer 5 from the #720 split-view design, now a standalone issue since Layers 1–4 are complete.

The preview panel renders `<pages-step-viewer>` inside a JCEF browser with bidirectional sync: editor cursor highlights the corresponding step, clicking a step moves the editor caret.

## Architecture

```
IntelliJ Editor                    JCEF Panel
┌─────────────┐                    ┌──────────────────┐
│ TextEditor   │   DocumentListener │ playbook-preview │
│              │──(debounced 300ms)──▶ .html            │
│              │   executeJavaScript │                  │
│              │   "updateYaml(…)"   │ <pages-step-     │
│              │                    │  viewer>          │
│ CaretListener│──────────────────▶  │                  │
│              │   executeJavaScript │  syncLine(N)     │
│              │   "syncCursorLine…" │                  │
│              │                    │                  │
│              │◀──────────────────── │  step-click      │
│  moveCaret() │   JBCefJSQuery     │  → JBCefJSQuery  │
└─────────────┘                    └──────────────────┘
```

## Components

### 1. JCEF Bundle Entry Point

**Package:** `pages-step-viewer`
**File:** `src/jcef.ts`

IIFE bundle built by Vite library mode. Self-registers three `window` APIs consumed by the Kotlin side:

- `window.updateYaml(yaml: string)` — parses YAML, resolves steps via `Walker.resolve`, scans positions via `StepPositionScanner.scan`, updates the `<pages-step-viewer>` component
- `window.syncCursorLine(line: number)` — calls `PagesStepViewer.syncLine(line)` to highlight the matching step
- `window.registerClickCallback(queryFn: (line: string) => void)` — wires step-click events to the provided `JBCefJSQuery` callback, resolving address→line on the JS side via `StepPositionScanner.findByAddress` before calling back

Inlines Lit, yaml-core (Walker, StepPositionScanner), and step-viewer components. No external dependencies at runtime.

**Build:** New `build:jcef` script in package.json using Vite library mode:
- Entry: `src/jcef.ts`
- Format: IIFE
- Output: `dist/jcef-bundle.js`
- Target: es2022 (JCEF Chromium supports modern JS)

### 2. Preview HTML Host

**File:** `plugins/intellij/src/main/resources/preview/playbook-preview.html`

Minimal HTML page loaded by JCEF:

```html
<!DOCTYPE html>
<html>
<head>
  <style>
    body { margin: 0; background: var(--jb-background, #1e1e1e); }
    pages-step-viewer { display: block; padding: 16px; overflow-y: auto; height: 100vh; }
  </style>
</head>
<body>
  <pages-step-viewer></pages-step-viewer>
  <script src="jcef-bundle.js"></script>
</body>
</html>
```

The bundle and HTML are co-located in `resources/preview/` so the relative `src` path resolves without configuration.

### 3. PlaybookEditorProvider.kt

**File:** `plugins/intellij/src/main/kotlin/io/casehub/intellij/playbook/PlaybookEditorProvider.kt`

- Implements `FileEditorProvider`
- `accept(project, file)` — returns `true` when filename ends with `.playbook.yaml`
- `createEditor(project, file)` — creates a `TextEditorWithPreview` combining IntelliJ's standard `TextEditor` with `PlaybookPreviewPanel`
- Default layout: side-by-side (editor left, preview right)
- JCEF is a hard requirement — if unavailable, throws `IllegalStateException` with a clear message

### 4. PlaybookPreviewPanel.kt

**File:** `plugins/intellij/src/main/kotlin/io/casehub/intellij/playbook/PlaybookPreviewPanel.kt`

Wraps a `JBCefBrowser` that loads `playbook-preview.html` from plugin resources.

**Editor → preview sync:**

- `DocumentListener` on the editor's `Document`, debounced at 300ms via `Alarm`
- On change: `browser.executeJavaScript("window.updateYaml(${jsonEscape(yaml)})")` 
- `CaretListener` on the editor: `browser.executeJavaScript("window.syncCursorLine(${logicalLine})")`

**Preview → editor sync:**

- `JBCefJSQuery` registered at panel creation
- JS side calls `queryFn(address)` on step click
- Kotlin handler receives line number as a string, parses to int, calls `editor.getCaretModel().moveToLogicalPosition(LogicalPosition(line, 0))` on the EDT via `ApplicationManager.getApplication().invokeLater`

**Lifecycle:**

- Disposes `JBCefBrowser`, `JBCefJSQuery`, `DocumentListener`, `CaretListener`, and `Alarm` on panel close
- Initial content pushed to JCEF after browser finishes loading (`CefLoadHandler.onLoadEnd`)

## Build Integration

Extends the existing Gradle pattern that copies `server-node.bundle.cjs`:

1. `pages-step-viewer` package.json gains `"build:jcef": "vite build --config vite.jcef.config.ts"`
2. New `vite.jcef.config.ts` — library mode, IIFE format, single output file
3. Gradle `copyPreviewBundle` task copies `../../packages/pages-step-viewer/dist/jcef-bundle.js` into `build/resources/main/preview/`
4. `processResources` depends on both `copyServerBundle` and `copyPreviewBundle`
5. `playbook-preview.html` is a static resource in `src/main/resources/preview/`

## plugin.xml Registration

```xml
<extensions defaultExtensionNs="com.intellij">
    <fileEditorProvider
        implementation="io.casehub.intellij.playbook.PlaybookEditorProvider"/>
</extensions>
```

No additional dependency declarations needed — JCEF is bundled in IntelliJ 2024.2+, and `FileEditorProvider` is in `com.intellij.modules.platform` (already declared).

## Error Handling

| Scenario | Behavior |
|---|---|
| JCEF not available | `IllegalStateException` at editor creation — hard requirement |
| YAML parse error | Step-viewer's existing error banner renders in preview panel |
| Bundle not found in resources | `IllegalStateException` at panel creation |
| Empty file | Step-viewer shows "Enter playbook YAML to see the visualization" |

## Testing Strategy

**Unit-testable (Kotlin):**
- `PlaybookEditorProvider.accept()` — correct file pattern matching

**Integration-testable (JS, Vitest):**
- `jcef.ts` adapter: `window.updateYaml(yaml)` creates/updates the step-viewer and parses correctly
- `window.syncCursorLine(line)` highlights the right step
- Step click dispatches the callback with correct address

**Manual verification (IntelliJ):**
- Open `.playbook.yaml` → split editor with text + preview
- Type YAML → live preview update (~300ms debounce)
- Click cursor in step → preview highlights step
- Click step in preview → editor caret moves to step line
- Invalid YAML → error banner, editor unaffected
- Close and reopen → state restored

## References

- `docs/specs/wip-helpdesk-form-pages/2026-11-19-playbook-split-view-design.md` — parent spec (Layer 5)
- `packages/pages-step-viewer/src/playbook-split-view.ts` — web split-view (sync pattern reference)
- `packages/pages-step-viewer/src/pages-step-viewer.ts` — viewer component with `syncLine()` and `setActiveStep()`
- `packages/yaml-core/src/annotation/step-position-scanner.ts` — hierarchical address scanner
- `plugins/intellij/build.gradle.kts` — existing bundle copy pattern
- `plugins/intellij/src/main/resources/META-INF/plugin.xml` — current plugin registration
- IntelliJ `TextEditorWithPreview` API — standard split editor pattern
- IntelliJ `JBCefBrowser` / `JBCefJSQuery` API — JCEF communication
