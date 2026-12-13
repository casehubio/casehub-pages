# Auth Controller Complete Integration — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use
> subagent-driven-development (recommended) or executing-plans to
> implement this plan task-by-task. Each task follows TDD
> (test-driven-development) and uses ide-tooling for structural
> editing. Steps use checkbox (`- [ ]`) syntax for tracking.

**Spec:** `docs/specs/issue-813-research-agent-credential-reso/2026-12-13-agent-credential-resolution-research.md`
**Focal issue:** #814 — feat: complete auth-controller platform integration — static credentials, identity endpoint, completeOAuth cleanup
**Issue group:** #813, #814

**Goal:** Wire the three platform endpoints that were missing when auth-controller shipped (#791): static credential CRUD, the identity endpoint, and clean up the now-redundant completeOAuth fallback; also switch SessionBridge to the unified credential resolve endpoint.

**Architecture:** All work is in `packages/pages-auth`. Auth-controller gains four static credential topic handlers plus identity/static-credential data in `refresh()`. `completeOAuth` loses its 4xx fallback (platform#1096 is closed). `SessionBridge.fetchProviderToken` switches from the OAuth-only `/api/connections/access-token` endpoint to the unified `/api/credentials/resolve` endpoint.

**Tech Stack:** TypeScript, Vitest, Lit web components (pages-auth package)

## Global Constraints

- No new package dependencies — all changes are in `packages/pages-auth`
- All existing 226 tests must remain green
- Each `onTopic` case mirrors the existing passkey handler pattern: `withLoading` wrapper, `fetchJson`/`postJson`/`deleteJson`, `refresh()` after mutation
- `setProp` only sets properties that exist on the element — matches existing convention
- Run `yarn test` from workspace root; individual package: `yarn workspace @casehubio/pages-auth test`

---

## Batch 1: Auth controller gaps

### Task 1: Identity endpoint + static credentials list in refresh()

**Files:**
- Modify: `packages/pages-auth/src/controllers/auth-controller.ts`
- Modify: `packages/pages-auth/src/controllers/auth-controller.test.ts`

**Interfaces:**
- Produces: `refresh()` populates `profile` (`UserProfile`) and `staticCredentials` (`CredentialRecord[]`) on attached elements

- [ ] **Step 1: Write failing tests**

Add these tests to `auth-controller.test.ts` inside the `describe('AuthController', ...)` block, alongside the existing `attach()` test. Use the existing `mockFetchRoutes` / `makeEl` helpers.

```typescript
const PROFILE = {
  actorId: 'actor-1',
  displayName: 'Alice',
  email: 'alice@example.com',
  groups: [],
  tenancyId: 'tenant-1',
  authMethod: 'PASSWORD',
  userStatus: 'ACTIVE',
  connectedProviders: [],
  passkeyCount: 0,
  staticCredentialCount: 0,
};

const STATIC_CREDS = {
  credentials: [
    {
      credentialId: 'sc-1',
      name: 'My API Key',
      prefix: 'mak_',
      credentialType: 'API_KEY',
      credentialState: 'ACTIVE',
      createdAt: '2026-01-01T00:00:00Z',
      lastUsedAt: null,
      expiresAt: null,
      graceExpiresAt: null,
    },
  ],
};

describe('refresh() — identity and static credentials', () => {
  it('populates profile after attach', async () => {
    mockFetchRoutes(fetchMock, {
      'list-providers': PROVIDERS,
      'list-connections': CONNECTIONS,
      '/webauthn/credentials': NO_CREDENTIALS,
      '/identity/me': PROFILE,
      '/credentials/list': STATIC_CREDS,
    });
    const el = makeEl({ profile: null, staticCredentials: [] });
    controller.attach(el);
    await flushPromises();

    expect(prop(el, 'profile')).toEqual(PROFILE);
  });

  it('populates staticCredentials after attach', async () => {
    mockFetchRoutes(fetchMock, {
      'list-providers': PROVIDERS,
      'list-connections': CONNECTIONS,
      '/webauthn/credentials': NO_CREDENTIALS,
      '/identity/me': PROFILE,
      '/credentials/list': STATIC_CREDS,
    });
    const el = makeEl({ profile: null, staticCredentials: [] });
    controller.attach(el);
    await flushPromises();

    expect(prop(el, 'staticCredentials')).toEqual(STATIC_CREDS.credentials);
  });

  it('does not throw when identity or staticCredentials endpoint returns 404', async () => {
    // Partial failure — identity/static creds unreachable, core three succeed
    mockFetchRoutes(fetchMock, {
      'list-providers': PROVIDERS,
      'list-connections': CONNECTIONS,
      '/webauthn/credentials': NO_CREDENTIALS,
      // identity/me and credentials/list return 404 (not in routes — mockFetchRoutes returns 404)
    });
    const el = makeEl({ profile: null, staticCredentials: [] });
    controller.attach(el);
    await flushPromises();

    // No throw — partial failure is silent
    expect(prop(el, 'providers')).toEqual(PROVIDERS.providers);
    expect(prop(el, 'profile')).toBeNull(); // unchanged
  });
});
```

- [ ] **Step 2: Run tests to verify they fail**

```bash
yarn workspace @casehubio/pages-auth test --reporter=verbose 2>&1 | grep -A3 "identity and static"
```

Expected: 3 failing tests — `profile` and `staticCredentials` are never set.

- [ ] **Step 3: Add imports to auth-controller.ts**

Use `ide_edit_member` to add imports at the top of `auth-controller.ts`. Add:

```typescript
import type { UserProfile } from '../types/user-profile.js';
import type { CredentialRecord } from '../types/credential-record.js';
```

- [ ] **Step 4: Add ListStaticCredentialsResponse interface**

Alongside the existing `ListCredentialsResponse` interface in `auth-controller.ts`, add:

```typescript
interface ListStaticCredentialsResponse {
  credentials: CredentialRecord[];
}
```

Also add the identity response type (platform returns `UserProfile` directly):

```typescript
// UserProfile is imported — no wrapper interface needed; fetchJson<UserProfile>('/identity/me') works directly
```

- [ ] **Step 5: Extend refresh() to call identity and static credentials endpoints**

Replace the existing `refresh()` body using `ide_replace_member`. Current signature: `private async refresh(target?: Element): Promise<void>`.

New body:

```typescript
private async refresh(target?: Element): Promise<void> {
  const targets = target ? [target] : [...this.attached];
  const [providers, connections, credentials, identity, staticCreds] = await Promise.allSettled([
    this.fetchJson<ListProvidersResponse>('/connections/list-providers'),
    this.fetchJson<ListConnectionsResponse>('/connections/list-connections'),
    this.fetchJson<ListCredentialsResponse>('/webauthn/credentials'),
    this.fetchJson<UserProfile>('/identity/me'),
    this.fetchJson<ListStaticCredentialsResponse>('/credentials/list'),
  ]);

  for (const el of targets) {
    if (providers.status === 'fulfilled') setProp(el, 'providers', providers.value.providers);
    if (connections.status === 'fulfilled') setProp(el, 'connections', connections.value.connections);
    if (credentials.status === 'fulfilled') setProp(el, 'credentials', credentials.value.credentials);
    if (identity.status === 'fulfilled') setProp(el, 'profile', identity.value);
    if (staticCreds.status === 'fulfilled') setProp(el, 'staticCredentials', staticCreds.value.credentials);
  }

  // All core three failing signals backend unreachable — surface to callers.
  // Partial failures (identity/static creds endpoints) are silent.
  if ([providers, connections, credentials].every(r => r.status === 'rejected')) {
    const reason = (providers as PromiseRejectedResult).reason;
    throw reason instanceof Error ? reason : new Error('Failed to load auth data');
  }
}
```

- [ ] **Step 6: Run tests to verify they pass**

```bash
yarn workspace @casehubio/pages-auth test --reporter=verbose 2>&1 | grep -E "(PASS|FAIL|identity|staticCred)"
```

Expected: all 3 new tests PASS, existing tests unchanged.

- [ ] **Step 7: Commit**

```bash
git -C /Users/mdproctor/claude/casehub/pages add packages/pages-auth/src/controllers/
git -C /Users/mdproctor/claude/casehub/pages commit -m "feat(auth): add identity and static credential list to refresh()

Refs #814"
```

---

### Task 2: Static credential CRUD handlers

**Files:**
- Modify: `packages/pages-auth/src/controllers/auth-controller.ts`
- Modify: `packages/pages-auth/src/controllers/auth-controller.test.ts`

**Interfaces:**
- Consumes: `CreateCredentialRequest`, `CreatedCredentialDetail`, `PasteCredentialRequest` from `../types/credential-record.js`
- Produces: four new `AuthTopics` handled; elements receive `newCredential` and `newCredentialSecret` props after create/rotate/paste

- [ ] **Step 1: Write failing tests**

Add a new `describe` block in `auth-controller.test.ts`:

```typescript
const CREATED_DETAIL = {
  credential: {
    credentialId: 'sc-new',
    name: 'My Key',
    prefix: 'mk_',
    credentialType: 'API_KEY',
    credentialState: 'ACTIVE',
    createdAt: '2026-12-13T00:00:00Z',
    lastUsedAt: null,
    expiresAt: null,
    graceExpiresAt: null,
  },
  secret: 'mk_supersecret1234',
};

describe('static credential CRUD topics', () => {
  beforeEach(() => {
    mockFetchRoutes(fetchMock, {
      'list-providers': PROVIDERS,
      'list-connections': CONNECTIONS,
      '/webauthn/credentials': NO_CREDENTIALS,
      '/identity/me': {},
      '/credentials/list': { credentials: [] },
    });
  });

  it('CREDENTIAL_CREATE_REQUEST posts to /credentials/create and sets newCredentialSecret', async () => {
    fetchMock.mockImplementation((url: string, init?: RequestInit) => {
      if (typeof url === 'string' && url.includes('/credentials/create') && (init?.method === 'POST')) {
        return Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve(CREATED_DETAIL) });
      }
      return Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve({}) });
    });

    const el = makeEl({ loading: false, error: null, newCredential: null, newCredentialSecret: null, staticCredentials: [] });
    controller.attach(el);
    await flushPromises();

    emitPagesEventOn(el, AuthTopics.CREDENTIAL_CREATE_REQUEST, {
      name: 'My Key',
      credentialType: 'API_KEY',
      expiresAt: null,
    });
    await flushPromises();

    expect(prop(el, 'newCredential')).toEqual(CREATED_DETAIL.credential);
    expect(prop(el, 'newCredentialSecret')).toBe('mk_supersecret1234');
  });

  it('CREDENTIAL_ROTATE posts to /credentials/rotate/{id} and sets newCredentialSecret', async () => {
    fetchMock.mockImplementation((url: string, init?: RequestInit) => {
      if (typeof url === 'string' && url.includes('/credentials/rotate/sc-1') && (init?.method === 'POST')) {
        return Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve(CREATED_DETAIL) });
      }
      return Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve({}) });
    });

    const el = makeEl({ loading: false, error: null, newCredential: null, newCredentialSecret: null, staticCredentials: [] });
    controller.attach(el);
    await flushPromises();

    emitPagesEventOn(el, AuthTopics.CREDENTIAL_ROTATE, { credentialId: 'sc-1' });
    await flushPromises();

    expect(prop(el, 'newCredentialSecret')).toBe('mk_supersecret1234');
  });

  it('CREDENTIAL_REVOKE sends DELETE to /credentials/revoke/{id} and refreshes', async () => {
    let deleteCalled = false;
    fetchMock.mockImplementation((url: string, init?: RequestInit) => {
      if (typeof url === 'string' && url.includes('/credentials/revoke/sc-1') && init?.method === 'DELETE') {
        deleteCalled = true;
      }
      return Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve({}) });
    });

    const el = makeEl({ loading: false, staticCredentials: [] });
    controller.attach(el);
    await flushPromises();

    emitPagesEventOn(el, AuthTopics.CREDENTIAL_REVOKE, { credentialId: 'sc-1' });
    await flushPromises();

    expect(deleteCalled).toBe(true);
  });

  it('CREDENTIAL_PASTE_REQUEST posts to /credentials/paste and sets newCredentialSecret', async () => {
    fetchMock.mockImplementation((url: string, init?: RequestInit) => {
      if (typeof url === 'string' && url.includes('/credentials/paste') && init?.method === 'POST') {
        return Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve(CREATED_DETAIL) });
      }
      return Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve({}) });
    });

    const el = makeEl({ loading: false, error: null, newCredential: null, newCredentialSecret: null, staticCredentials: [] });
    controller.attach(el);
    await flushPromises();

    emitPagesEventOn(el, AuthTopics.CREDENTIAL_PASTE_REQUEST, {
      providerKey: 'github',
      name: 'GitHub PAT',
      credentialType: 'PAT',
      secret: 'ghp_abc123',
      expiresAt: null,
    });
    await flushPromises();

    expect(prop(el, 'newCredentialSecret')).toBe('mk_supersecret1234');
  });
});
```

- [ ] **Step 2: Run tests to verify they fail**

```bash
yarn workspace @casehubio/pages-auth test --reporter=verbose 2>&1 | grep -E "(PASS|FAIL|CRUD|CREATE_REQUEST|ROTATE|REVOKE|PASTE)"
```

Expected: 4 new tests failing.

- [ ] **Step 3: Add imports for credential types**

In `auth-controller.ts`, add to the import block:

```typescript
import type { CreateCredentialRequest, CreatedCredentialDetail, PasteCredentialRequest } from '../types/credential-record.js';
```

- [ ] **Step 4: Add four private handler methods**

Use `ide_insert_member` to add after `handlePasskeyRevoke`. Each follows the same `withLoading` + http + `refresh()` pattern:

```typescript
private async handleCredentialCreate(payload: CreateCredentialRequest, el: Element): Promise<void> {
  await this.withLoading(el, async () => {
    const { credential, secret } = await this.postJson<CreatedCredentialDetail>('/credentials/create', payload);
    setProp(el, 'newCredential', credential);
    setProp(el, 'newCredentialSecret', secret);
    await this.refresh();
  });
}

private async handleCredentialRotate(payload: { credentialId: string }, el: Element): Promise<void> {
  await this.withLoading(el, async () => {
    const { credential, secret } = await this.postJson<CreatedCredentialDetail>(
      `/credentials/rotate/${encodeURIComponent(payload.credentialId)}`,
      {},
    );
    setProp(el, 'newCredential', credential);
    setProp(el, 'newCredentialSecret', secret);
    await this.refresh();
  });
}

private async handleCredentialRevoke(payload: { credentialId: string }, el: Element): Promise<void> {
  await this.withLoading(el, async () => {
    await this.deleteJson(`/credentials/revoke/${encodeURIComponent(payload.credentialId)}`);
    await this.refresh();
  });
}

private async handleCredentialPaste(payload: PasteCredentialRequest, el: Element): Promise<void> {
  await this.withLoading(el, async () => {
    const { credential, secret } = await this.postJson<CreatedCredentialDetail>('/credentials/paste', payload);
    setProp(el, 'newCredential', credential);
    setProp(el, 'newCredentialSecret', secret);
    await this.refresh();
  });
}
```

- [ ] **Step 5: Wire handlers into onTopic() switch**

Use `ide_replace_member` to update `onTopic()`. Add four cases after the existing `PASSKEY_REVOKE` case:

```typescript
case AuthTopics.CREDENTIAL_CREATE_REQUEST:
  return this.handleCredentialCreate(payload as CreateCredentialRequest, el);
case AuthTopics.CREDENTIAL_ROTATE:
  return this.handleCredentialRotate(payload as { credentialId: string }, el);
case AuthTopics.CREDENTIAL_REVOKE:
  return this.handleCredentialRevoke(payload as { credentialId: string }, el);
case AuthTopics.CREDENTIAL_PASTE_REQUEST:
  return this.handleCredentialPaste(payload as PasteCredentialRequest, el);
```

- [ ] **Step 6: Run tests to verify they pass**

```bash
yarn workspace @casehubio/pages-auth test --reporter=verbose 2>&1 | grep -E "(PASS|FAIL|CRUD|credential)"
```

Expected: all 4 new tests PASS, full suite green.

- [ ] **Step 7: Commit**

```bash
git -C /Users/mdproctor/claude/casehub/pages add packages/pages-auth/src/controllers/
git -C /Users/mdproctor/claude/casehub/pages commit -m "feat(auth): add static credential CRUD handlers to AuthController

Refs #814"
```

---

### Task 3: completeOAuth fallback removal

**Files:**
- Modify: `packages/pages-auth/src/controllers/auth-controller.ts`
- Modify: `packages/pages-auth/src/controllers/auth-controller.test.ts`

**Interfaces:**
- No interface changes — `completeOAuth` signature unchanged

- [ ] **Step 1: Write a failing test**

Find the existing `completeOAuth` tests in `auth-controller.test.ts` (search for `completeOAuth` or `OAUTH_COMPLETE`). Add a test verifying that a 4xx now surfaces as an error on the element rather than silently falling back:

```typescript
describe('completeOAuth — 4xx no longer swallowed', () => {
  it('surfaces HTTP 400 from /social-auth/callback as element error', async () => {
    fetchMock.mockImplementation((url: string) => {
      if (typeof url === 'string' && url.includes('list-providers')) {
        return Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve(PROVIDERS) });
      }
      if (typeof url === 'string' && url.includes('list-connections')) {
        return Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve(CONNECTIONS) });
      }
      if (typeof url === 'string' && url.includes('/webauthn/credentials')) {
        return Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve(NO_CREDENTIALS) });
      }
      if (typeof url === 'string' && url.includes('/identity/me')) {
        return Promise.resolve({ ok: false, status: 404, json: () => Promise.resolve({}) });
      }
      if (typeof url === 'string' && url.includes('/credentials/list')) {
        return Promise.resolve({ ok: false, status: 404, json: () => Promise.resolve({}) });
      }
      if (typeof url === 'string' && url.includes('/social-auth/callback')) {
        return Promise.resolve({ ok: false, status: 400, json: () => Promise.resolve({ error: 'bad_code' }) });
      }
      return Promise.resolve({ ok: false, status: 404, json: () => Promise.resolve({}) });
    });

    // Stub OAuthFlowController to return a code immediately
    const { OAuthFlowController } = await import('../controllers/oauth-flow-controller.js');
    vi.spyOn(OAuthFlowController.prototype, 'start').mockResolvedValue({
      code: 'bad-code',
      state: 'state-abc',
    });

    const el = makeEl({ loading: false, error: null });
    controller.attach(el);
    await flushPromises();

    emitPagesEventOn(el, AuthTopics.CONNECT, { provider: 'github' });
    await flushPromises();

    // Error must surface on element — not silently swallowed
    expect(prop(el, 'error')).toMatch(/HTTP 400/);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

```bash
yarn workspace @casehubio/pages-auth test --reporter=verbose 2>&1 | grep -A3 "4xx no longer"
```

Expected: FAIL — the current code swallows the 4xx and element error remains null.

- [ ] **Step 3: Remove the try-catch fallback from completeOAuth**

Use `ide_replace_member` to replace the `completeOAuth` method body:

```typescript
private async completeOAuth(
  provider: string,
  code: string,
  state: string,
  el: Element,
): Promise<void> {
  const session = await this.postJson<AuthSessionCreatedDetail>('/social-auth/callback', {
    provider,
    code,
    state,
  });
  emitPagesEvent(el, 'auth.session-created', session);
}
```

The try-catch fallback and the `AuthTopics.OAUTH_COMPLETE` emit are removed. Platform#1096 is closed — the endpoint is live.

- [ ] **Step 4: Run tests to verify they pass**

```bash
yarn workspace @casehubio/pages-auth test --reporter=verbose
```

Expected: new test PASS, all existing tests green.

- [ ] **Step 5: Commit**

```bash
git -C /Users/mdproctor/claude/casehub/pages add packages/pages-auth/src/controllers/
git -C /Users/mdproctor/claude/casehub/pages commit -m "fix(auth): remove stale completeOAuth 4xx fallback (platform#1096 closed)

Refs #814"
```

---

## Batch 2: SessionBridge credential resolve endpoint

### Task 4: Switch fetchProviderToken to unified resolve endpoint

**Files:**
- Modify: `packages/pages-auth/src/session/session-bridge.ts`
- Modify: `packages/pages-auth/src/session/session-bridge.test.ts`

**Interfaces:**
- `providerTokenFn(provider)` API unchanged — only backing HTTP call changes

**Pre-task verification:** Run the full session-bridge test suite first. Confirm the existing test "treats missing expiresAt in server response as non-expiring token" (line 569) is already PASS. If it fails, the `isExpired` logic needs fixing before the URL change.

```bash
yarn workspace @casehubio/pages-auth test session-bridge --reporter=verbose 2>&1 | grep "expiresAt"
```

- [ ] **Step 1: Update the existing URL assertion test to expect the new endpoint**

In `session-bridge.test.ts`, find the test "fetches token with Authorization header using session token" (line 503). This test currently asserts:

```typescript
expect(fetchMock).toHaveBeenCalledWith(
  '/api/connections/access-token/google',
  expect.objectContaining({
    headers: { Authorization: 'Bearer jwt-abc' },
  }),
);
```

Change it to assert the new URL:

```typescript
expect(fetchMock).toHaveBeenCalledWith(
  '/api/credentials/resolve/google',
  expect.objectContaining({
    headers: { Authorization: 'Bearer jwt-abc' },
  }),
);
```

This test will now fail (it's the failing test for TDD).

- [ ] **Step 2: Run test to confirm it fails**

```bash
yarn workspace @casehubio/pages-auth test session-bridge --reporter=verbose 2>&1 | grep -A3 "Authorization header"
```

Expected: FAIL — still calling the old URL.

- [ ] **Step 3: Update the URL in fetchProviderToken**

Use `ide_replace_member` on `fetchProviderToken` in `session-bridge.ts`. Change the fetch URL from:

```typescript
`${this.baseUrl}/api/connections/access-token/${encodeURIComponent(provider)}`
```

to:

```typescript
`${this.baseUrl}/api/credentials/resolve/${encodeURIComponent(provider)}`
```

Full updated method (for reference — only the URL line changes):

```typescript
private async fetchProviderToken(provider: string): Promise<void> {
  if (this.providerFetchInFlight.has(provider)) return;
  this.providerFetchInFlight.add(provider);
  const sessionToken = this.readToken();
  if (!sessionToken) {
    this.providerFetchInFlight.delete(provider);
    return;
  }
  try {
    const res = await fetch(
      `${this.baseUrl}/api/credentials/resolve/${encodeURIComponent(provider)}`,
      { headers: { Authorization: `Bearer ${sessionToken}` } },
    );
    if (!res.ok) return;
    const body = await res.json() as ProviderToken;
    if (!this.readToken()) return;
    this.providerCache.set(provider, body);
  } catch {
    /* silent — returns null until fetch succeeds */
  } finally {
    this.providerFetchInFlight.delete(provider);
  }
}
```

- [ ] **Step 4: Run full session-bridge suite to verify all tests pass**

```bash
yarn workspace @casehubio/pages-auth test session-bridge --reporter=verbose
```

Expected: all tests PASS including the updated URL assertion and the existing "treats missing expiresAt" test.

- [ ] **Step 5: Run full package suite**

```bash
yarn workspace @casehubio/pages-auth test
```

Expected: all 226+ tests green.

- [ ] **Step 6: Commit**

```bash
git -C /Users/mdproctor/claude/casehub/pages add packages/pages-auth/src/session/
git -C /Users/mdproctor/claude/casehub/pages commit -m "feat(auth): switch SessionBridge to unified credential resolve endpoint

Replaces /api/connections/access-token/{provider} with
/api/credentials/resolve/{provider}, which covers both OAuth tokens
and static credentials. No API surface change.

Refs #813 #814"
```

---

## References

- `docs/specs/issue-813-research-agent-credential-reso/2026-12-13-agent-credential-resolution-research.md` — research spec this plan implements
- `packages/pages-auth/src/controllers/auth-controller.ts` — primary implementation file
- `packages/pages-auth/src/controllers/auth-controller.test.ts` — existing test patterns
- `packages/pages-auth/src/session/session-bridge.ts:99-132` — `providerTokenFn`, `fetchProviderToken`
- `packages/pages-auth/src/session/session-bridge.test.ts:503-521, 569-583` — URL and expiresAt tests
- `packages/pages-auth/src/topics.ts` — topic constants (CREDENTIAL_CREATE_REQUEST etc.)
- `packages/pages-auth/src/types/credential-record.ts` — `CreateCredentialRequest`, `CreatedCredentialDetail`, `PasteCredentialRequest`
- `packages/pages-auth/src/types/user-profile.ts` — `UserProfile`
- casehubio/casehub-pages#813 — research issue (credential resolution strategy)
- casehubio/casehub-pages#814 — focal issue
- casehubio/casehub-pages#791 — original auth-controller (gaps identified here)
