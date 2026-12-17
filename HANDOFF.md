# HANDOFF — casehub-pages

## Last Session

Branch `issue-816-verify-apple-oauth-token-refresh` (stacked on `issue-829-unified-credential-dashboard`) — #829 **DONE**, #816 **DONE**, both awaiting landing.

**#829 — unified credential dashboard (L/Med) — DONE:**
- `ProviderCredential` tagged union (`oauth | generated`) with `ProviderRow` grouping
- `AuthController.buildProviderRows()` merges OAuth connections + static credentials
- `credential-row` refactored with `entry` prop for tagged union rendering
- `provider-status-row` gains unified mode with inline two-step add panel (OAuth / Paste form)
- New `pages-credential-management` page-level component
- New `pages-provider-admin` admin configuration component
- Old components deleted: connection-management, credential-vault, credential-paste, static-credential-row
- `identity-profile` trimmed to identity + passkeys
- `providerKey` → `providerId` rename (closes #823)
- Code review caught: createdSecret property mismatch (silent data loss), dead rotate/revoke handlers in unified mode, paste form emitting empty data — all fixed
- 219 tests pass

**#816 — Apple OAuth token refresh verification — DONE:**
- Added mocked test verifying `refreshToken` propagation through OAuth callback
- Pages-side refresh is provider-agnostic; no pages-side issues found
- Live verification (points 1-3 of issue) requires Apple Developer credentials + running server

## Immediate Next

**#817 — expose Discord OAuth in pages** — blocked on platform#1099. Next actionable item depends on blocker resolution.

## Queue

- #817 — Discord OAuth (blocked on platform#1099)
- #818 — HashiCorp Vault (blocked on platform#881)
- #819 — browser-direct credential injection
- #822 — Playwright port probe fix
- #828 — server-query credential resolution

## References

- `packages/pages-auth/src/pages/credential-management.ts` — unified credential view
- `packages/pages-auth/src/pages/provider-admin.ts` — admin config panel
- `packages/pages-auth/src/controllers/auth-controller.ts` — buildProviderRows() merge logic
- `packages/pages-auth/src/types/provider-credential.ts` — ProviderCredential tagged union
- `packages/pages-auth/src/primitives/provider-status-row.ts` — unified mode + inline add panel
- `packages/pages-auth/src/primitives/credential-row.ts` — entry prop + resolveGenerated()
- `docs/specs/issue-829-unified-credential-dashboard/` — design spec
- `examples/server/src/main/java/io/casehub/pages/examples/` — all auth adapters
- platform#1173 — providerKey in /credentials/list (prerequisite for paste variant)
- platform#1174 — admin-only endpoint for provider OAuth configuration
