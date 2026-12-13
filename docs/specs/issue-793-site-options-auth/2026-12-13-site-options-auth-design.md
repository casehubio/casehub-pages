# Design: SiteOptions.auth and Declarative Auth Gating

**Issue:** casehubio/casehub-pages#793
**Branch:** issue-793-site-options-auth
**Date:** 2026-12-13

## Problem

Auth is entirely imperative today. App builders configure `AuthController` and `SessionBridge` manually in JavaScript. For the YAML-driven runtime, auth should be declarative: configure `SiteOptions.auth` and the runtime handles session wiring and optional page-level gating automatically.

## Scope

1. `SiteOptions.auth` — auto-create `SessionBridge`, wire `tokenFn` into data providers, handle site-level `loginRedirect`.
2. Per-page YAML auth gating — `auth.required: true` on a page blocks rendering until a session exists.

## Design

### AuthConfig

New type in `packages/pages-runtime/src/auth.ts`:

```typescript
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
```

`AuthConfig` is intentionally narrow — only `SessionBridge`-relevant fields. `providers` and `passkeyEnabled` are `AuthController`/UI concerns and do not belong here.

### SiteOptions change

```typescript
// packages/pages-runtime/src/site.ts
export interface SiteOptions {
  // ... existing fields ...
  readonly devAuth?: DevAuthConfig;   // existing — dev/test only
  readonly auth?: AuthConfig;          // new — production
}
```

If both `auth` and `devAuth` are set, `auth` wins. `devAuth` is ignored.

### Runtime wiring in `loadSite()`

Alongside the existing `devAuth` path:

```typescript
const bridge = options.auth
  ? new SessionBridge({ baseUrl: options.auth.baseUrl, storage: options.auth.storage })
  : undefined;

const tokenFn: (() => string | null | undefined) | undefined =
  bridge?.tokenFn
  ?? (options.devAuth ? () => createDevAuthTokenFn()() ?? undefined : undefined);
```

`tokenFn` is wired into:
- `PageApiClient` constructor (line ~221)
- `providerConfig.serverQuery.tokenFn` (line ~296)
- `providerConfig.serverRelay.tokenFn` (line ~302)

This is the same wiring path as `devAuth` today; no new wiring mechanism is needed.

**Lifecycle:** `bridge.destroy()` is called in `LiveSite.dispose()` to remove the `SessionBridge` document event listeners.

### Session gate helper

```typescript
// packages/pages-runtime/src/auth.ts
export function resolveLoginPath(
  page: Component,
  authConfig: AuthConfig | undefined,
): string | null {
  const gate = isPageAuthGate(page.props?.auth) ? page.props.auth : null;
  if (!gate?.required) return null;
  return (gate.loginPage ?? authConfig?.loginRedirect) ?? null;
}
```

Returns the login path to navigate to, or `null` if no gating applies.

### Initial load gate

After `computeCurrentPage()` resolves the initial page, before mounting:

```typescript
if (bridge) {
  const loginPath = resolveLoginPath(currentPage, options.auth);
  if (loginPath && !bridge.tokenFn()) {
    site.navigate(loginPath);
  }
}
```

`SessionBridge` already restores a stored session in its constructor, so `tokenFn()` reflects the real session state at this point.

### Navigation gate

In the `navigateTo` inner function, before `walkNavigate`:

```typescript
if (bridge && options.auth) {
  const targetPage = pageIndex.get(segments.at(-1) ?? '');
  if (targetPage) {
    const loginPath = resolveLoginPath(targetPage, options.auth);
    if (loginPath && !bridge.tokenFn()) {
      walkNavigate(root, loginPath.split('/').filter(Boolean), target, lazyPageResolutions);
      return;
    }
  }
}
```

If no session and the target page is gated, navigates to the login path instead.

### YAML page format

No parser changes needed. The YAML `auth:` block on a page falls through the existing props catch-all:

```yaml
pages:
  - name: dashboard
    auth:
      required: true
      loginPage: /login
  - name: login
    # no auth block — always accessible
```

The runtime reads `page.props?.auth` via `isPageAuthGate()`. Mistyped or missing `auth` blocks are silently ignored (no gating applied).

## Files Changed

| File | Change |
|------|--------|
| `packages/pages-runtime/src/auth.ts` | New — `AuthConfig`, `PageAuthGate`, `isPageAuthGate`, `resolveLoginPath` |
| `packages/pages-runtime/src/auth.test.ts` | New — unit tests for `resolveLoginPath` and `isPageAuthGate` |
| `packages/pages-runtime/src/site.ts` | Add `auth?` to `SiteOptions`; bridge creation + wiring; initial + navigation gates; `dispose()` cleanup |
| `packages/pages-runtime/src/site.test.ts` | Integration tests: auth wiring, initial gate, navigation gate |

## Constraints and Trade-offs

- **`AuthController` not auto-created:** App builders who want automated auth UI wiring (providers list, connection management) still create and attach `AuthController` to their login/connection components imperatively. This is correct separation — the runtime owns token passing; components own UI state.
- **No static typing for YAML `auth` blocks:** `props` is `Record<string, unknown>`; mistyped YAML auth blocks silently do nothing. Acceptable for a pre-release API.
- **Gate is re-evaluated on each navigation:** `tokenFn()` is called inline; no session caching at the gate. This means a session that expires mid-session will gate the next navigation. Correct behavior.
- **Login page itself must not be gated:** If `loginPage: /login` is set and the `/login` page also has `auth.required: true`, the runtime would redirect to itself. App builders must not gate the login page.

## References

- `packages/pages-runtime/src/site.ts:129-153` — `LiveSite` interface and `SiteOptions`
- `packages/pages-runtime/src/site.ts:217-221` — existing `devAuth` tokenFn wiring
- `packages/pages-runtime/src/site.ts:294-308` — providerConfig tokenFn wiring
- `packages/pages-runtime/src/site.ts:477` — `walkNavigate` call in `navigateTo`
- `packages/pages-runtime/src/dev-auth.ts` — `DevAuthConfig`, `createDevAuthTokenFn`
- `packages/pages-auth/src/session/session-bridge.ts` — `SessionBridge`, `SessionBridgeOptions`, `tokenFn`, `destroy()`
- `packages/pages-auth/src/controllers/auth-controller.ts` — `AuthController` (not created by runtime)
- `packages/pages-ui/src/model/page-types.ts:37-42` — `Site` and `Component` model
- `docs/specs/issue-793-site-options-auth/decisions.md` — D1, D2
