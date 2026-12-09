# Migrate Auth UI from Mosaic to Pages

**Issue:** casehubio/casehub-pages#790
**Date:** 2026-12-09
**Branch:** issue-790-migrate-auth-ui

## Problem

The auth UI components (OAuth buttons, passkey enrollment, login page, provider brand registry) live in `casehub-mosaic` as `connection-manager` and `login-page` packages (Alpha maturity). These are infrastructure — every CaseHub app needs "sign in with Google" regardless of domain. This creates a dependency direction problem: connectors needs auth UI for the MCP server connection homepage (mosaic#328), but mosaic sits downstream of connectors.

## Solution

Move all auth UI from mosaic to a new `@casehubio/pages-auth` package in pages. These are composable UI primitives — a branded button, a popup flow controller, a scope list — not auth domain logic. The host application decides which providers, what scopes, how to store credentials. Pages provides the building blocks.

## Package

**`@casehubio/pages-auth`** at `packages/pages-auth/`

Dependencies:
- `lit ^3.0.0`
- `@casehubio/pages-primitives`
- `@casehubio/pages-data` (for `emitPagesEvent`)

No dependency on `pages-runtime`, `pages-ui`, or any backend.

## Internal Structure

```
packages/pages-auth/
  src/
    types/
      connection.ts        # ServiceConnection, ServiceConnectionStatus, ConsentRequest
      credential.ts        # WebAuthnCredential, AuthenticatorTransport
      brand.ts             # ProviderBrand
    controllers/
      oauth-flow-controller.ts    # OAuthFlowController, OAuthFlowOptions, OAuthFlowResult
      provider-brand-registry.ts  # ProviderBrandRegistry, defaultBrandRegistry
    primitives/
      connect-button.ts           # <pages-connect-button>
      provider-status-row.ts      # <pages-provider-status-row>
      scope-list.ts               # <pages-scope-list>
      passkey-row.ts              # <pages-passkey-row>
      passkey-register-button.ts  # <pages-passkey-register>
      passkey-authenticate-button.ts  # <pages-passkey-authenticate>
    pages/
      connection-management.ts    # <pages-connection-management>
      login-page.ts               # <pages-login-page>
    topics.ts                     # AuthTopics
    index.ts                      # barrel export
  test/
    # mirrors src/ structure
  package.json
  tsconfig.json
  vite.config.ts
  gallery.html                   # standalone dev gallery
```

Three-layer architecture mirrored from mosaic:
- **Types** — data contracts between UI and host app
- **Controllers** — non-visual logic (OAuth popup flow, brand registry)
- **Primitives** — individual composable web components
- **Pages** — higher-level compositions of primitives

Each layer is individually importable from the barrel export. App builders pick the pieces they need.

## Component Migration Mapping

| Mosaic Tag | Pages Tag | Class |
|------------|-----------|-------|
| `<mosaic-connect-button>` | `<pages-connect-button>` | `PagesConnectButton` |
| `<mosaic-provider-status-row>` | `<pages-provider-status-row>` | `PagesProviderStatusRow` |
| `<mosaic-scope-list>` | `<pages-scope-list>` | `PagesScopeList` |
| `<mosaic-passkey-register>` | `<pages-passkey-register>` | `PagesPasskeyRegister` |
| `<mosaic-passkey-authenticate>` | `<pages-passkey-authenticate>` | `PagesPasskeyAuthenticate` |
| `<mosaic-passkey-row>` | `<pages-passkey-row>` | `PagesPasskeyRow` |
| `<mosaic-connection-management>` | `<pages-connection-management>` | `PagesConnectionManagement` |
| `<mosaic-login-page>` | `<pages-login-page>` | `PagesLoginPage` |

Non-visual classes keep their names: `OAuthFlowController`, `ProviderBrandRegistry`.

## Types

Migrated from `mosaic-core`, co-located in `pages-auth/src/types/`:

**`connection.ts`:**
- `ServiceConnectionStatus` = `'CONNECTED' | 'PARTIAL' | 'DISCONNECTED'`
- `ServiceConnection` — `{ provider, status, grantedScopes, missingScopes, connectedAt }`
- `ConsentRequest` — `{ authorizationUrl, provider, requestedScopes, state }`

**`credential.ts`:**
- `AuthenticatorTransport` = `'usb' | 'ble' | 'nfc' | 'internal' | 'hybrid'`
- `WebAuthnCredential` — `{ credentialId, displayName, transports, discoverable, createdAt, lastUsedAt }`

**`brand.ts`:**
- `ProviderBrand` — `{ providerId, displayName, icon, brandColor }`

These mirror the platform DTOs (`ServiceConnection`, `WebAuthnCredential`, etc.) but are TypeScript interfaces for the UI layer — not generated from platform, just structurally compatible.

## Communication Pattern

Preserved from mosaic — pure-view pattern:
- **Data in:** Lit reactive properties
- **Actions out:** `emitPagesEvent` with topic constants from `AuthTopics`

`AuthTopics` (renamed from `ConnectionManagerTopics`):
- OAuth: `auth.connect`, `auth.disconnect`, `auth.consent`, `auth.oauth-complete`, `auth.oauth-error`
- Passkey: `auth.passkey-register-request`, `auth.passkey-registered`, `auth.passkey-register-error`, `auth.passkey-authenticate-request`, `auth.passkey-authenticated`, `auth.passkey-authenticate-error`, `auth.passkey-revoke`

No fetch logic inside the components. The host app wires platform REST endpoints to component properties and handles events.

## Provider Brand Registry

5 built-in providers in `defaultBrandRegistry`:
- **Google** — icon + `#4285F4`
- **GitHub** — icon + `#24292e`
- **Slack** — icon + `#4A154B`
- **Discord** — icon + `#5865F2`
- **Apple** — added during migration (per Apple trademark guidelines: no bundled Apple logo, but brand entry with display name and color; apps use Apple's JS SDK or register their own icon)

Extensible via `register()` for custom providers.

## Gallery and Examples

### Pages Gallery (primary)

Add gallery samples to `examples/samples/Custom Components/`:

1. **Login Page.page.yaml** + **Login Page.ts** — demonstrates `<pages-login-page>` with multiple variants:
   - All providers + passkey
   - Subset of providers without passkey
   - Single provider + passkey

2. **Connection Management.page.yaml** + **Connection Management.ts** — demonstrates `<pages-connection-management>` with:
   - Mixed connection statuses (connected, partial, disconnected)
   - Multiple passkey credentials with different transports

3. Register in `casehub-entry.ts`:
   ```typescript
   import "@casehubio/pages-auth";
   ```

4. Add tags in `generate-samples.js` `SAMPLE_TAGS` map.

### Per-Package Gallery (secondary)

`packages/pages-auth/gallery.html` — standalone dev gallery with all primitives and composed pages, similar to `pages-step-viewer/gallery.html`. Served via Vite for isolated development.

### Mosaic Examples Removal

The mosaic examples app pages (`login-page-page.ts`, `connection-manager-page.ts`) and standalone `demo.html` files are deleted as part of the mosaic cleanup.

## Dev-Auth Relationship

`pages-auth` coexists with the existing `dev-auth-gate` in `pages-ui`. They serve different purposes:
- `dev-auth-gate` — dev/test convenience, mints fake JWTs locally
- `pages-auth` — production auth UI, drives real OAuth/passkey flows against platform

No integration between them in this issue. Unification is a future concern.

## Cross-Repo Coordination

### In pages (this issue)
1. Create `packages/pages-auth/` with all components, types, controllers
2. Add gallery samples and per-package gallery
3. Wire into workspace (package.json, tsconfig references)
4. Full test suite migrated from mosaic

### In mosaic (separate commits, same issue)
1. Delete `components/connection-manager/` package
2. Delete `components/login-page/` package
3. Remove auth types from `mosaic-core` (if no other consumers)
4. Remove examples app pages (`login-page-page.ts`, `connection-manager-page.ts`)
5. Remove from examples `main.ts` `PAGE_MODULES` and shell navigation
6. Update consumer guide — remove connection-manager and login-page entries
7. Update contributor guide — remove three-layer architecture reference for auth
8. Update workspace package.json and yarn.lock

## Testing

All existing tests from mosaic (~700 lines) are migrated. Test structure mirrors source:
- Primitives: DOM rendering, property binding, event emission
- Controllers: OAuth popup flow, brand registry lookup
- Pages: composition, property forwarding

Tests use the same test infrastructure as other pages packages (vitest + jsdom or similar).

## References

- casehubio/casehub-pages#790 — this issue
- casehubio/casehub-mosaic#328 — MCP server auth management (unblocked by this migration)
- casehubio/casehub-mosaic#353 — dependency direction problem
- mosaic `components/connection-manager/` — source components
- mosaic `components/login-page/` — source login page
- mosaic `packages/mosaic-core/src/types/` — source types
- mosaic `docs/blog/2026-11-19-mdp01-the-login-button-is-not-a-component.md` — decomposition rationale
- platform `platform-api/src/main/java/io/casehub/platform/api/authn/` — backend SPIs
- platform REST endpoints: `/api/social-auth/*`, `/api/webauthn/*`, `/api/connections/*`
- pages `examples/samples/Custom Components/` — gallery target
- pages `docs/protocols/casehub/gallery-renders-from-yaml-only.md` — gallery protocol
