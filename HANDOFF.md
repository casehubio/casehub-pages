# HANDOFF — casehub-pages

## Last Session

Completed #813 (research: agent credential resolution) and #814 (auth-controller integration) on branch `issue-813-research-agent-credential-reso`.

**Research finding:** For server-query and server-relay paths, the backend already holds the user's session JWT and vault access — having the browser pre-fetch provider tokens and forward them is wrong-layering. The `providerTokens` mechanism in `DataProviderConfig.serverQuery` is deprecated (annotation only; removal gates on a platform server-query enhancement). Browser-direct calls (CORS) are the one path that genuinely needs frontend credential injection — queued as #819.

**Auth-controller:** Wired `GET /identity/me` and `GET /credentials/list` into `refresh()` (identity/static creds failures are silent). Added four static credential topic handlers (create, rotate, revoke, paste) following the passkey handler pattern. Removed the stale `completeOAuth` 4xx fallback (platform#1096 is closed). `SessionBridge.fetchProviderToken` now calls `/api/credentials/resolve/{provider}` (OAuth + static, same API surface). 233/233 tests passing.

## Immediate Next Step

`work continue` → picks up #814. Work is already on this branch; the next session should close #814 via `work end` once the branch lands.

**Platform issue to file:** server-query endpoint should resolve credentials internally using the user's session JWT, so queries against registered external data sources work without any frontend credential forwarding. File against platform repo before closing #814.

## Cross-Module

- platform#1099 (Discord OAuth) — blocks #817 (expose Discord in pages)
- platform#881 (HashiCorp Vault) — blocks #818 (Vault credentials in credential UI)

## References

- `packages/pages-auth/src/controllers/auth-controller.ts` — CRUD handlers, refresh(), completeOAuth
- `packages/pages-auth/src/session/session-bridge.ts` — fetchProviderToken → resolve endpoint
- `docs/specs/issue-813-research-agent-credential-reso/2026-12-13-agent-credential-resolution-research.md` — research spec
- `plans/2026-12-13-auth-controller-integration.md` — implementation plan
- `docs/blog/2026-12-13-mdp12-who-should-fetch-the-credential.md` — diary
- `.notes/.plan` — full queue (#814–#819 remaining)
