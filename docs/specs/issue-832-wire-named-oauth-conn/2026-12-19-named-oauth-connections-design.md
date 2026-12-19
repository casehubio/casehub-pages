# Named OAuth Connections — Design Spec

**Issue:** casehubio/casehub-pages#832
**Branch:** `issue-832-wire-named-oauth-conn`
**Depends on:** casehubio/platform#1176 (done), casehubio/casehub-pages#831 (done)

## Summary

Wire the platform's named OAuth connection API end-to-end so users can maintain 1..N OAuth connections per provider (e.g. personal + work Google). The platform API (platform#1176) already supports `name` and `isDefault` on `ServiceConnection` and `OAuthTokenRecord`, plus `findByName`, `findAllForProvider`, `deleteByName`, and `setDefault` on `OAuthTokenStore`. This issue connects that API surface to the pages examples server, TypeScript types, and UI components.

## Platform Prerequisites

Two fixes required in casehubio/platform before this branch can ship. File as a single platform issue.

### Fix 1: `ServiceConnectionProviderCore.listConnections()`

**Problem:** Iterates `findAllByActorId()` results but calls `getConnection(actorId, record.provider(), tenancyId)` for each — the un-named variant that returns only the default. Multiple connections per provider produce duplicates of the default.

**Fix:** Build `ServiceConnection` directly from each `OAuthTokenRecord` in hand. Compute `missingScopes` via `scopeRegistry.missingScopes(provider, record.grantedScopes())`. No re-query needed.

```java
for (var record : tokenRecords) {
    var missing = scopeRegistry.missingScopes(record.provider(), record.grantedScopes());
    var status = missing.isEmpty() ? ServiceConnectionStatus.CONNECTED
                                   : ServiceConnectionStatus.PARTIAL;
    connections.add(new ServiceConnection(actorId, record.provider(), tenancyId,
        status, record.grantedScopes(), missing, record.createdAt(),
        record.name(), record.isDefault()));
}
```

### Fix 2: `AbstractOAuthAuthenticationProvider.verify()`

**Problem:** Stores tokens with the backward-compat `OAuthTokenRecord` constructor (`name="default", isDefault=true`). No way to create a named connection through the OAuth flow.

**Fix:** Read `connectionName` from the `data` map. Use the full constructor.

```java
String connName = data.containsKey("connectionName")
    ? String.valueOf(data.get("connectionName")) : "default";
boolean isDefault = "default".equals(connName);

tokenStore.store(new OAuthTokenRecord(
    actorId, tenancyId, method(),
    tokens.accessToken(), tokens.refreshToken(),
    grantedScopes,
    tokens.expiresIn() > 0 ? Instant.now().plusSeconds(tokens.expiresIn()) : null,
    Instant.now(),
    connName, isDefault));
```

**Backward compatibility:** Existing callers pass no `connectionName` in the data map, so the default branch (`"default", true`) preserves current behavior.

**Design note:** Passing `connectionName` through the `data` map is a minor abstraction leak — the name is a storage concern, not an authentication concern. The cleaner design would separate authentication from token storage in `verify()`, but that refactor is out of scope. The data map is already a bag of provider-specific keys; one more is pragmatic.

## Pages Backend Changes

### `ConnectionResource`

**`disconnect/{provider}/{name}`** — new endpoint. Calls `cp.disconnect(ACTOR_ID, provider, TENANCY_ID, name)`. The existing `disconnect/{provider}` stays for backward compat (deletes the default connection).

```java
@POST
@Path("/disconnect/{provider}/{name}")
public Map<String, Object> disconnectByName(
        @PathParam("provider") String provider,
        @PathParam("name") String name) {
    authnService.connectionProvider().disconnect(
        AuthnProducer.ACTOR_ID, provider, AuthnProducer.TENANCY_ID, name);
    return Map.of();
}
```

**`listConnections`** — no change. Delegates to `ServiceConnectionProviderCore.listConnections()`, which returns all named connections after the platform fix. JSON serialization of `ServiceConnection` already includes `name` and `isDefault`.

### `SocialAuthResource`

**`CallbackRequest`** — add `connectionName` field.

```java
public record CallbackRequest(String provider, String code, String state,
                               String connectionName) {}
```

**`callback()`** — pass `connectionName` in the data map.

```java
var data = new java.util.HashMap<String, Object>();
data.put("code", request.code());
if (request.connectionName() != null && !request.connectionName().isBlank()) {
    data.put("connectionName", request.connectionName());
}
var tokens = authnService.createSession(request.provider(), request.state(), data);
```

**`authorize/{provider}`** — no change. The connection name doesn't participate in the OAuth redirect; it's passed at callback time.

## TypeScript Type Changes

### `connection.ts`

Add `name` and `isDefault` to `ServiceConnection`:

```typescript
export interface ServiceConnection {
  readonly provider: string;
  readonly status: ServiceConnectionStatus;
  readonly grantedScopes: readonly string[];
  readonly missingScopes: readonly string[];
  readonly connectedAt: string | null;
  readonly name: string;
  readonly isDefault: boolean;
}
```

## AuthController Changes

### `handleConnect`

Payload type becomes `{ provider: string; connectionName?: string }`. When `connectionName` is present, it's passed through to `completeOAuth`.

### `completeOAuth`

Accepts optional `connectionName`, includes it in the callback POST body:

```typescript
private async completeOAuth(
    provider: string, code: string, state: string,
    el: Element, connectionName?: string,
): Promise<void> {
    const session = await this.postJson<AuthSessionCreatedDetail>(
        '/social-auth/callback',
        { provider, code, state, connectionName });
    emitPagesEvent(el, 'auth.session-created', session);
}
```

### `handleDisconnect`

Payload type becomes `{ provider: string; connectionName?: string }`. When `connectionName` is present, calls `disconnect/{provider}/{name}`. When absent, calls `disconnect/{provider}`.

### `handleCredentialDelete`

For `kind === 'oauth'`: passes `connectionName` from the credential entry's `connection.name`.

```typescript
if (payload.kind === 'oauth' && payload.provider) {
    const name = payload.connectionName;
    const path = name
        ? `/connections/disconnect/${enc(payload.provider)}/${enc(name)}`
        : `/connections/disconnect/${enc(payload.provider)}`;
    await this.postJson(path, {});
}
```

## UI Component Changes

### `credential-row.ts` — `renderOAuth(conn)`

Display the connection name before the status badge. When `conn.name === 'default'`, show the provider display name (from the parent `entry.providerId` via the brand registry). When user-given, show that name.

```typescript
private renderOAuth(conn: ServiceConnection) {
    const displayName = conn.name === 'default'
        ? (this.entry?.providerId ?? conn.provider)
        : conn.name;
    // ...render displayName as .name span before status badge
}
```

The delete button passes `conn.name` as `connectionName` in the event payload.

### `provider-status-row.ts` — `renderUnified(row)`

When the user clicks "+ OAuth" and `row.credentials` already contains at least one `kind === 'oauth'` entry:
1. Show a small inline name input (reuse the paste-form pattern: label + input + Save/Cancel)
2. On Save, fire `CONNECT` with `{ provider: row.providerId, connectionName: inputValue }`

When no existing OAuth credentials exist, go straight to the OAuth flow (no prompt). The first connection stores as `name="default"` via platform defaults.

## isDefault Semantics

Simple rule: `name.equals("default")` → `isDefault=true`; anything else → `isDefault=false`. No query needed. Users can change the default later via the platform's `OAuthTokenStore.setDefault()` API (UI for this is out of scope for this issue — could be a future "Set as default" action on credential rows).

## "default" Display Name

The UI never shows the string "default" to users. When `connection.name === 'default'`, the credential row displays the provider's display name instead (e.g. "Google", "GitHub"). User-given names display as-is.

## Tests

### Backend (Java)
- Multi-connection list: store two OAuth tokens for the same provider with different names, call `listConnections`, verify both returned with correct names
- Delete by name: connect two, delete one by name, verify the other persists
- Callback with connectionName: verify token stored with correct name

### TypeScript
- `auth-controller.test.ts`: `handleConnect` with `connectionName` passes it through callback body
- `auth-controller.test.ts`: `handleDisconnect` with `connectionName` calls the named endpoint
- `auth-controller.test.ts`: `handleCredentialDelete` for OAuth passes `connectionName`
- `credential-row.test.ts`: renders provider display name when `name === 'default'`, renders user name otherwise
- `provider-status-row.test.ts`: shows name input on "+ OAuth" only when OAuth credentials already exist for the provider

## References

- `ServiceConnection.java` (platform-api) — record with `name`, `isDefault` fields
- `OAuthTokenStore.java` (platform-api) — `findByName`, `findAllForProvider`, `deleteByName`, `setDefault`
- `AbstractOAuthAuthenticationProvider.java` (authn-social-core) — `verify()` stores tokens at line 148
- `ServiceConnectionProviderCore.java` (authn-social-core) — `listConnections()`, named `getConnection()` / `disconnect()` overloads
- `InMemoryOAuthTokenStore.java` (authn-inmem) — full named-connection implementation, keyed by `actorId|provider|tenancyId|name`
- `AuthenticationRouterCore.java` (authn-core) — `verify()` passes `data` map through to provider
- `ConnectionResource.java` (pages examples server) — `listConnections`, `disconnect` endpoints
- `SocialAuthResource.java` (pages examples server) — `authorize`, `callback` endpoints
- `auth-controller.ts` (pages-auth) — `handleConnect`, `handleDisconnect`, `completeOAuth`, `handleCredentialDelete`
- `credential-row.ts` (pages-auth) — `renderOAuth()` rendering
- `provider-status-row.ts` (pages-auth) — `renderUnified()` "+ OAuth" click handler
- `connection.ts` (pages-auth) — `ServiceConnection` TypeScript type
