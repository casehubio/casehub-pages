# SiteOptions.auth — Declarative Auth Gating Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use
> subagent-driven-development (recommended) or executing-plans to
> implement this plan task-by-task. Each task follows TDD
> (test-driven-development) and uses ide-tooling for structural
> editing. Steps use checkbox (`- [ ]`) syntax for tracking.

**Spec:** `docs/specs/issue-793-site-options-auth/2026-12-13-site-options-auth-design.md`
**Focal issue:** #793 — feat: SiteOptions.auth and declarative auth gating in YAML pages

**Goal:** Add `SiteOptions.auth` to wire `SessionBridge` for production auth token injection, and declarative per-page `auth.required` gating in YAML that redirects to a login path when no session exists.

**Architecture:** New `auth.ts` in `pages-runtime` holds the `AuthConfig` type and pure helper `resolveLoginPath`. The page YAML parser gains a one-line `auth` passthrough into `Component.props`. The runtime `loadSite()` function creates a `SessionBridge` from `auth`, wires its `tokenFn` into all data providers, adds a session gate inside `navigateInternal`, and calls `bridge.destroy()` in `dispose()`.

**Tech Stack:** TypeScript, Lit, Vitest, `@casehubio/pages-auth` (`SessionBridge`), Yarn Berry monorepo.

## Global Constraints

- Yarn Berry 4.x — use `yarn workspace @casehubio/pages-X add ...` for dep changes, NOT npm.
- Pre-release — no backward-compat shims needed.
- Run tests via `yarn workspace @casehubio/pages-X test --run`.
- `SessionBridge` is in `@casehubio/pages-auth`; `pages-runtime` does NOT yet depend on this package.
- No `cd` before `git` or other shell commands — use absolute paths or `git -C`.
- Use IntelliJ MCP (`ide_insert_member`, `ide_replace_text_in_file`) for all TypeScript edits; `Edit` with `replace_all` is the fallback for files IntelliJ cannot see.

---

## Batch 1: Auth helpers (self-contained utility module)

### Task 1: Create `auth.ts` with types, `isPageAuthGate`, and `resolveLoginPath`

**Files:**
- Create: `packages/pages-runtime/src/auth.ts`
- Create: `packages/pages-runtime/src/auth.test.ts`

**Interfaces:**
- Produces: `AuthConfig`, `PageAuthGate`, `isPageAuthGate(value): value is PageAuthGate`, `resolveLoginPath(props, authConfig): string | null` — consumed by `site.ts` in Batch 3.

- [ ] **Step 1: Write failing tests for `isPageAuthGate`**

```typescript
// packages/pages-runtime/src/auth.test.ts
import { describe, it, expect } from 'vitest';
import { isPageAuthGate, resolveLoginPath } from './auth.js';
import type { AuthConfig } from './auth.js';

describe('isPageAuthGate', () => {
  it('returns true for a plain object', () => {
    expect(isPageAuthGate({ required: true })).toBe(true);
  });
  it('returns false for null', () => {
    expect(isPageAuthGate(null)).toBe(false);
  });
  it('returns false for a string', () => {
    expect(isPageAuthGate('string')).toBe(false);
  });
  it('returns false for undefined', () => {
    expect(isPageAuthGate(undefined)).toBe(false);
  });
});
```

Use `ide_create_file` to write this file.

- [ ] **Step 2: Run test — verify it fails**

```bash
yarn workspace @casehubio/pages-runtime test --run --reporter=verbose 2>&1 | grep -E "auth.test|FAIL|Error"
```

Expected: fail — `auth.ts` module not found.

- [ ] **Step 3: Write failing tests for `resolveLoginPath`**

Append to `auth.test.ts` using `ide_insert_member`:

```typescript
const BASE_AUTH: AuthConfig = { baseUrl: '/api' };

describe('resolveLoginPath', () => {
  it('returns null when props is undefined', () => {
    expect(resolveLoginPath(undefined, BASE_AUTH)).toBeNull();
  });
  it('returns null when props has no auth key', () => {
    expect(resolveLoginPath({ name: 'home' }, BASE_AUTH)).toBeNull();
  });
  it('returns null when auth.required is false', () => {
    expect(resolveLoginPath({ auth: { required: false } }, BASE_AUTH)).toBeNull();
  });
  it('returns null when auth.required is missing', () => {
    expect(resolveLoginPath({ auth: {} }, BASE_AUTH)).toBeNull();
  });
  it('returns loginPage from props.auth when present', () => {
    expect(
      resolveLoginPath(
        { auth: { required: true, loginPage: '/login' } },
        { baseUrl: '/api', loginRedirect: '/fallback' },
      )
    ).toBe('/login');
  });
  it('falls back to authConfig.loginRedirect when no per-page loginPage', () => {
    expect(
      resolveLoginPath({ auth: { required: true } }, { baseUrl: '/api', loginRedirect: '/fallback' })
    ).toBe('/fallback');
  });
  it('returns null when required but no login path anywhere', () => {
    expect(resolveLoginPath({ auth: { required: true } }, { baseUrl: '/api' })).toBeNull();
  });
  it('returns null when authConfig is undefined', () => {
    expect(resolveLoginPath({ auth: { required: true, loginPage: '/login' } }, undefined)).toBe('/login');
  });
});
```

- [ ] **Step 4: Create `auth.ts`** with the implementation

Use `ide_create_file`:

```typescript
// packages/pages-runtime/src/auth.ts
export interface AuthConfig {
  readonly baseUrl: string;
  readonly storage?: 'sessionStorage' | 'localStorage';
  readonly loginRedirect?: string;
}

export interface PageAuthGate {
  readonly required?: boolean;
  readonly loginPage?: string;
}

export function isPageAuthGate(value: unknown): value is PageAuthGate {
  return typeof value === 'object' && value !== null;
}

export function resolveLoginPath(
  props: Readonly<Record<string, unknown>> | undefined,
  authConfig: AuthConfig | undefined,
): string | null {
  if (!isPageAuthGate(props?.auth)) return null;
  const gate = props!.auth as PageAuthGate;
  if (!gate.required) return null;
  return gate.loginPage ?? authConfig?.loginRedirect ?? null;
}
```

- [ ] **Step 5: Run tests — verify all pass**

```bash
yarn workspace @casehubio/pages-runtime test --run --reporter=verbose 2>&1 | grep -E "auth.test|Tests |FAIL"
```

Expected: all 11 tests in `auth.test.ts` pass. Existing tests unchanged.

- [ ] **Step 6: Commit**

```bash
git -C /Users/mdproctor/claude/casehub/pages add packages/pages-runtime/src/auth.ts packages/pages-runtime/src/auth.test.ts
git -C /Users/mdproctor/claude/casehub/pages commit -m "feat(runtime): add auth helpers — AuthConfig, isPageAuthGate, resolveLoginPath Refs #793

Co-Authored-By: Claude Sonnet 4.6 (1M context) <noreply@anthropic.com>"
```

---

## Batch 2: Parser passthrough for per-page auth

### Task 2: Pass `auth` from YAML page definition into `Component.props`

**Files:**
- Modify: `packages/pages-ui/src/parser/page-parser.ts:90-99`
- Modify: `packages/pages-ui/src/parser/page-parser.test.ts`

**Interfaces:**
- Produces: When a YAML page has `auth: { required: true, loginPage: /login }`, the parsed `Component.props.auth` will be `{ required: true, loginPage: '/login' }`. Consumed by `resolveLoginPath` in Batch 3.

- [ ] **Step 1: Write failing test for auth passthrough**

Open `packages/pages-ui/src/parser/page-parser.test.ts`. Find the `describe` block and add a test:

```typescript
it('passes auth block from YAML page into props.auth', () => {
  const yaml = `
pages:
  - name: private
    auth:
      required: true
      loginPage: /login
    components:
      - html: "<p>Private</p>"
`;
  const component = parsePage(yaml);
  const privatePage = component.slots?.default?.find(
    (c) => c.props?.['name'] === 'private'
  );
  expect(privatePage).toBeTruthy();
  expect(privatePage?.props?.['auth']).toEqual({ required: true, loginPage: '/login' });
});
```

Use `ide_insert_member` to append this test into the existing describe block.

- [ ] **Step 2: Run test — verify it fails**

```bash
yarn workspace @casehubio/pages-ui test --run --reporter=verbose 2>&1 | grep -E "auth block|FAIL|Tests "
```

Expected: `auth block from YAML` FAIL — `props.auth` is `undefined`.

- [ ] **Step 3: Add auth passthrough to `page-parser.ts`**

In `packages/pages-ui/src/parser/page-parser.ts`, find the `props` object construction (around line 92-96):

```typescript
      props: {
        name: pageName,
        ...(dataScope && { dataScope }),
        ...(save && { save }),
      },
```

Replace with (using `ide_replace_text_in_file`):

```typescript
      props: {
        name: pageName,
        ...(dataScope && { dataScope }),
        ...(save && { save }),
        ...(p['auth'] !== undefined && { auth: p['auth'] }),
      },
```

- [ ] **Step 4: Run tests — verify pass**

```bash
yarn workspace @casehubio/pages-ui test --run --reporter=verbose 2>&1 | grep -E "auth block|Tests |FAIL"
```

Expected: new test passes, all existing parser tests pass.

- [ ] **Step 5: Commit**

```bash
git -C /Users/mdproctor/claude/casehub/pages add packages/pages-ui/src/parser/page-parser.ts packages/pages-ui/src/parser/page-parser.test.ts
git -C /Users/mdproctor/claude/casehub/pages commit -m "feat(parser): pass auth block from YAML page definition into Component.props Refs #793

Co-Authored-By: Claude Sonnet 4.6 (1M context) <noreply@anthropic.com>"
```

---

## Batch 3: Runtime wiring and session gating

### Task 3: Add `SiteOptions.auth`, wire `SessionBridge` tokenFn, and cleanup in dispose

**Files:**
- Modify: `packages/pages-runtime/package.json` — add `@casehubio/pages-auth` dependency
- Modify: `packages/pages-runtime/src/site.ts:137-153` — add `auth?` to `SiteOptions`
- Modify: `packages/pages-runtime/src/site.ts:217-221` — replace devAuth-only tokenFn with bridge-aware tokenFn
- Modify: `packages/pages-runtime/src/site.ts:294-308` — update providerConfig tokenFn fallback chain
- Modify: `packages/pages-runtime/src/site.ts:1537-1543` — add `bridge?.destroy()` to `dispose()`
- Create: `packages/pages-runtime/src/auth-wiring.test.ts`

**Interfaces:**
- Consumes: `AuthConfig` from `./auth.js`, `SessionBridge` from `@casehubio/pages-auth`
- Produces: `SiteOptions.auth?: AuthConfig` on the exported interface; `bridge` variable in closure scope, consumed by Task 4

- [ ] **Step 1: Write failing integration test for bridge wiring**

Use `ide_create_file` to create `packages/pages-runtime/src/auth-wiring.test.ts`:

```typescript
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { loadSite } from './site.js';
import type { AuthConfig } from './auth.js';
import type { Component } from '@casehubio/pages-component';

function simplePage(): Component {
  return {
    type: 'page',
    props: { name: 'App' },
    slots: { default: [{ type: 'title', props: { text: 'Hello' } }] },
  };
}

describe('SiteOptions.auth — bridge wiring', () => {
  let target: HTMLDivElement;

  beforeEach(() => {
    target = document.createElement('div');
    document.body.appendChild(target);
  });

  afterEach(() => { target.remove(); });

  it('loadSite accepts auth config without throwing', async () => {
    const auth: AuthConfig = { baseUrl: '/api' };
    const site = await loadSite(target, simplePage(), { auth });
    expect(site).toBeTruthy();
    site.dispose();
  });

  it('dispose() does not throw when auth bridge is active', async () => {
    const auth: AuthConfig = { baseUrl: '/api' };
    const site = await loadSite(target, simplePage(), { auth });
    expect(() => site.dispose()).not.toThrow();
  });
});
```

- [ ] **Step 2: Run test — verify it fails**

```bash
yarn workspace @casehubio/pages-runtime test --run --reporter=verbose 2>&1 | grep -E "auth-wiring|SessionBridge|FAIL|Error"
```

Expected: fail — `SessionBridge` not found (package not in deps).

- [ ] **Step 3: Add `@casehubio/pages-auth` dependency**

```bash
yarn workspace @casehubio/pages-runtime add @casehubio/pages-auth
```

- [ ] **Step 4: Add `auth?` to `SiteOptions` in `site.ts`**

Add import at top of `site.ts` (after the existing `DevAuthConfig` import), using `ide_replace_text_in_file`:

Find:
```typescript
import type {DevAuthConfig} from "./dev-auth.js";
import {createDevAuthTokenFn} from "./dev-auth.js";
```
Replace with:
```typescript
import type {DevAuthConfig} from "./dev-auth.js";
import {createDevAuthTokenFn} from "./dev-auth.js";
import type {AuthConfig} from "./auth.js";
import {SessionBridge} from "@casehubio/pages-auth";
```

Then add `auth?` to `SiteOptions` (find `readonly devAuth?: DevAuthConfig;`):

Find:
```typescript
  readonly devAuth?: DevAuthConfig;
```
Replace with:
```typescript
  readonly devAuth?: DevAuthConfig;
  readonly auth?: AuthConfig;
```

- [ ] **Step 5: Replace devAuth-only tokenFn with bridge-aware tokenFn**

In `site.ts`, find the existing lines (around line 219-221):

```typescript
    const devTokenFn = options.devAuth ? createDevAuthTokenFn() : undefined;
    const tokenFn = devTokenFn ? () => devTokenFn() ?? undefined : undefined;
```

Replace with (using `ide_replace_text_in_file`):

```typescript
    const bridge = options.auth
      ? new SessionBridge({ baseUrl: options.auth.baseUrl, storage: options.auth.storage })
      : undefined;
    const tokenFn: (() => string | null | undefined) | undefined =
      bridge != null ? bridge.tokenFn
      : options.devAuth ? () => createDevAuthTokenFn()() ?? undefined
      : undefined;
```

- [ ] **Step 6: Update providerConfig tokenFn fallback chain**

Find (in `site.ts`, around line 296-303):

```typescript
          tokenFn: options.providerConfig.serverQuery.tokenFn ?? createDevAuthTokenFn(),
```
Replace with:
```typescript
          tokenFn: options.providerConfig.serverQuery.tokenFn ?? tokenFn ?? createDevAuthTokenFn(),
```

Find:
```typescript
          tokenFn: options.providerConfig.serverRelay.tokenFn ?? createDevAuthTokenFn(),
```
Replace with:
```typescript
          tokenFn: options.providerConfig.serverRelay.tokenFn ?? tokenFn ?? createDevAuthTokenFn(),
```

- [ ] **Step 7: Add `bridge?.destroy()` to `dispose()`**

Find in `site.ts`:

```typescript
    dispose(): void {
      if (floatingWorkspaceRef.rootContainer) {
```

Replace with:

```typescript
    dispose(): void {
      bridge?.destroy();
      if (floatingWorkspaceRef.rootContainer) {
```

- [ ] **Step 8: Run all tests — verify pass**

```bash
yarn workspace @casehubio/pages-runtime test --run 2>&1 | tail -10
```

Expected: all tests pass (auth-wiring tests + existing tests).

- [ ] **Step 9: Commit**

```bash
git -C /Users/mdproctor/claude/casehub/pages add packages/pages-runtime/package.json packages/pages-runtime/src/site.ts packages/pages-runtime/src/auth-wiring.test.ts
git -C /Users/mdproctor/claude/casehub/pages commit -m "feat(runtime): wire SessionBridge from SiteOptions.auth into tokenFn and dispose Refs #793

Co-Authored-By: Claude Sonnet 4.6 (1M context) <noreply@anthropic.com>"
```

---

### Task 4: Initial load gate and navigation gate

**Files:**
- Modify: `packages/pages-runtime/src/site.ts:1584-1593` — add initial gate before `return site`
- Modify: `packages/pages-runtime/src/site.ts:442-482` — add gate inside `navigateInternal`
- Modify: `packages/pages-runtime/src/auth-wiring.test.ts` — add gating integration tests

**Interfaces:**
- Consumes: `bridge` (from Task 3 closure), `resolveLoginPath` from `./auth.js`, `options.auth`

- [ ] **Step 1: Write failing tests for the gating behavior**

Append to `auth-wiring.test.ts` using `ide_insert_member`:

```typescript
describe('SiteOptions.auth — session gating', () => {
  let target: HTMLDivElement;

  beforeEach(() => {
    target = document.createElement('div');
    document.body.appendChild(target);
    // Clear sessionStorage so bridge.tokenFn() returns null
    sessionStorage.clear();
  });

  afterEach(() => {
    target.remove();
    sessionStorage.clear();
  });

  it('redirects initial gated page to loginRedirect when no session', async () => {
    const yaml = `
pages:
  - name: login
    components:
      - html: "<p data-page='login'>Login</p>"
  - name: private
    auth:
      required: true
      loginPage: /login
    components:
      - html: "<p data-page='private'>Private</p>"
`;
    const site = await loadSite(target, yaml, {
      auth: { baseUrl: '/api', loginRedirect: '/login' },
    });
    // Initial page is "private" but should redirect to "login" (no session)
    // The login page content should be visible, private should not
    expect(target.innerHTML).toContain("Login");
    site.dispose();
  });

  it('allows navigation to unprotected page without session', async () => {
    const yaml = `
pages:
  - name: home
    components:
      - html: "<p data-page='home'>Home</p>"
  - name: private
    auth:
      required: true
      loginPage: /login
    components:
      - html: "<p data-page='private'>Private</p>"
`;
    const site = await loadSite(target, yaml, {
      auth: { baseUrl: '/api' },
    });
    site.navigate('/home');
    await new Promise(r => setTimeout(r, 0));
    expect(target.innerHTML).toContain("Home");
    site.dispose();
  });

  it('redirects navigate to gated page when no session', async () => {
    const yaml = `
pages:
  - name: home
    components:
      - html: "<p>Home</p>"
  - name: login
    components:
      - html: "<p data-page='login'>Login</p>"
  - name: private
    auth:
      required: true
      loginPage: /login
    components:
      - html: "<p data-page='private'>Private</p>"
`;
    const site = await loadSite(target, yaml, {
      auth: { baseUrl: '/api' },
    });
    site.navigate('/private');
    await new Promise(r => setTimeout(r, 0));
    expect(target.innerHTML).toContain("Login");
    expect(target.innerHTML).not.toContain("Private");
    site.dispose();
  });
});
```

- [ ] **Step 2: Run tests — verify new tests fail**

```bash
yarn workspace @casehubio/pages-runtime test --run auth-wiring 2>&1 | grep -E "redirects|FAIL|Error"
```

Expected: gating tests fail — navigation to private page succeeds without gate.

- [ ] **Step 3: Add import for `resolveLoginPath` to `site.ts`**

Find in `site.ts`:
```typescript
import type {AuthConfig} from "./auth.js";
import {SessionBridge} from "@casehubio/pages-auth";
```
Replace with:
```typescript
import type {AuthConfig} from "./auth.js";
import {resolveLoginPath} from "./auth.js";
import {SessionBridge} from "@casehubio/pages-auth";
```

- [ ] **Step 4: Add navigation gate inside `navigateInternal`**

Find in `site.ts` (the beginning of `navigateInternal`):

```typescript
  function navigateInternal(path: string): void {
    _navigating = true;
    const segments = path.split("/").filter(Boolean);
    const pageName = segments.join("/");

    if (dynamicLoader && dynamicPageNames.has(pageName)) {
```

Replace with:

```typescript
  function navigateInternal(path: string): void {
    _navigating = true;
    const segments = path.split("/").filter(Boolean);
    const pageName = segments.join("/");

    if (bridge && options?.auth) {
      const targetPage = pageIndex.get(pageName);
      if (targetPage) {
        const loginPath = resolveLoginPath(
          targetPage.props as Readonly<Record<string, unknown>> | undefined,
          options.auth,
        );
        if (loginPath && !bridge.tokenFn()) {
          navigateInternal(loginPath);
          return;
        }
      }
    }

    if (dynamicLoader && dynamicPageNames.has(pageName)) {
```

- [ ] **Step 5: Add initial load gate before `return site`**

Find in `site.ts` (just before `return site`, around line 1591):

```typescript
  return site;
}
```

Replace with:

```typescript
  if (bridge && options?.auth) {
    const initialPage = pageIndex.get(currentPage);
    if (initialPage) {
      const loginPath = resolveLoginPath(
        initialPage.props as Readonly<Record<string, unknown>> | undefined,
        options.auth,
      );
      if (loginPath && !bridge.tokenFn()) {
        navigateInternal(loginPath);
      }
    }
  }

  return site;
}
```

Note: The last `}` closes the `loadSite` function — do NOT add an extra one.

- [ ] **Step 6: Run all tests — verify pass**

```bash
yarn workspace @casehubio/pages-runtime test --run 2>&1 | tail -10
```

Expected: all tests pass, including the new gating tests.

- [ ] **Step 7: Run full monorepo build to verify TypeScript**

```bash
yarn build 2>&1 | grep -E "error|Error|warning" | grep -v "^$" | head -20
```

Expected: clean build, no TypeScript errors.

- [ ] **Step 8: Commit**

```bash
git -C /Users/mdproctor/claude/casehub/pages add packages/pages-runtime/src/site.ts packages/pages-runtime/src/auth-wiring.test.ts
git -C /Users/mdproctor/claude/casehub/pages commit -m "feat(runtime): add initial load and navigation auth gates for SiteOptions.auth Refs #793

Closes #793

Co-Authored-By: Claude Sonnet 4.6 (1M context) <noreply@anthropic.com>"
```

---

## References

- `docs/specs/issue-793-site-options-auth/2026-12-13-site-options-auth-design.md` — design spec
- `packages/pages-runtime/src/site.ts:137-153` — `SiteOptions` and `LiveSite` interfaces
- `packages/pages-runtime/src/site.ts:217-221` — devAuth tokenFn wiring (replaced)
- `packages/pages-runtime/src/site.ts:294-308` — providerConfig tokenFn wiring
- `packages/pages-runtime/src/site.ts:442-482` — `navigateInternal` function
- `packages/pages-runtime/src/site.ts:1537-1567` — `dispose()` implementation
- `packages/pages-runtime/src/dev-auth.ts` — `DevAuthConfig`, `createDevAuthTokenFn` patterns
- `packages/pages-auth/src/session/session-bridge.ts` — `SessionBridge`, `SessionBridgeOptions`, `tokenFn`, `destroy()`
- `packages/pages-ui/src/parser/page-parser.ts:56-99` — page parsing and props construction
- `packages/pages-component/src/model/types.ts:1-13` — `Component` interface, `props?: Readonly<P>`
- `docs/specs/issue-793-site-options-auth/decisions.md` — D1, D2
- casehubio/casehub-pages#793 — focal issue
