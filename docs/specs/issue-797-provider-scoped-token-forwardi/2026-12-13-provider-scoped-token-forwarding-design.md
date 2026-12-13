# Provider-Scoped Token Forwarding in the Data Layer

**Issue:** casehubio/casehub-pages#797  
**Branch:** issue-797-provider-scoped-token-forwardi  
**Date:** 2026-12-13  

---

## Problem

When a page's data provider needs to call a backend that proxies to a third-party API (e.g. Google Calendar, GitHub API), the backend needs the user's provider-scoped OAuth access token — not just the session JWT. Currently there is no way for the data layer to say "this request also needs a Google token." All requests carry only the session `Authorization: Bearer <jwt>` header.

---

## Scope

Changes affect three packages:

| Package | What changes |
|---------|-------------|
| `packages/pages-data` | `DataProviderConfig` type; `ServerQueryClient` header injection |
| `packages/pages-auth` | `SessionBridge.providerTokenFn()` factory method |
| `packages/pages-runtime` | No change — existing spread already passes `providerTokens` through |

Provider tokens apply to the `serverQuery` channel only. The `serverRelay` channel is out of scope; it can be extended separately if needed.

---

## Design

### 1. Types — `DataProviderConfig`

`packages/pages-data/src/dataset/external/types.ts`

Add `providerTokens` to the `serverQuery` sub-object:

```typescript
readonly serverQuery?: {
  readonly endpoint: string;
  readonly tokenFn?: () => string | null;
  readonly providerTokens?: Record<string, () => string | null>;  // new
};
```

Each key is a provider name (e.g. `"google"`, `"github"`). Each value is a synchronous function that returns the current access token for that provider, or `null` when the token is unavailable (not yet fetched, fetch in-flight, or connection not established).

### 2. Header Injection — `ServerQueryClient`

`packages/pages-data/src/dataset/external/providers/server-query.ts`

The client gains an optional fourth constructor parameter. At request time it iterates `providerTokens`, calls each function, and injects a header for every non-null result:

```typescript
export class ServerQueryClient {
  constructor(
    private readonly endpoint: string,
    private readonly fetchFn: typeof globalThis.fetch,
    private readonly tokenFn?: () => string | null,
    private readonly providerTokens?: Record<string, () => string | null>,
  ) {}

  async query(lookup: DataSetLookup): Promise<{ dataset: TypedDataSet; remainingOps: DataSetOp[] }> {
    const headers: Record<string, string> = { "Content-Type": "application/json" };

    const token = this.tokenFn?.();
    if (token) headers["Authorization"] = `Bearer ${token}`;

    if (this.providerTokens) {
      for (const [provider, fn] of Object.entries(this.providerTokens)) {
        const pt = fn();
        if (pt) {
          const capitalized = provider.charAt(0).toUpperCase() + provider.slice(1);
          headers[`X-Provider-Token-${capitalized}`] = pt;
        }
      }
    }

    // ... rest of method unchanged
  }
}
```

**Header naming convention:** `X-Provider-Token-{Provider}` where `{Provider}` is the provider key with the first letter uppercased. Examples: `google` → `X-Provider-Token-Google`, `github` → `X-Provider-Token-Github`.

The backend receives:
- `Authorization: Bearer <session-jwt>` — identity
- `X-Provider-Token-Google: <access-token>` — delegation to third-party API

A `null` return from a provider token function suppresses that header silently. The request proceeds with whatever tokens are available; if the backend requires a provider token and it is absent, the backend returns an appropriate error.

### 3. Resolver pass-through

`packages/pages-data/src/dataset/external/resolver.ts`

The `ServerQueryClient` constructor call gains the fourth argument:

```typescript
const client = new ServerQueryClient(
  config.endpoint,
  fetchFn ?? globalThis.fetch.bind(globalThis),
  config.tokenFn,
  config.providerTokens,  // new
);
```

No other changes in this file.

### 4. SessionBridge — `providerTokenFn` factory

`packages/pages-auth/src/session/session-bridge.ts`

`SessionBridge` exposes a factory method that returns a synchronous token function per provider. Provider tokens are cached in-memory (not in `sessionStorage` — provider tokens are ephemeral and re-fetched on demand, not persisted across page loads).

```typescript
interface ProviderToken {
  accessToken: string;
  expiresAt?: string;
}

// new private field
private readonly providerCache = new Map<string, ProviderToken>();

providerTokenFn(provider: string): () => string | null {
  return () => {
    const cached = this.providerCache.get(provider);
    if (cached && !this.isExpired(cached.expiresAt ?? '')) {
      return cached.accessToken;
    }
    void this.fetchProviderToken(provider);
    return null;
  };
}

private async fetchProviderToken(provider: string): Promise<void> {
  const sessionToken = this.readToken();
  if (!sessionToken) return;
  try {
    const res = await fetch(
      `${this.baseUrl}/api/connections/access-token/${provider}`,
      { headers: { Authorization: `Bearer ${sessionToken}` } },
    );
    if (!res.ok) return;
    const body = await res.json() as ProviderToken;
    this.providerCache.set(provider, body);
  } catch { /* silent — returns null until fetch succeeds */ }
}
```

**First-call behaviour:** The first invocation of a provider token function always returns `null` while the fetch is in-flight. The data layer's refresh cycle will retry and pick up the token on the next poll. This is intentional — we do not block the synchronous contract to avoid changing `tokenFn`'s type.

**Cache invalidation:** The in-memory cache is scoped to the `SessionBridge` instance lifetime. When the session expires (`clearSession()` is called), the provider cache is also cleared. If a backend returns a 401 on a provider-token-gated request, the caller is responsible for triggering a refresh (e.g. by dispatching `pages-auth-expired`).

**Dependency on platform#1101:** The endpoint `/api/connections/access-token/{provider}` must exist on the platform. The response shape assumed here is `{ accessToken: string; expiresAt?: string }`. This must be verified against the platform endpoint definition before shipping.

### 5. Consumer usage

A site author wires the bridge to the data layer when configuring a page:

```typescript
const bridge = new SessionBridge({ baseUrl: '/api' });

createSite({
  providerConfig: {
    serverQuery: {
      endpoint: '/api/query',
      providerTokens: {
        google: bridge.providerTokenFn('google'),
        github: bridge.providerTokenFn('github'),
      },
    },
  },
});
```

The site author controls which providers are registered. `site.ts` already spreads `...options.providerConfig.serverQuery`, so `providerTokens` flows through to the resolver without any change in `site.ts`.

---

## Testing

### `ServerQueryClient` — `server-query.test.ts`

- `providerTokens` present, all return values → headers injected with correct capitalised names
- `providerTokens` present, one returns `null` → that header omitted, others injected
- `providerTokens` absent → no `X-Provider-Token-*` headers, `Authorization` unaffected
- Existing `Authorization` header tests unchanged

### `SessionBridge` — `session-bridge.test.ts`

- `providerTokenFn('google')()` returns `null` on first call (fetch not yet resolved)
- After `fetchProviderToken` resolves, next call returns cached token
- Token with past `expiresAt` triggers re-fetch and returns `null` during in-flight
- `clearSession()` wipes provider cache — next call re-fetches

### `resolver.ts` — `resolver.test.ts`

- When `providerConfig.serverQuery.providerTokens` is set, `ServerQueryClient` is constructed with it
- When absent, constructor receives `undefined` for `providerTokens`

---

## Trade-offs

| Concern | Decision |
|---------|----------|
| First-call null gap | Accepted — avoids async contract change; gap is one refresh cycle |
| Provider cache not in sessionStorage | Intentional — provider tokens are connection-scoped, not session-scoped |
| `serverRelay` not covered | Out of scope; pattern is identical if needed later |
| Backend 401 on missing token | Backend's responsibility to signal; `pages-auth-expired` can be reused |

---

## References

- `packages/pages-data/src/dataset/external/types.ts:125` — `DataProviderConfig`
- `packages/pages-data/src/dataset/external/providers/server-query.ts:31` — `ServerQueryClient`
- `packages/pages-data/src/dataset/external/resolver.ts:110` — `ServerQueryClient` construction
- `packages/pages-auth/src/session/session-bridge.ts` — existing `tokenFn` pattern this mirrors
- `packages/pages-runtime/src/site.ts:306` — `serverQuery` spread (no change needed)
- casehubio/casehub-pages#792 — session bridge (blocker, now done)
- casehubio/platform#1101 — `/api/connections/access-token/{provider}` endpoint
