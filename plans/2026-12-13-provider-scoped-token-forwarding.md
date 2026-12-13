# Provider-Scoped Token Forwarding Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use
> subagent-driven-development (recommended) or executing-plans to
> implement this plan task-by-task. Each task follows TDD
> (test-driven-development) and uses the `Edit` tool for TypeScript
> source modifications (IntelliJ structural editing is not required —
> all changes are additive with no renames or file moves).
> Steps use checkbox (`- [ ]`) syntax for tracking.

**Spec:** `docs/specs/issue-797-provider-scoped-token-forwardi/2026-12-13-provider-scoped-token-forwarding-design.md`
**Focal issue:** #797 — feat: provider-scoped token forwarding in the data layer

**Goal:** Allow `ServerQueryClient` to inject per-provider OAuth tokens as `X-Provider-Token-{Provider}` headers alongside the session `Authorization` header, with `SessionBridge` fetching those tokens on demand from the platform.

**Architecture:** Extend `DataProviderConfig.serverQuery` with an optional `providerTokens` map, thread it through the resolver to `ServerQueryClient`, and add `SessionBridge.providerTokenFn(provider)` as the factory that returns token functions fetching from `/api/connections/access-token/{provider}`.

**Tech Stack:** TypeScript, Vitest, `packages/pages-data`, `packages/pages-auth`

## Global Constraints

- No changes to `serverRelay` — this change is scoped to `serverQuery` only
- Header format: `X-Provider-Token-{Provider}` where `{Provider}` is the provider key with the first letter uppercased (`google` → `X-Provider-Token-Google`)
- Provider token cache is in-memory only (not `sessionStorage`)
- `providerTokenFn` returns a synchronous `() => string | null` function; `null` on first call is accepted behaviour
- Platform endpoint assumed: `GET ${baseUrl}/api/connections/access-token/${provider}` — response shape `{ accessToken: string; expiresAt?: string }`
- `site.ts` requires no changes — it already spreads `...options.providerConfig.serverQuery`

---

## Batch 1: Data layer — provider token header injection

After this batch: `ServerQueryClient` injects `X-Provider-Token-*` headers, the resolver threads `providerTokens` from config to the client, and all pages-data tests pass.

### Task 1: Extend types and `ServerQueryClient` with provider token injection

**Files:**
- Modify: `packages/pages-data/src/dataset/external/types.ts:142-148`
- Modify: `packages/pages-data/src/dataset/external/providers/server-query.ts:31-36` (constructor)
- Modify: `packages/pages-data/src/dataset/external/providers/server-query.ts:38-44` (query method headers block)
- Modify: `packages/pages-data/src/dataset/external/providers/server-query.test.ts` (append new tests)

**Interfaces:**
- Produces: `DataProviderConfig.serverQuery.providerTokens?: Record<string, () => string | null>` — used by Task 2 and by site authors
- Produces: `ServerQueryClient(endpoint, fetchFn, tokenFn?, providerTokens?)` — 4-argument constructor

---

- [ ] **Step 1: Write failing tests for provider token header injection**

Append these tests to `packages/pages-data/src/dataset/external/providers/server-query.test.ts` (after the existing `it("defaults remainingOps...")` test, before the closing `});`):

```typescript
  it("injects X-Provider-Token-Google header when google provider token is present", async () => {
    const response = { result: { columns: [], rows: [] }, remainingOps: [] };
    const fetchFn = mockFetch(response);
    const tokenFn = () => "jwt-token";
    const providerTokens = { google: () => "google-access-token" };
    const client = new ServerQueryClient("/api/dataset/query", fetchFn, tokenFn, providerTokens);

    await client.query(makeLookup("ds-1"));

    const calledHeaders = (fetchFn as ReturnType<typeof vi.fn>).mock.calls[0]![1]!.headers as Record<string, string>;
    expect(calledHeaders["X-Provider-Token-Google"]).toBe("google-access-token");
    expect(calledHeaders["Authorization"]).toBe("Bearer jwt-token");
  });

  it("injects multiple provider token headers when multiple providers are configured", async () => {
    const response = { result: { columns: [], rows: [] }, remainingOps: [] };
    const fetchFn = mockFetch(response);
    const providerTokens = {
      google: () => "google-token",
      github: () => "github-token",
    };
    const client = new ServerQueryClient("/api/dataset/query", fetchFn, undefined, providerTokens);

    await client.query(makeLookup("ds-1"));

    const calledHeaders = (fetchFn as ReturnType<typeof vi.fn>).mock.calls[0]![1]!.headers as Record<string, string>;
    expect(calledHeaders["X-Provider-Token-Google"]).toBe("google-token");
    expect(calledHeaders["X-Provider-Token-Github"]).toBe("github-token");
  });

  it("omits X-Provider-Token header when provider token function returns null", async () => {
    const response = { result: { columns: [], rows: [] }, remainingOps: [] };
    const fetchFn = mockFetch(response);
    const providerTokens = { google: () => null };
    const client = new ServerQueryClient("/api/dataset/query", fetchFn, undefined, providerTokens);

    await client.query(makeLookup("ds-1"));

    const calledHeaders = (fetchFn as ReturnType<typeof vi.fn>).mock.calls[0]![1]!.headers as Record<string, string>;
    expect(calledHeaders["X-Provider-Token-Google"]).toBeUndefined();
  });

  it("does not inject any provider token headers when providerTokens is not set", async () => {
    const response = { result: { columns: [], rows: [] }, remainingOps: [] };
    const fetchFn = mockFetch(response);
    const client = new ServerQueryClient("/api/dataset/query", fetchFn);

    await client.query(makeLookup("ds-1"));

    const calledHeaders = (fetchFn as ReturnType<typeof vi.fn>).mock.calls[0]![1]!.headers as Record<string, string>;
    const providerKeys = Object.keys(calledHeaders).filter(k => k.startsWith("X-Provider-Token-"));
    expect(providerKeys).toHaveLength(0);
  });
```

- [ ] **Step 2: Run tests to verify they fail**

```bash
yarn workspace @casehubio/pages-data test --reporter=verbose 2>&1 | grep -E "FAIL|PASS|Error|provider.*token|X-Provider"
```

Expected: 4 new tests FAIL (ServerQueryClient constructor doesn't accept 4th param yet).

- [ ] **Step 3: Extend `DataProviderConfig.serverQuery` type**

In `packages/pages-data/src/dataset/external/types.ts`, the `serverQuery` section currently reads (lines 142-145):

```typescript
  readonly serverQuery?: {
    readonly endpoint: string;
    readonly tokenFn?: () => string | null;
  };
```

Replace with:

```typescript
  readonly serverQuery?: {
    readonly endpoint: string;
    readonly tokenFn?: () => string | null;
    readonly providerTokens?: Record<string, () => string | null>;
  };
```

- [ ] **Step 4: Extend `ServerQueryClient` constructor and `query()` method**

In `packages/pages-data/src/dataset/external/providers/server-query.ts`, replace the class definition (lines 31–84) with:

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
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }

    if (this.providerTokens) {
      for (const [provider, fn] of Object.entries(this.providerTokens)) {
        const pt = fn();
        if (pt) {
          const capitalized = provider.charAt(0).toUpperCase() + provider.slice(1);
          headers[`X-Provider-Token-${capitalized}`] = pt;
        }
      }
    }

    let response: Response;
    try {
      response = await this.fetchFn(this.endpoint, {
        method: "POST",
        headers,
        body: JSON.stringify(lookup),
      });
    } catch (e) {
      throw new DataSetError(
        "FETCH_FAILED",
        `Server query failed for "${String(lookup.dataSetId)}": ${e instanceof Error ? e.message : String(e)}`,
        e,
      );
    }

    if (response.status === 401) {
      if (typeof document !== "undefined") {
        document.dispatchEvent(new CustomEvent("pages-auth-expired"));
      }
      throw new DataSetError("FETCH_FAILED", "Authentication expired");
    }

    if (!response.ok) {
      const text = await response.text().catch(() => "");
      throw new DataSetError(
        "FETCH_FAILED",
        `Server query failed for "${String(lookup.dataSetId)}": HTTP ${String(response.status)} ${text}`,
      );
    }

    const body = await response.json() as {
      result: ServerQueryResponse;
      remainingOps?: DataSetOp[];
    };
    return {
      dataset: toTypedDataSet(toDataSet(body.result)),
      remainingOps: body.remainingOps ?? [],
    };
  }
}
```

- [ ] **Step 5: Run tests to verify all pass**

```bash
yarn workspace @casehubio/pages-data test --reporter=verbose 2>&1 | grep -E "FAIL|PASS|✓|✗|provider.*token|X-Provider"
```

Expected: all tests PASS including the 4 new ones.

- [ ] **Step 6: Commit**

```bash
git add packages/pages-data/src/dataset/external/types.ts packages/pages-data/src/dataset/external/providers/server-query.ts packages/pages-data/src/dataset/external/providers/server-query.test.ts
git commit -m "feat(data): extend ServerQueryClient with provider token header injection Refs #797"
```

---

### Task 2: Thread `providerTokens` through the resolver

**Files:**
- Modify: `packages/pages-data/src/dataset/external/resolver.ts:110-114`
- Modify: `packages/pages-data/src/dataset/external/resolver.test.ts` (append new test)

**Interfaces:**
- Consumes: `DataProviderConfig.serverQuery.providerTokens` (from Task 1)
- Consumes: `ServerQueryClient(endpoint, fetchFn, tokenFn?, providerTokens?)` (from Task 1)

---

- [ ] **Step 1: Write failing test for resolver pass-through**

Find the existing `describe("resolveExternalDataSet"` block in `packages/pages-data/src/dataset/external/resolver.test.ts`. Locate the last `it(...)` test in the serverQuery section (search for `serverQuery` in the file). Append this test to the describe block (before the final closing `}`):

```typescript
  it("passes providerTokens from config to ServerQueryClient", async () => {
    const googleToken = vi.fn().mockReturnValue("google-access-token");
    const providerTokens = { google: googleToken };

    const ctx = makeCtx({
      providerConfig: {
        serverQuery: {
          endpoint: "/api/query",
          providerTokens,
        },
      },
      capabilities: { serverSideQuery: true, dataProviders: [], dataProxy: false, serverSideCache: false },
    });

    const mockFetchFn = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: () => Promise.resolve({ result: { columns: [], rows: [] }, remainingOps: [] }),
      text: () => Promise.resolve(""),
    });

    const def: ExternalDataSetDef = {
      uuid: dataSetId("ds-sq"),
      serverQuery: true,
      url: "/ignored",
    };

    await resolveExternalDataSet(def, ctx, undefined, mockFetchFn);

    // The fetch was called with X-Provider-Token-Google header
    const calledHeaders = mockFetchFn.mock.calls[0]![1]!.headers as Record<string, string>;
    expect(calledHeaders["X-Provider-Token-Google"]).toBe("google-access-token");
  });
```

- [ ] **Step 2: Run test to verify it fails**

```bash
yarn workspace @casehubio/pages-data test --reporter=verbose 2>&1 | grep -E "FAIL|PASS|providerTokens|passes provider"
```

Expected: new test FAIL (resolver doesn't pass `providerTokens` yet).

- [ ] **Step 3: Update resolver to pass `providerTokens`**

In `packages/pages-data/src/dataset/external/resolver.ts`, locate the `ServerQueryClient` constructor call (lines 110–114):

```typescript
    const client = new ServerQueryClient(
      config.endpoint,
      fetchFn ?? globalThis.fetch.bind(globalThis),
      config.tokenFn,
    );
```

Replace with:

```typescript
    const client = new ServerQueryClient(
      config.endpoint,
      fetchFn ?? globalThis.fetch.bind(globalThis),
      config.tokenFn,
      config.providerTokens,
    );
```

- [ ] **Step 4: Run all pages-data tests**

```bash
yarn workspace @casehubio/pages-data test --reporter=verbose 2>&1 | tail -20
```

Expected: all PASS.

- [ ] **Step 5: Commit**

```bash
git add packages/pages-data/src/dataset/external/resolver.ts packages/pages-data/src/dataset/external/resolver.test.ts
git commit -m "feat(data): thread providerTokens through resolver to ServerQueryClient Refs #797"
```

---

## Batch 2: Auth bridge — `SessionBridge.providerTokenFn()` factory

After this batch: `SessionBridge` exposes `providerTokenFn(provider)`, which returns a `() => string | null` closure that fetches and caches provider tokens from the platform, and all pages-auth tests pass.

### Task 3: Add `providerTokenFn()` to `SessionBridge`

**Files:**
- Modify: `packages/pages-auth/src/session/session-bridge.ts` (add `ProviderToken` interface, `providerCache` field, `providerTokenFn()` method, `fetchProviderToken()` method, update `clearSession()`)
- Modify: `packages/pages-auth/src/session/session-bridge.test.ts` (append new tests)

**Interfaces:**
- Produces: `SessionBridge.providerTokenFn(provider: string): () => string | null` — site authors call this to get a token function for a named provider

---

- [ ] **Step 1: Write failing tests for `providerTokenFn`**

Append these tests to `packages/pages-auth/src/session/session-bridge.test.ts`, inside the existing `describe('SessionBridge', ...)` block (before the final closing `}`):

```typescript
  describe('providerTokenFn', () => {
    it('returns null on first call before fetch resolves', () => {
      // Stub fetch to never resolve during this tick
      vi.stubGlobal('fetch', vi.fn().mockReturnValue(new Promise(() => {})));
      emitSessionCreated({ accessToken: 'jwt-abc', expiresAt: futureIso(3600) });

      const tokenFn = bridge.providerTokenFn('google');
      expect(tokenFn()).toBeNull();
    });

    it('returns cached token after fetchProviderToken resolves', async () => {
      emitSessionCreated({ accessToken: 'jwt-abc', expiresAt: futureIso(3600) });

      vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
        ok: true,
        json: () => Promise.resolve({
          accessToken: 'google-access-token',
          expiresAt: futureIso(3600),
        }),
      }));

      const tokenFn = bridge.providerTokenFn('google');
      // First call triggers async fetch, returns null
      expect(tokenFn()).toBeNull();
      // Wait for fetch to resolve
      await new Promise(resolve => setTimeout(resolve, 0));
      // Second call returns cached token
      expect(tokenFn()).toBe('google-access-token');
    });

    it('re-fetches when cached provider token is expired', async () => {
      emitSessionCreated({ accessToken: 'jwt-abc', expiresAt: futureIso(3600) });

      let callCount = 0;
      vi.stubGlobal('fetch', vi.fn().mockImplementation(() => {
        callCount++;
        return Promise.resolve({
          ok: true,
          json: () => Promise.resolve({
            accessToken: `token-${String(callCount)}`,
            expiresAt: callCount === 1 ? pastIso(1) : futureIso(3600),
          }),
        });
      }));

      const tokenFn = bridge.providerTokenFn('google');
      // Trigger first fetch
      tokenFn();
      await new Promise(resolve => setTimeout(resolve, 0));
      // Token is expired — calling again triggers re-fetch and returns null
      expect(tokenFn()).toBeNull();
      await new Promise(resolve => setTimeout(resolve, 0));
      // After re-fetch, returns fresh token
      expect(tokenFn()).toBe('token-2');
    });

    it('does not fetch when no session token is present', () => {
      const fetchMock = vi.fn();
      vi.stubGlobal('fetch', fetchMock);

      const tokenFn = bridge.providerTokenFn('google');
      tokenFn(); // no session → no fetch
      expect(fetchMock).not.toHaveBeenCalled();
    });

    it('clears provider cache on clearSession (via logout)', async () => {
      emitSessionCreated({ accessToken: 'jwt-abc', expiresAt: futureIso(3600) });

      vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
        ok: true,
        json: () => Promise.resolve({ accessToken: 'google-token', expiresAt: futureIso(3600) }),
      }));

      const tokenFn = bridge.providerTokenFn('google');
      tokenFn();
      await new Promise(resolve => setTimeout(resolve, 0));
      expect(tokenFn()).toBe('google-token');

      bridge.logout();
      expect(tokenFn()).toBeNull();
    });

    it('fetches token with Authorization header using session token', async () => {
      emitSessionCreated({ accessToken: 'jwt-abc', expiresAt: futureIso(3600) });

      const fetchMock = vi.fn().mockResolvedValue({
        ok: true,
        json: () => Promise.resolve({ accessToken: 'google-token', expiresAt: futureIso(3600) }),
      });
      vi.stubGlobal('fetch', fetchMock);

      bridge.providerTokenFn('google')();
      await new Promise(resolve => setTimeout(resolve, 0));

      expect(fetchMock).toHaveBeenCalledWith(
        '/api/connections/access-token/google',
        expect.objectContaining({
          headers: { Authorization: 'Bearer jwt-abc' },
        }),
      );
    });
  });
```

- [ ] **Step 2: Run tests to verify they fail**

```bash
yarn workspace @casehubio/pages-auth test --reporter=verbose 2>&1 | grep -E "FAIL|PASS|providerTokenFn|provider.*token"
```

Expected: 6 new tests FAIL (`providerTokenFn` does not exist yet).

- [ ] **Step 3: Add `ProviderToken` interface and `providerCache` field to `SessionBridge`**

In `packages/pages-auth/src/session/session-bridge.ts`, add the `ProviderToken` interface and `providerCache` field.

After the existing `interface StoredSession { ... }` block (around line 15), insert:

```typescript
interface ProviderToken {
  accessToken: string;
  expiresAt?: string;
}
```

Inside the `SessionBridge` class body, after the `private refreshTimer` field declaration (around line 25), add:

```typescript
  private readonly providerCache = new Map<string, ProviderToken>();
```

- [ ] **Step 4: Add `providerTokenFn()` and `fetchProviderToken()` methods**

In `packages/pages-auth/src/session/session-bridge.ts`, add two new methods to the `SessionBridge` class. Insert them after the `destroy()` method (around line 72):

```typescript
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
    } catch {
      /* silent — returns null until fetch succeeds */
    }
  }
```

- [ ] **Step 5: Clear provider cache in `clearSession()`**

In `packages/pages-auth/src/session/session-bridge.ts`, locate the `clearSession()` method (around line 139):

```typescript
  private clearSession(): void {
    this.cancelRefreshTimer();
    try {
      this.storageBackend?.removeItem(this.storageKey);
    } catch {
      /* storage unavailable */
    }
  }
```

Replace with:

```typescript
  private clearSession(): void {
    this.cancelRefreshTimer();
    this.providerCache.clear();
    try {
      this.storageBackend?.removeItem(this.storageKey);
    } catch {
      /* storage unavailable */
    }
  }
```

- [ ] **Step 6: Run all pages-auth tests**

```bash
yarn workspace @casehubio/pages-auth test --reporter=verbose 2>&1 | tail -20
```

Expected: all PASS including the 6 new providerTokenFn tests.

- [ ] **Step 7: Run full monorepo test suite**

```bash
yarn test 2>&1 | tail -30
```

Expected: all packages PASS.

- [ ] **Step 8: Commit**

```bash
git add packages/pages-auth/src/session/session-bridge.ts packages/pages-auth/src/session/session-bridge.test.ts
git commit -m "feat(auth): add SessionBridge.providerTokenFn() for provider-scoped token injection Refs #797"
```

---

## References

- `docs/specs/issue-797-provider-scoped-token-forwardi/2026-12-13-provider-scoped-token-forwarding-design.md` — design spec
- `packages/pages-data/src/dataset/external/types.ts:125` — `DataProviderConfig`
- `packages/pages-data/src/dataset/external/providers/server-query.ts:31` — `ServerQueryClient`
- `packages/pages-data/src/dataset/external/resolver.ts:110` — resolver `ServerQueryClient` construction
- `packages/pages-auth/src/session/session-bridge.ts` — `SessionBridge`
- `packages/pages-runtime/src/site.ts:306` — `serverQuery` spread (confirmed: no change needed)
- casehubio/casehub-pages#792 — session bridge (dependency, now done)
- casehubio/platform#1101 — `/api/connections/access-token/{provider}` endpoint
