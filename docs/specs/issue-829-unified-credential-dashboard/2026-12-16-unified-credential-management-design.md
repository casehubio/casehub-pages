# Unified Credential Management — Design Spec

**Issue:** #829 — feat: unified credential dashboard — merge OAuth connections and static credentials into one view
**Branch:** `issue-829-unified-credential-dashboard`
**Date:** 2026-12-16

## Problem

Connection Management and Credential Management are separate pages with separate component trees, different data shapes, and different primitives — but they represent the same user concern: "what can the platform access on my behalf?" Additionally, admin configuration (OAuth client ID/secret setup) is mixed into the user-facing UI.

## Design

### Type system

A tagged union discriminated by `kind`, preserving the full state machine from each backend source:

```typescript
type ProviderCredential =
  | { kind: 'oauth'; providerId: string; connection: ServiceConnection }
  | { kind: 'paste'; providerId: string; credential: CredentialRecord }
  | { kind: 'generated'; credential: CredentialRecord }
```

- `oauth` — wraps `ServiceConnection` (status: `CONNECTED | PARTIAL | DISCONNECTED`, scopes)
- `paste` — wraps `CredentialRecord` for user-pasted keys (has providerKey from paste request)
- `generated` — wraps `CredentialRecord` for platform-generated keys (no provider association)

Each variant preserves its full state machine. The row renderer switches on `kind` for status badges, available actions, and display formatting.

`ProviderConfig` gains explicit typed fields to replace untyped casts:

```typescript
export interface ProviderConfig {
  readonly providerId: string;
  readonly displayName: string;
  readonly type: 'oauth' | 'webauthn' | (string & {});
  readonly scopes?: readonly string[];
  readonly supportsIncrementalConsent?: boolean;
  readonly configured?: boolean;
  readonly setupInfo?: {
    readonly consoleUrl?: string;
    readonly consoleLabel?: string;
    readonly redirectUri?: string;
    readonly instructions?: string;
  };
  readonly credentials?: {
    readonly clientId?: string;
    readonly clientSecret?: string;
    readonly redirectUri?: string;
  };
}
```

### Component structure

**New components:**

- `pages-credential-management` — page-level component replacing `connection-management` + `credential-vault`. Two sections:
  1. Provider rows (keyed by providerId) — one row per provider, each showing all credentials for that provider
  2. Platform credentials section — generated credentials with no provider association
- `pages-provider-admin` — separate page-level component for admin OAuth configuration (client ID, client secret, redirect URI per provider). Mounted by host app on admin routes. Not navigated to from the credential management page.

**Refactored components:**

- `provider-status-row` — becomes the universal provider row. Admin setup panel removed (moves to `pages-provider-admin`). Gains:
  - Rendering of multiple credentials per provider (a user can have both an OAuth connection and a pasted PAT for the same provider)
  - Inline add panel with method choice: "Connect with OAuth" (if `providerConfig.configured === true`) or "Paste a token" (always available)
  - Uses Lit `repeat()` directive keyed by `providerId` to preserve inline panel state across `AuthController.refresh()` cycles
- `credential-row` — renders a single credential within a provider row. Handles both OAuth connection state and static credential state by switching on `kind` from the tagged union. Absorbs `static-credential-row` functionality.

**Deleted components:**

- `pages-connection-management` — replaced by `pages-credential-management`
- `pages-credential-vault` — replaced by `pages-credential-management`
- `pages-credential-paste` — replaced by inline add panels in provider rows
- `static-credential-row` — merged into `credential-row`

**Modified components:**

- `identity-profile` — `renderConnectionsSection()` and `renderApiKeysSection()` removed. Keeps identity info + passkeys only (passkeys are already rendered here via `renderPasskeysSection()`).

**Unchanged components:**

- `AuthController` — gains merge logic (see Data flow below); existing topic handlers unchanged
- `provider-brand-registry`, `connect-button`, `passkey-row`, `passkey-register-button`, `passkey-authenticate-button`, `scope-list`, `identity-badge` — unchanged

### Data flow

**AuthController.refresh() merge logic:**

1. Fetch all five endpoints in parallel (unchanged: list-providers, list-connections, webauthn/credentials, identity/me, credentials/list)
2. Build a `Map<string, ProviderCredential[]>` keyed by `providerId`:
   - For each `ServiceConnection` → `{ kind: 'oauth', providerId: conn.provider, connection: conn }`
   - For pasted credentials: `CredentialRecord` from `/credentials/list` does not carry a `providerKey` field — the association exists only in `PasteCredentialRequest` at paste time. Two options: (a) the backend adds `providerKey` to the list response, or (b) `AuthController` maintains a local `Map<credentialId, providerKey>` populated when paste succeeds, persisted across refreshes. Option (b) is fragile (lost on page reload); option (a) is preferred and requires a backend change to include `providerKey` in `CredentialRecord` when present. Until that change lands, pasted credentials appear in the platform credentials section.
   - For each credential without a provider association → `{ kind: 'generated', credential: cred }`
3. Build the provider row list from `ProviderConfig[]`:
   - Filter out entries where `type === 'webauthn'`
   - For each remaining provider, attach matching credentials from the map
   - For credential keys NOT in `ProviderConfig` (free-text paste), synthesise a provider entry using the key as display name (no brand icon)
4. Push to attached elements:
   - `setProp(el, 'providerCredentials', providerRows)` — provider-keyed credential groups
   - `setProp(el, 'platformCredentials', generatedCreds)` — providerless generated credentials

**Event flow (unchanged pattern):**

- Row components emit `pages-event` with `AuthTopics`
- `AuthController` handles topics in `onTopic()` switch — existing handlers for connect, disconnect, consent, credential create/rotate/revoke/paste all stay
- After each action, `refresh()` rebuilds and pushes the merged state

**Inline add panel interaction:**

- User clicks "+ Add" on a provider row → row expands inline panel
- Panel shows method choice: "Connect with OAuth" (if `providerConfig.configured === true`) or "Paste a token" (always)
- OAuth path: emits `AuthTopics.CONNECT` → existing OAuthFlowController popup flow
- Paste path: renders embedded paste form (provider pre-selected, type/name/secret/expiry fields) → emits `AuthTopics.CREDENTIAL_PASTE_REQUEST`
- `repeat()` directive keyed by `providerId` ensures panel state survives refresh cycles

### Gallery and testing

**Gallery updates:**

- Remove "Connection Management (Composed)" section
- Add "Credential Management (Composed)" section with mixed data:
  - Google: connected via OAuth
  - GitHub: OAuth connection + pasted PAT (multi-credential)
  - Slack: not configured (shows Add button)
  - OpenAI: pasted API key with no ProviderConfig (dynamic row, no brand icon)
  - Platform credentials section: generated API_KEY + generated BOT_TOKEN
- Add "Provider Admin" section showing `pages-provider-admin` with Slack and Discord configs

**Test coverage:**

- `credential-management.test.ts` — rendering with mixed credential types, empty state, provider filtering (WebAuthn excluded), dynamic rows for unknown provider keys, platform credentials section
- `provider-status-row.test.ts` — no setup panel, inline add panel expand/collapse, method choice rendering based on `configured` flag, OAuth and paste flows
- `credential-row.test.ts` — switch on `kind` renders correct badges/actions for each variant (OAuth status badges vs credential state machine)
- `provider-admin.test.ts` — admin config rendering, save emits `PROVIDER_CONFIGURE`
- `auth-controller.test.ts` — merge logic: multi-credential per provider, free-text provider key synthesis, WebAuthn filtering, generated credential separation

### Public API changes

Removed exports from `index.ts`:
- `PagesConnectionManagement`
- `PagesCredentialVault`
- `PagesCredentialPaste`
- `CredentialProvider` (type from credential-paste)
- `PagesStaticCredentialRow`
- `StaticCredential` (type)

New exports:
- `PagesCredentialManagement`
- `PagesProviderAdmin`
- `ProviderCredential` (tagged union type)

Modified exports:
- `ProviderConfig` — gains `configured`, `setupInfo`, `credentials` fields

## References

- [#829](https://github.com/casehubio/casehub-pages/issues/829) — issue with design mockup
- [#815](https://github.com/casehubio/casehub-pages/issues/815) — Slack OAuth e2e (built the current split)
- [#796](https://github.com/casehubio/casehub-pages/issues/796) — credential vault component
- [#798](https://github.com/casehubio/casehub-pages/issues/798) — credential paste component
- `packages/pages-auth/src/controllers/auth-controller.ts` — AuthController with existing topic handlers and refresh()
- `packages/pages-auth/src/types/credential-record.ts` — CredentialRecord type with state machine
- `packages/pages-auth/src/types/connection.ts` — ServiceConnection type
- `packages/pages-auth/src/types/provider.ts` — ProviderConfig type (extended)
- `packages/pages-auth/src/primitives/provider-status-row.ts` — existing row with admin panel to extract
- `packages/pages-auth/src/pages/identity-profile.ts` — has connections/API-keys sections to remove, passkeys section stays
- Decision review: `reviews/casehub-pages/issue-829-decision-20261216-183040/`
