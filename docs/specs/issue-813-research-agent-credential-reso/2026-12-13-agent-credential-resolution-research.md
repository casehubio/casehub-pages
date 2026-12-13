# Research: Agent Credential Resolution

**Issue:** casehubio/casehub-pages#813  
**Date:** 2026-12-13  
**Status:** Complete — decisions captured, informs #814

---

## Context

Platform#1104 added `GET /api/credentials/resolve/{provider}` — given a provider name, returns
the best available credential for the current user (OAuth token first, then static credential).
The endpoint abstracts both credential stores behind one call.

The question: should the pages data layer use this endpoint to automatically forward credentials
on server queries?

---

## Data Provider Architecture

Pages has three distinct data fetch paths, each with different layering implications:

| Path | Executor | Has user session? | Right injector |
|------|----------|-------------------|----------------|
| `server-query` | Platform backend | Yes (JWT from Authorization header) | Backend |
| `server-relay` | Platform backend (transparent proxy) | Yes | Backend |
| `browser-fetch` | Browser directly | No backend | Frontend |

This distinction is the core of the analysis.

---

## Decision: Server-query and server-relay — no frontend forwarding

For paths where the backend executes the request, **the backend already has the user's session
JWT** passed via `Authorization: Bearer <session>`. The credential vault is a backend service.
The backend can call `/api/credentials/resolve/{provider}` itself — no frontend involvement needed.

The existing `DataProviderConfig.serverQuery.providerTokens` mechanism forwards pre-fetched
provider tokens as `X-Provider-Token-{Provider}` headers. This is wrong layering: it moves
credentials from vault → backend → frontend → backend. The backend never needed the frontend's
help; it had the vault all along.

**Assumption:** The platform data source registry links each registered data source to its
provider (e.g., "GitHub Issues" data source → `github` provider). The server-query endpoint
knows which registered data source a query targets and can look up the provider association.
If this registry linkage doesn't exist, the backend cannot resolve credentials without a
provider hint — in which case D2's `provider` YAML field would need to extend to server-query
datasets as well.

**Action:** File a platform issue for the server-query endpoint to call the resolve endpoint
internally when routing a query to an external provider. This requires no pages changes and
gives the best agent UX: credential stored once in vault → server queries just work, zero YAML
annotation needed.

**`providerTokens` in `DataProviderConfig.serverQuery`:** Add `@deprecated` annotation only.
Do NOT remove the forwarding logic until the platform server-query enhancement is verified
landed. The deprecation gates on that platform issue closing — removing prematurely would
leave a capability gap with no fallback if the platform enhancement is delayed.

---

## Decision: Browser-fetch — `provider` field on ExternalDataSetDef

For browser-fetch (direct CORS-enabled external API calls), there is no backend in the loop.
The browser must inject the credential. This is a less common path but legitimate for external
APIs that support CORS.

Add `provider?: string` to `ExternalDataSetDef`. When present, pages fetches the credential
via `SessionBridge.providerTokenFn(provider)` and injects it as the `Authorization` header
in `BrowserFetchProvider`.

```yaml
# YAML example
datasets:
  - uuid: github-repos
    url: https://api.github.com/repos/myorg/myrepo
    provider: github
```

The page author declares which provider a dataset belongs to. Pages handles credential
retrieval and injection transparently via the vault.

---

## Decision: SessionBridge — switch to resolve endpoint

Change `SessionBridge.fetchProviderToken` from:

```
GET /api/connections/access-token/{provider}
```

to:

```
GET /api/credentials/resolve/{provider}
```

This is a strict improvement: the resolve endpoint returns OAuth tokens (same as before) or
static credentials (new). The `providerTokenFn(provider)` API surface is unchanged — only the
backing HTTP call changes. The platform owns the resolution policy (OAuth-first).

The response shape from the resolve endpoint needs to be verified against the actual
platform#1104 implementation. Expected shape compatible with existing `ProviderToken`:

```typescript
interface ProviderToken {
  accessToken: string;
  expiresAt?: string;  // absent for static credentials
}
```

---

## Decision: Fix static credential caching bug

A related bug in `SessionBridge`: `isExpired('')` returns `true` (empty string fails Date
parsing, catch returns true). Static credentials from the resolve endpoint have no `expiresAt`.
Without fixing this, every call to `providerTokenFn` for a static credential causes a new
fetch and returns null in the meantime.

Fix: treat absent or empty `expiresAt` as valid for a fixed TTL (1 hour). Session clear
flushes the cache, so stale static credentials resolve at the next session boundary.

```typescript
// Before
private isExpired(expiresAt: string): boolean {
  try { return new Date(expiresAt).getTime() <= Date.now(); }
  catch { return true; }  // treats undefined as expired
}

// After
private isExpired(expiresAt: string | undefined): boolean {
  if (!expiresAt) return false;  // no expiry → treat as valid
  try { return new Date(expiresAt).getTime() <= Date.now(); }
  catch { return false; }
}
```

The `providerCache` check and `ProviderToken` interface need updating to allow `expiresAt?`
to be optional.

---

## Impact on #814 (Complete auth-controller integration)

| Item | Scope |
|------|-------|
| `SessionBridge.fetchProviderToken` → resolve endpoint | In scope for #814 |
| Fix `isExpired` caching bug for static credentials | In scope for #814 |
| `ExternalDataSetDef.provider` field + BrowserFetchProvider wiring | In scope for #814 |
| `providerTokens` deprecation annotation | In scope for #814 |
| Platform server-query endpoint credential resolution | Out of scope — platform issue to file |
| `completeOAuth` cleanup | In scope for #814 (pre-existing) |

---

## References

- `packages/pages-auth/src/session/session-bridge.ts:99-132` — `providerTokenFn`, `fetchProviderToken`
- `packages/pages-auth/src/session/session-bridge.ts:245-250` — `isExpired`
- `packages/pages-data/src/dataset/external/types.ts:125-150` — `DataProviderConfig`, `ExternalDataSetDef`
- `packages/pages-data/src/dataset/external/providers/server-query.ts:31-53` — `ServerQueryClient`, `providerTokens` forwarding
- `packages/pages-data/src/dataset/external/providers/browser-fetch.ts` — `BrowserFetchProvider`
- `packages/pages-data/src/dataset/external/providers/server-relay.ts` — `ServerRelayProvider`
- `packages/pages-runtime/src/site.ts:220-320` — `loadSite` auth wiring, `providerConfig.serverQuery.tokenFn`
- casehubio/casehub-pages#797 — provider-scoped token forwarding (source of `providerTokens` mechanism)
- casehubio/casehub-pages#796 — credential vault (source of static credentials)
- casehubio/casehub-pages#814 — implementation target
- platform#1104 — resolve endpoint implementation
