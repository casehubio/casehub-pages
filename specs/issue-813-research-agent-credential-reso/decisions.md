# Decisions — research: agent credential resolution

## D1: Server-query and server-relay paths — no frontend credential forwarding

**Choice:** Backend resolves provider credentials internally using the user's session JWT
**Alternatives:**
- Frontend pre-fetches via resolve endpoint, forwards as `X-Provider-Token-*` — wrong layering; moves credentials vault → backend → frontend → backend
- YAML-declared provider per dataset, frontend forwards explicitly — adds author burden, same layering problem
**Rationale:** The credential vault is a backend service. The backend receives the user's session JWT and can call `/api/credentials/resolve/{provider}` directly. Frontend forwarding is redundant and a security concern (credentials in browser memory).
**Trade-offs:** Requires a platform-side enhancement to the server-query endpoint. Pages cannot ship this unilaterally.
**Sources:** `packages/pages-data/src/dataset/external/providers/server-query.ts` — ServerQueryClient already sends Authorization header; `packages/pages-data/src/dataset/external/types.ts` — DataProviderConfig.serverQuery.providerTokens
**Exploration:** deep-analysis
**Status:** captured

## D2: Browser-fetch path — `provider` field on ExternalDataSetDef

**Choice:** Add `provider?: string` to `ExternalDataSetDef`. When set, pages fetches the credential via the resolve endpoint and injects it as `Authorization`.
**Alternatives:**
- YAML `headers: { Authorization: "Bearer $MY_KEY" }` explicit literal — works but exposes credential value in YAML; not vault-integrated
- No browser-direct credential injection — leaves the path unsupported
**Rationale:** Browser-fetch is the only path with no backend in the loop. Explicit `provider` declaration is correct here — the page author knows they are calling a named external service directly. Vault integration gives zero-credential-in-YAML UX.
**Trade-offs:** Only applies to CORS-enabled external APIs; uncommon for agents. Small YAML surface addition.
**Sources:** `packages/pages-data/src/dataset/external/types.ts` — ExternalDataSetDef; `packages/pages-data/src/dataset/external/providers/browser-fetch.ts`
**Exploration:** quick
**Status:** captured

## D3: SessionBridge.fetchProviderToken — switch to resolve endpoint

**Choice:** Replace `/api/connections/access-token/{provider}` with `/api/credentials/resolve/{provider}`
**Alternatives:**
- Keep existing endpoint, add separate `staticCredentialFn` — adds surface area, doesn't unify
- No change — static credentials remain unresolvable from the frontend
**Rationale:** The resolve endpoint is a strict superset: OAuth-first, then static. Same call covers both credential types. The API surface (`providerTokenFn`) doesn't change — only the backing HTTP call.
**Trade-offs:** Couples SessionBridge to the platform's resolution policy. Acceptable: the platform owns that policy by design.
**Sources:** `packages/pages-auth/src/session/session-bridge.ts:110-132` — fetchProviderToken
**Exploration:** quick
**Status:** captured

## D4: Static credential caching bug — fix alongside D3

**Choice:** Treat absent `expiresAt` as indefinitely valid (long TTL, e.g. 1 hour) rather than immediately expired
**Alternatives:**
- Cache with no TTL (infinite) — risk of serving a rotated static credential
- Keep treating undefined as expired — causes infinite re-fetches for static credentials
**Rationale:** `isExpired('')` currently returns `true` (parse fails → returns true). Static credentials from the resolve endpoint have no `expiresAt`. Without fixing this, every call to `providerTokenFn` for a static credential triggers a fetch and returns null until it completes.
**Trade-offs:** A rotated static credential could be served stale for up to 1 hour. Acceptable — session clear flushes the cache.
**Sources:** `packages/pages-auth/src/session/session-bridge.ts:101-108, 245-250`
**Exploration:** quick
**Status:** captured

## D5: Deprecate `providerTokens` in DataProviderConfig.serverQuery

**Choice:** Add `@deprecated` annotation to `providerTokens` in the type; keep forwarding logic until platform server-query enhancement lands; file tracking issue
**Alternatives:**
- Remove from `ServerQueryClient` immediately — breaks consumers if platform enhancement is delayed
- Keep without deprecation — leaves the wrong-layering pattern undocumented
**Rationale:** D1 depends on a platform enhancement pages doesn't control. Removing the forwarding logic before that lands leaves a capability gap. Deprecate annotation flags the direction without eliminating the fallback.
**Trade-offs:** Leaves a deprecated field in the type longer than ideal. Removal blocked on platform issue close.
**Sources:** `packages/pages-data/src/dataset/external/types.ts:142-146` — serverQuery.providerTokens; `packages/pages-data/src/dataset/external/providers/server-query.ts:36-53`
**Exploration:** quick
**Status:** captured
