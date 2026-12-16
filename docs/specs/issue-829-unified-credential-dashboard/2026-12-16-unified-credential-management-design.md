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
  | { kind: 'generated'; credential: CredentialRecord }
```

**Note:** A `paste` variant (`{ kind: 'paste'; providerId: string; credential: CredentialRecord }`) is deferred. `CredentialRecord` from `/credentials/list` does not carry a `providerKey` field — the association only exists in `PasteCredentialRequest` at paste time. A backend change is required to include `providerKey` in the credential list response before `paste` can be constructed. Until then, pasted credentials appear as `generated` in the platform credentials section. File a GitHub issue on the platform repo for this backend contract change.

- `oauth` — wraps `ServiceConnection` (status: `CONNECTED | PARTIAL | DISCONNECTED`, scopes)
- `generated` — wraps `CredentialRecord` for platform-generated and pasted keys (until backend supports `providerKey`)

Each variant preserves its full state machine. The row renderer switches on `kind` for status badges, available actions, and display formatting.

**ProviderRow** — the structure pushed to the credential management component:

```typescript
interface ProviderRow {
  readonly config: ProviderConfig | null;
  readonly providerId: string;
  readonly displayName: string;
  readonly credentials: readonly ProviderCredential[];
}
```

`config` is `null` for synthesised rows (free-text paste providers not in `ProviderConfig`). `displayName` falls back to the raw provider key when no config is available.

**ProviderConfig** gains explicit typed fields to replace untyped casts:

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
}
```

**`configured` semantics:** absent or `undefined` means configured (matching existing `!== false` logic in `provider-status-row.ts` line 153). The inline add panel shows "Connect with OAuth" when `config?.configured !== false`. Explicit `false` means the admin has not yet set up OAuth for this provider.

**Security note:** The existing `credentials` field (clientId, clientSecret) accessed via unsafe cast in `provider-status-row.ts` is NOT added to the user-facing `ProviderConfig` type. Client secrets must not leave the backend. `pages-provider-admin` receives its data from a separate admin-only endpoint (see Admin data flow below), not from `/connections/list-providers`.

### Component structure

**New components:**

- `pages-credential-management` — page-level component replacing `connection-management` + `credential-vault`. Two sections:
  1. Provider rows (keyed by providerId) — one row per provider, each showing all credentials for that provider
  2. Platform credentials section — generated credentials with no provider association
- `pages-provider-admin` — separate page-level component for admin OAuth configuration (client ID, client secret, redirect URI per provider). Mounted by host app on admin routes. Not navigated to from the credential management page. Receives data from an admin-only endpoint, not the user-facing provider list.

**Refactored components:**

- `provider-status-row` — becomes the universal provider row. Admin setup panel removed (moves to `pages-provider-admin`). Gains:
  - Rendering of multiple credentials per provider (a user can have both an OAuth connection and a pasted PAT for the same provider)
  - Inline add panel with method choice: "Connect with OAuth" (if `config?.configured !== false`) or "Paste a token" (always available)
  - Uses Lit `repeat()` directive keyed by `providerId` to preserve inline panel state across `AuthController.refresh()` cycles
- `credential-row` — renders a single credential within a provider row. Handles both OAuth connection state and static credential state by switching on `kind` from the tagged union. Absorbs `static-credential-row` functionality. Input property changes from `credential: CredentialRecord` to `entry: ProviderCredential`.

**Deleted components:**

- `pages-connection-management` — replaced by `pages-credential-management`
- `pages-credential-vault` — replaced by `pages-credential-management`
- `pages-credential-paste` — replaced by inline add panels in provider rows
- `static-credential-row` — merged into `credential-row`

**Migration note:** Host apps using `pages-connection-management` for passkey management alongside OAuth connections must now use `identity-profile` for passkeys (which already renders them) or compose `pages-passkey-row` + `pages-passkey-register` directly.

**Modified components:**

- `identity-profile` — `renderConnectionsSection()` and `renderApiKeysSection()` removed. Keeps identity info + passkeys only (passkeys are already rendered here via `renderPasskeysSection()`).

**Unchanged components:**

- `provider-brand-registry`, `connect-button`, `passkey-row`, `passkey-register-button`, `passkey-authenticate-button`, `scope-list`, `identity-badge` — unchanged

### Data flow

**AuthController.refresh() — property pushes:**

Existing `setProp` calls are retained for components that still need them, and new merged pushes are added:

| Property | Retained | Consumers |
|----------|----------|-----------|
| `providers` | Yes | `pages-provider-admin`, `login-page` |
| `connections` | Removed | Was consumed by `connection-management` (deleted) |
| `credentials` (WebAuthn) | Yes | `identity-profile` (passkeys) |
| `profile` | Yes | `identity-profile` (identity info) |
| `staticCredentials` | Removed | Was consumed by `credential-vault` (deleted) and `identity-profile` (section removed) |
| `providerRows` | **New** | `pages-credential-management` — `ProviderRow[]` |
| `platformCredentials` | **New** | `pages-credential-management` — `ProviderCredential[]` (kind: generated) |
| `createdSecret` | **New** | `pages-credential-management` — one-time secret after create/rotate |

**AuthController.refresh() merge logic:**

1. Fetch all five endpoints in parallel (unchanged: list-providers, list-connections, webauthn/credentials, identity/me, credentials/list)
2. Build a `Map<string, ProviderCredential[]>` keyed by `providerId`:
   - For each `ServiceConnection` → `{ kind: 'oauth', providerId: conn.provider, connection: conn }`
   - All credentials from `/credentials/list` → `{ kind: 'generated', credential: cred }` (until backend supports `providerKey` — see Type system note)
3. Build the `ProviderRow[]` from `ProviderConfig[]`:
   - Filter out entries where `type === 'webauthn'`
   - For each remaining provider, create `{ config, providerId, displayName, credentials }` with matching credentials from the map
   - For credential keys NOT in `ProviderConfig` (free-text paste), synthesise a `ProviderRow` with `config: null` and the key as `displayName`
4. Push to attached elements:
   - `setProp(el, 'providerRows', rows)` — `ProviderRow[]`
   - `setProp(el, 'platformCredentials', generatedCreds)` — providerless generated credentials
   - Retained pushes: `providers`, `credentials` (WebAuthn), `profile` (see table above)

**Admin data flow:**

`pages-provider-admin` does NOT use the user-facing `ProviderConfig` type (which excludes secrets). It attaches to `AuthController` and receives the raw `providers` push. For reading/writing client credentials, it uses `AuthTopics.PROVIDER_CONFIGURE` (existing) for saves, and a new admin-only fetch endpoint for reads. The `setupInfo` and `credentials` fields are only served to admin-authenticated requests and are not part of the user-facing `ProviderConfig`.

**Event flow (unchanged pattern):**

- Row components emit `pages-event` with `AuthTopics`
- `AuthController` handles topics in `onTopic()` switch — existing handlers for connect, disconnect, consent, credential create/rotate/revoke/paste all stay
- After each action, `refresh()` rebuilds and pushes the merged state

**One-time secret panel:**

After `handleCredentialCreate()` or `handleCredentialRotate()`, the one-time secret is surfaced via `setProp(el, 'createdSecret', { credential, secret })` on the credential management component. The component renders a dismissable secret panel (copy + dismiss) at the top of the platform credentials section (or inline in the provider row if the credential is provider-scoped). Dismissal emits `AuthTopics.CREDENTIAL_SECRET_DISMISSED`, clearing the state. This preserves the existing `credential-vault` UX.

**Error handling — `/credentials/list` promotion:**

In the current design, `/credentials/list` failures are silent (comment in `refresh()`: "Partial failures are silent"). With the unified view, this endpoint is now primary — its failure hides all generated/pasted credentials. Promote it to the core failure set: if `providers`, `connections`, AND `credentials/list` all fail, throw. If only `credentials/list` fails, set an error indicator on the component (`credentialLoadError`) so the platform credentials section can show "Could not load credentials" instead of an empty state.

**Inline add panel interaction:**

- User clicks "+ Add" on a provider row → row expands inline panel
- Panel shows method choice: "Connect with OAuth" (if `config?.configured !== false`) or "Paste a token" (always)
- OAuth path: emits `AuthTopics.CONNECT` → existing OAuthFlowController popup flow
- Paste path: renders embedded paste form (provider pre-selected, type/name/secret/expiry fields) → emits `AuthTopics.CREDENTIAL_PASTE_REQUEST` with `providerId` renamed from `providerKey` for consistency (resolve #823)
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
- Add "Provider Admin" section showing `pages-provider-admin` with Slack and Google configs

**Test coverage:**

- `credential-management.test.ts` — rendering with mixed credential types, empty state, provider filtering (WebAuthn excluded), dynamic rows for unknown provider keys, platform credentials section, one-time secret panel display and dismissal, credentialLoadError state
- `provider-status-row.test.ts` — no setup panel, inline add panel expand/collapse, method choice rendering based on `configured !== false`, OAuth and paste flows, repeat() state preservation
- `credential-row.test.ts` — switch on `kind` renders correct badges/actions for each variant (OAuth status badges vs credential state machine)
- `provider-admin.test.ts` — admin config rendering, save emits `PROVIDER_CONFIGURE`
- `auth-controller.test.ts` — merge logic: multi-credential per provider, free-text provider key synthesis, WebAuthn filtering, generated credential separation, /credentials/list error promotion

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
- `ProviderRow` (type)

Modified exports:
- `ProviderConfig` — gains `configured`, `setupInfo` fields. Does NOT gain `credentials` (security: client secrets stay server-side).
- `PagesCredentialRow` — input property changes from `credential: CredentialRecord` to `entry: ProviderCredential`. Breaking change.

Renamed (resolve #823):
- `PasteCredentialRequest.providerKey` → `PasteCredentialRequest.providerId` — aligns with `ProviderConfig.providerId` and `ServiceConnection.provider`.

## Prerequisites

- **Backend: add `providerKey` to credential list response** — required before the `paste` variant can be added to `ProviderCredential`. File as a platform issue. Without this, pasted credentials appear in the platform credentials section as `kind: 'generated'`.
- **Backend: admin-only provider config endpoint** — `pages-provider-admin` needs an endpoint that serves `clientId`, `clientSecret`, `setupInfo` only to admin-authenticated requests. The user-facing `/connections/list-providers` must NOT include secrets.

## References

- [#829](https://github.com/casehubio/casehub-pages/issues/829) — issue with design mockup
- [#823](https://github.com/casehubio/casehub-pages/issues/823) — providerKey → providerId rename (resolved by this spec)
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
- Spec review: `reviews/casehub-pages/issue-829-spec-20261216-203214/`
