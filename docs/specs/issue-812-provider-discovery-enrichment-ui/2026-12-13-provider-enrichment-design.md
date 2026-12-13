# Provider Discovery Enrichment UI — Design Spec

**Issue:** casehubio/casehub-pages#812
**Branch:** issue-812-provider-discovery-enrichment-ui
**Date:** 2026-12-13

## Problem

`GET /api/connections/list-providers` now returns rich `ProviderConfig` objects
(platform#1097), but `AuthController.ListProvidersResponse` still types providers
as `string[]`. The UI receives bare IDs and cannot render `displayName`, filter
by `type`, or show scope metadata.

## Solution Overview

1. Add `ProviderConfig` interface to `types/provider.ts`.
2. Update `ListProvidersResponse` in `auth-controller.ts` to `ProviderConfig[]`.
3. Add `displayName` prop to `connect-button` (server name > brand registry > id).
4. Update `login-page` to accept `ProviderConfig[]`, filter OAuth-only, pass displayName.
5. Add `providerConfig` prop to `provider-status-row` for enriched name resolution.
6. Add `providers: ProviderConfig[]` prop to `connection-management`, pass config to each row.

## Type: ProviderConfig

```ts
// packages/pages-auth/src/types/provider.ts
export interface ProviderConfig {
  readonly providerId: string;
  readonly displayName: string;
  readonly type: 'oauth' | 'webauthn' | string;
  readonly scopes?: readonly string[];
  readonly supportsIncrementalConsent?: boolean;
}
```

Exported from `types/index.ts`. Mirrors the platform server shape (platform#1097).

## Changes by File

### `auth-controller.ts`

```ts
// Before
interface ListProvidersResponse {
  providers: string[];
}

// After
interface ListProvidersResponse {
  providers: ProviderConfig[];
}
```

`refresh()` and `setProp` are unchanged — they already pass the array through.
Existing test fixture `PROVIDERS` updates to enriched objects.

### `primitives/connect-button.ts`

Add one property:
```ts
@property({ attribute: 'display-name' }) displayName: string | null = null;
```

Name resolution in `render()`:
```ts
const displayName = this.displayName ?? brand?.displayName ?? this.provider;
```

No breaking change — `provider` string attribute and event payload are unchanged.

### `pages/login-page.ts`

Property type change:
```ts
@property({ attribute: false }) providers: readonly ProviderConfig[] = [];
```

Template: filter oauth-only, pass displayName:
```ts
${this.providers
  .filter(p => p.type === 'oauth')
  .map(p => html`
    <pages-connect-button
      provider="${p.providerId}"
      display-name="${p.displayName}"
      mode="signin">
    </pages-connect-button>
  `)}
```

WebAuthn-type providers are silently skipped — passkey sign-in uses the
existing `pages-passkey-authenticate` button already below the divider.

### `primitives/provider-status-row.ts`

Add property:
```ts
@property({ attribute: false }) providerConfig: ProviderConfig | null = null;
```

Name resolution (used in `render()` and `updateAriaLabel()`):
```ts
const name = this.providerConfig?.displayName ?? brand?.displayName ?? this.connection.provider;
```

### `pages/connection-management.ts`

Add property:
```ts
@property({ attribute: false }) providers: readonly ProviderConfig[] = [];
```

Row rendering:
```ts
${this.connections.map(conn => {
  const config = this.providers.find(p => p.providerId === conn.provider) ?? null;
  return html`<pages-provider-status-row
    .connection=${conn}
    .providerConfig=${config}>
  </pages-provider-status-row>`;
})}
```

## Out of Scope

- Scope preview for DISCONNECTED providers (PARTIAL state already shows `missingScopes` via `scope-list`).
- Brand registry updates — stays client-side for icons and colours; server provides capability metadata.
- Discord/Slack providers (#1098, #1099) — appear automatically once platform lands them.

## References

- `packages/pages-auth/src/controllers/auth-controller.ts:23-25` — `ListProvidersResponse`
- `packages/pages-auth/src/pages/login-page.ts:8` — `providers: readonly string[]`
- `packages/pages-auth/src/primitives/connect-button.ts:53` — displayName resolution
- `packages/pages-auth/src/primitives/provider-status-row.ts:107-110` — name resolution
- `packages/pages-auth/src/pages/connection-management.ts` — render loop
- `packages/pages-auth/src/types/` — type directory pattern
- GitHub #791 (closed) — auth controller wiring prerequisite
- GitHub #794 — auth/credential epic
- platform#1097 — server-side enrichment
