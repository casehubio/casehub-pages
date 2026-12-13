# Decisions — issue-793-site-options-auth

## D1: What the runtime auto-creates for production auth

**Choice:** SessionBridge only — runtime creates `SessionBridge` from `auth` config to obtain `tokenFn`. `AuthController` is not created by the runtime.
**Alternatives:**
- SessionBridge + AuthController auto-wired — runtime also creates `AuthController` and scans DOM to attach it to auth UI elements. More turnkey but couples runtime to specific element names and requires DOM scanning with lifecycle complexity.
**Rationale:** The runtime needs `tokenFn` for data providers. `SessionBridge` provides exactly that. `AuthController` is a UI manager that needs an attached DOM element to function; that's the responsibility of the auth UI components in the page tree, not the runtime.
**Trade-offs:** App builders who want fully automated auth UI wiring still need to imperatively create and attach `AuthController` to their login/connection-management components.
**Sources:** `packages/pages-auth/src/session/session-bridge.ts`, `packages/pages-auth/src/controllers/auth-controller.ts`, `packages/pages-runtime/src/site.ts:217-221`
**Exploration:** quick
**Status:** captured

## D2: How per-page auth gate flows through the model

**Choice:** Read from `props` at runtime — runtime reads `page.props?.auth` as `{ required?: boolean; loginPage?: string }` via a type guard. No model changes to `Component`.
**Alternatives:**
- First-class `auth` field on `Component` — adds `auth?: PageAuthGate` to the `Component` interface in `pages-ui`, requiring a cross-package model change and affecting all consumers.
**Rationale:** `props` is the established catch-all for page-level config. The runtime is the only consumer that interprets `auth`, so there's no benefit to broadening the type surface. No parser changes needed — YAML `auth:` falls through the existing props path.
**Trade-offs:** No static type safety at the YAML authoring level; mistyped `auth` blocks silently do nothing.
**Sources:** `packages/pages-ui/src/model/page-types.ts:37-42`, `packages/pages-runtime/src/site.ts:477`
**Exploration:** quick
**Status:** captured
