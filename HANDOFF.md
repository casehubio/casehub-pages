# HANDOFF — casehub-pages

## Last Session

Landed #797 — provider-scoped token forwarding. `DataProviderConfig.serverQuery` gains `providerTokens?: Record<string, () => string | null>`; `ServerQueryClient` injects `X-Provider-Token-{Provider}` headers; resolver threads the config through. `SessionBridge.providerTokenFn(provider)` fetches from `/api/connections/access-token/{provider}` on demand, caches in-memory, deduplicates concurrent fetches via an in-flight set, and guards against stale writes post-`clearSession()` (the guard was caught in code review — without it, a prior session's Google token could survive into a fresh session).

## Immediate Next Step

Start #804 — `SessionBridge.attemptRefresh` retry with backoff. Currently a single attempt that clears the session on any failure, including transient network errors.

## Cross-Module

- `SessionBridge` refresh (`/api/sessions/refresh`) pending platform#1096. Retry logic (#804) is low value until the endpoint exists.
- Provider token endpoint (`/api/connections/access-token/{provider}`) pending platform#1101. `providerTokenFn` is wired but will return null until the endpoint ships.

## References

- `packages/pages-auth/src/session/session-bridge.ts` — providerTokenFn, providerCache, providerFetchInFlight
- `packages/pages-data/src/dataset/external/types.ts` — DataProviderConfig.serverQuery.providerTokens
- `packages/pages-data/src/dataset/external/providers/server-query.ts` — X-Provider-Token header injection
- `docs/specs/issue-797-provider-scoped-token-forwardi/2026-12-13-provider-scoped-token-forwarding-design.md`
