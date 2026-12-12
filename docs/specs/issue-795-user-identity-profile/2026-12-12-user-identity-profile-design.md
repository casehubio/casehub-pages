# User Identity Profile Components — Design

**Issue:** casehubio/casehub-pages#795
**Branch:** issue-795-user-identity-profile
**Date:** 2026-12-12

---

## Overview

Two new Lit web components in `packages/pages-auth` provide user identity UI:

- **`pages-identity-badge`** — compact, for navbars and headers. Shows avatar/initials, display name, auth method indicator. Clicking opens a self-contained popover with provider pills and a logout button.
- **`pages-identity-profile`** — full, for settings pages. Shows identity details, connected providers (with scope detail), passkeys, and API keys.

Both follow the pure-view pattern: data in via properties, actions out via events.

---

## New Types

### `UserProfile` (`src/types/user-profile.ts`)

Mirrors the `/api/identity/me` response (casehubio/platform#1103):

```ts
export type UserStatus = 'ACTIVE' | 'SUSPENDED' | 'PENDING';

export interface UserProfile {
  readonly actorId: string;
  readonly displayName: string;
  readonly email: string | null;
  readonly groups: readonly string[];
  readonly tenancyId: string;
  readonly authMethod: string;
  readonly userStatus: UserStatus;
  readonly connectedProviders: readonly string[];
  readonly passkeyCount: number;
  readonly staticCredentialCount: number;
}
```

### `StaticCredential` (`src/types/static-credential.ts`)

Represents a static API key or token. Intentionally minimal for this issue; casehubio/casehub-pages#796 (credential vault) may extend it:

```ts
export interface StaticCredential {
  readonly credentialId: string;
  readonly name: string;
  readonly prefix: string;       // visible prefix, e.g. "sk-abc..."
  readonly createdAt: string;
  readonly lastUsedAt: string | null;
  readonly expiresAt: string | null;
}
```

---

## AuthTopics Extensions

Three new events are added to `src/topics.ts`:

| Key | Event string | Payload |
|-----|-------------|---------|
| `LOGOUT` | `identity.logout` | `{}` |
| `CREDENTIAL_ROTATE` | `credential.rotate` | `{ credentialId: string }` |
| `CREDENTIAL_REVOKE` | `credential.revoke` | `{ credentialId: string }` |

---

## Component: `pages-identity-badge`

**File:** `src/primitives/identity-badge.ts`
**Element:** `<pages-identity-badge>`

### Props

| Property | Type | Default |
|----------|------|---------|
| `profile` | `UserProfile \| null` | `null` |
| `loading` | `boolean` | `false` |

### Rendering — closed state

A pill/button containing:
- **Avatar**: a coloured circle with the user's initials (first character of `displayName`), or a placeholder icon when `profile` is null
- **Display name**: truncated to fit
- **Auth method indicator**: a small badge or icon showing `authMethod` (e.g. "google", "passkey")

### Null profile

When `profile` is null: the pill shows a placeholder avatar (grey circle, no initials) and no display name. Clicking it does nothing (no popover). This handles the brief window between mount and first data load.

If `profile` becomes null while the popover is open (e.g., the session expires), the popover closes immediately.

### Rendering — open state (popover)

Clicking the pill toggles a popover anchored below/right of the badge:

```
┌─────────────────────────────────┐
│  ● Mark Proctor                  │
│    mark@example.com              │
│    via google  •  ACTIVE         │
│                                  │
│  Connected: ● github ● google    │
│                                  │
│  [Log out]                       │
└─────────────────────────────────┘
```

- Display name, email, auth method, user status badge
- Provider pills (names only — no scope detail): one coloured pill per entry in `profile.connectedProviders`
- Logout button → emits `AuthTopics.LOGOUT` via `emitPagesEvent`

### Outside-click dismissal

The badge registers a `click` listener on `document` in `connectedCallback` and removes it in `disconnectedCallback`. The listener compares `event.composedPath()` against `this` and closes the popover if the click was outside the component.

### Keyboard

- `Escape` closes the popover when open
- `Enter` / `Space` on the pill triggers toggle (standard button behaviour)

### ARIA

- Pill rendered as `<button aria-expanded="${open}" aria-haspopup="dialog">`
- Popover region has `role="dialog"` and `aria-label="User profile"`

---

## Component: `pages-static-credential-row`

**File:** `src/primitives/static-credential-row.ts`
**Element:** `<pages-static-credential-row>`

### Props

| Property | Type | Default |
|----------|------|---------|
| `credential` | `StaticCredential \| null` | `null` |
| `loading` | `boolean` | `false` |
| `error` | `string \| null` | `null` |

### Rendering

Consistent styling with `pages-passkey-row`:

```
[name]  [prefix]  [last used]  [expiry]  [Rotate]  [Revoke]
```

- **Rotate** → emits `AuthTopics.CREDENTIAL_ROTATE` with `{ credentialId }`
- **Revoke** → emits `AuthTopics.CREDENTIAL_REVOKE` with `{ credentialId }`
- Both buttons disabled when `loading = true`
- Error shown below the row via `role="alert"` when `error` is set

---

## Component: `pages-identity-profile`

**File:** `src/pages/identity-profile.ts`
**Element:** `<pages-identity-profile>`

### Props

| Property | Type | Default |
|----------|------|---------|
| `profile` | `UserProfile \| null` | `null` |
| `connections` | `readonly ServiceConnection[]` | `[]` |
| `credentials` | `readonly WebAuthnCredential[]` | `[]` |
| `staticCredentials` | `readonly StaticCredential[]` | `[]` |

### Section: Identity

Displays `profile` fields in a definition-list style:

| Field | Value |
|-------|-------|
| Display name | `profile.displayName` |
| Email | `profile.email` or "—" |
| Auth method | `profile.authMethod` |
| Groups | pills for each entry in `profile.groups` |
| Tenant | `profile.tenancyId` |
| Status | coloured badge for `profile.userStatus` |

### Null profile

When `profile` is null, the identity section renders a skeleton (grey placeholder rows at the same layout positions). All other sections render normally from their own props.

### Data source note

`profile.connectedProviders` (string array from `/api/identity/me`) and `connections` (ServiceConnection[] from the connections endpoint) are from separate API calls. The badge uses only `profile.connectedProviders` for name pills. The profile page renders all entries in `connections` without filtering by `profile.connectedProviders` — the caller is responsible for supplying consistent data.

### Section: Connected Providers

Reuses `<pages-provider-status-row>` for each `ServiceConnection` in `connections`. Auth events (connect, disconnect, consent) bubble naturally through existing `AuthTopics`. Empty state: "No service connections." (consistent with `pages-connection-management`).

### Section: Passkeys

Reuses `<pages-passkey-row>` for each `WebAuthnCredential` in `credentials`, followed by `<pages-passkey-register>`. Empty state: "No passkeys registered." Passkey events bubble through existing `AuthTopics`.

### Section: API Keys & Tokens

Uses `<pages-static-credential-row>` for each `StaticCredential` in `staticCredentials`. Empty state: "No API keys or tokens."

### ARIA

- `role="region"` with `aria-label="User profile"` on host
- Each section headed by an `<h2>` for landmark navigation

---

## File Layout

```
packages/pages-auth/src/
  types/
    user-profile.ts        (new)
    static-credential.ts   (new)
    index.ts               (export new types)
  primitives/
    identity-badge.ts      (new)
    static-credential-row.ts (new)
  pages/
    identity-profile.ts    (new)
  topics.ts                (extend: LOGOUT, CREDENTIAL_ROTATE, CREDENTIAL_REVOKE)
  index.ts                 (export new components and types)
```

---

## Events Summary

| Event | Topic key | Payload | Emitter |
|-------|-----------|---------|---------|
| Log out | `AuthTopics.LOGOUT` | `{}` | `pages-identity-badge` |
| Rotate credential | `AuthTopics.CREDENTIAL_ROTATE` | `{ credentialId }` | `pages-static-credential-row` |
| Revoke credential | `AuthTopics.CREDENTIAL_REVOKE` | `{ credentialId }` | `pages-static-credential-row` |
| Connect provider | `AuthTopics.CONNECT` | `{ provider }` | (bubbles from `pages-provider-status-row`) |
| Disconnect provider | `AuthTopics.DISCONNECT` | `{ provider }` | (bubbles from `pages-provider-status-row`) |
| Passkey revoke | `AuthTopics.PASSKEY_REVOKE` | `{ credentialId }` | (bubbles from `pages-passkey-row`) |

---

## Testing

Each component gets a `.test.ts` file in its folder following the existing pattern:

- **`identity-badge.test.ts`**: renders closed/open states; outside-click closes; Escape closes; logout event fires; null `profile` renders placeholder
- **`static-credential-row.test.ts`**: renders fields; rotate/revoke events fire; loading disables buttons; error shown
- **`identity-profile.test.ts`**: renders all four sections; delegates events correctly; empty states for each section

---

## References

- `packages/pages-auth/src/primitives/provider-status-row.ts` — pattern for row primitives
- `packages/pages-auth/src/primitives/passkey-row.ts` — pattern for row primitives
- `packages/pages-auth/src/pages/connection-management.ts` — pattern for multi-section profile pages
- `packages/pages-ui/src/auth/identity-widget.ts` — prior art for badge/popover (dev-only)
- casehubio/platform#1103 — `/api/identity/me` response shape (`UserProfile`)
- casehubio/casehub-pages#796 — credential vault (downstream consumer of `StaticCredential` type)
- `specs/issue-795-user-identity-profile/decisions.md` — design decisions
