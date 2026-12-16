# HANDOFF — casehub-pages

## Last Session

Branch `issue-815-feat-verify-slack-oauth-end-to` — #815 (Slack OAuth end-to-end) **DONE**, #829 (unified credential dashboard) **filed and queued next**.

**#815 — complete:**
- JAX-RS auth adapters: `AuthnProducer`, `AuthnService`, `SocialAuthResource`, `ConnectionResource`, `CredentialResource`, `IdentityResource`, `SessionResource`, `WebAuthnResource`
- CorsFilter: ServerRequestFilter for OPTIONS preflight + ServerResponseFilter + ExceptionMappers
- All 4 OAuth providers verified end-to-end: Slack, GitHub, Discord, Google
- Connect/Disconnect cycle works in browser (Playwright verified)
- Dynamic provider configuration via `POST /connections/configure/{provider}`
- Credentials persist to `~/.casehub/oauth-providers.json` (platform `FileProviderConfigStore`)
- Inline setup UI with per-provider instructions, credential entry, show/hide, copy buttons
- Auto-discovery of all providers from classpath JSON definitions
- 35 Java tests, 237 TS tests pass
- Platform workarounds (SlackOAuthProvider, SlackOAuthHttpClient) replaced with platform SPI

**Platform issues filed and landed:**
- platform#1159 — ProviderConfigStore SPI (closed)
- platform#1160 — Mock OAuth provider (closed)
- platform#1161 — Slack v2 fix: scopeParameterName + tokenMapping (closed)
- platform#1162 — Epic: OAuth provider management (closed)
- platform#1172 — GitHub email resolution fix (closed)

**Key design insight (from this session):**
- Admin (client ID/secret setup) and User (Connect/Disconnect) are distinct roles
- Current UI conflates them — the Configure panel with client IDs is admin tooling in a user-facing component
- #829 addresses this: unified credential dashboard with separated admin/user views

## Immediate Next

**#829 — unified credential dashboard (L/Med)** — merge Connection Management and Credential Management into one view:
- User view: Connect / Disconnect / Paste. No client IDs or secrets.
- Admin view: provider registration, credentials, redirect URIs (separate panel)
- One "Add" flow with method selector: OAuth or Paste
- Critical for connectors — when a connector says "connect to Google Docs," the user just authorizes

## Queue

- #829 — unified credential dashboard (L/Med) ← next
- #816 — Apple OAuth token refresh
- #817 — Discord OAuth (blocked on platform#1099)
- #818 — HashiCorp Vault (blocked on platform#881)
- #819 — browser-direct credential injection
- #822 — Playwright port probe fix
- #828 — server-query credential resolution

## References

- `examples/server/src/main/java/io/casehub/pages/examples/` — all auth adapters
- `packages/pages-auth/src/primitives/provider-status-row.ts` — Configure/Connect UI
- `packages/pages-auth/src/pages/credential-vault.ts` — staticCredentials bridge
- `examples/samples/Server/Connection Management.page.yaml` — live OAuth fixture
- `examples/samples/Server/Credential Management.page.yaml` — live credential fixture
- `~/.casehub/oauth-providers.json` — persisted provider credentials
- platform#1162 — OAuth provider management epic
