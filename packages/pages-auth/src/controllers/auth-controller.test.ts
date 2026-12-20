import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { AuthController } from './auth-controller.js';
import { AuthTopics } from '../topics.js';

function makeEl(props: Record<string, unknown> = {}): Element {
  const el = document.createElement('div');
  for (const [k, v] of Object.entries(props)) {
    Object.defineProperty(el, k, { value: v, writable: true, configurable: true });
  }
  return el;
}

function emitPagesEventOn(el: Element, topic: string, payload: unknown): void {
  el.dispatchEvent(
    new CustomEvent('pages-event', {
      bubbles: true,
      composed: true,
      detail: { topic, payload },
    }),
  );
}

async function flushPromises(rounds = 5): Promise<void> {
  for (let i = 0; i < rounds; i++) {
    await new Promise(resolve => setTimeout(resolve, 0));
  }
}

function prop(el: Element, name: string): unknown {
  return (el as unknown as Record<string, unknown>)[name];
}

type FetchMock = ReturnType<typeof vi.fn>;

function mockFetchRoutes(
  fetchMock: FetchMock,
  routes: Record<string, unknown>,
): void {
  fetchMock.mockImplementation((url: string) => {
    for (const [pattern, body] of Object.entries(routes)) {
      if (url.includes(pattern)) {
        return Promise.resolve({
          ok: true,
          status: 200,
          json: () => Promise.resolve(body),
        });
      }
    }
    return Promise.resolve({
      ok: false,
      status: 404,
      json: () => Promise.resolve({}),
    });
  });
}

const PROVIDERS = { providers: [
  { providerId: 'google', displayName: 'Google', type: 'oauth', scopes: ['openid', 'email', 'profile'] },
  { providerId: 'github', displayName: 'GitHub', type: 'oauth', scopes: ['read:user', 'user:email'] },
]};
const CONNECTIONS = { connections: [{ provider: 'google', status: 'CONNECTED', grantedScopes: [], missingScopes: [], connectedAt: null }] };
const NO_CREDENTIALS = { credentials: [] };
const ONE_CREDENTIAL = {
  credentials: [
    {
      credentialId: 'cred-1',
      displayName: 'My Key',
      transports: ['internal'],
      discoverable: true,
      createdAt: '2024-01-01T00:00:00Z',
      lastUsedAt: null,
    },
  ],
};

describe('AuthController', () => {
  let controller: AuthController;
  let fetchMock: FetchMock;

  beforeEach(() => {
    fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    controller = new AuthController({ baseUrl: '/api', expectedOrigin: 'http://localhost' });
  });

  afterEach(() => {
    controller.destroy();
    vi.restoreAllMocks();
  });

  describe('attach / detach', () => {
    it('attach() triggers initial data load and sets properties', async () => {
      mockFetchRoutes(fetchMock, {
        'list-providers': PROVIDERS,
        'list-connections': CONNECTIONS,
        '/webauthn/credentials': NO_CREDENTIALS,
      });

      const el = makeEl({ providers: [], connections: [], credentials: [] });
      controller.attach(el);
      await flushPromises();

      expect(prop(el, 'providers')).toEqual(PROVIDERS.providers);
      expect(prop(el, 'connections')).toHaveLength(1);
      expect(prop(el, 'credentials')).toEqual([]);
    });

    it('attach() skips properties not present on element', async () => {
      mockFetchRoutes(fetchMock, {
        'list-providers': PROVIDERS,
        'list-connections': CONNECTIONS,
        '/webauthn/credentials': NO_CREDENTIALS,
      });

      const el = makeEl(); // no matching props
      controller.attach(el);
      await flushPromises();

      // No properties should have been added
      expect(prop(el, 'providers')).toBeUndefined();
    });

    it('attach() twice returns a detach fn without double-registering', async () => {
      mockFetchRoutes(fetchMock, {
        'list-providers': PROVIDERS,
        'list-connections': CONNECTIONS,
        '/webauthn/credentials': NO_CREDENTIALS,
      });

      const el = makeEl({ providers: [] });
      controller.attach(el);
      controller.attach(el); // second attach is a no-op
      await flushPromises();

      // Initial refresh called once (second attach ignored)
      expect(fetchMock).toHaveBeenCalledTimes(5); // 5 parallel fetches (providers, connections, webauthn, identity, staticCreds)
    });

    it('detach() stops event processing', async () => {
      mockFetchRoutes(fetchMock, {
        'list-providers': PROVIDERS,
        'list-connections': CONNECTIONS,
        '/webauthn/credentials': NO_CREDENTIALS,
        '/connections/disconnect': {},
      });

      const el = makeEl({ connections: [] });
      controller.attach(el);
      await flushPromises();

      const fetchCallCount = fetchMock.mock.calls.length;
      controller.detach(el);

      emitPagesEventOn(el, AuthTopics.DISCONNECT, { provider: 'google' });
      await flushPromises();

      // No new fetches after detach
      expect(fetchMock.mock.calls.length).toBe(fetchCallCount);
    });

    it('detach() fn returned from attach() works', async () => {
      mockFetchRoutes(fetchMock, {
        'list-providers': PROVIDERS,
        'list-connections': CONNECTIONS,
        '/webauthn/credentials': NO_CREDENTIALS,
      });

      const el = makeEl({});
      const cleanup = controller.attach(el);
      await flushPromises();

      cleanup();
      expect(controller['attached'].has(el)).toBe(false);
    });
  });

  describe('OAuth connection flow', () => {
    it('handles CONNECT: fetches auth URL, starts popup, calls callback', async () => {
      const fakePopup = { closed: false, close: vi.fn() } as unknown as Window;
      vi.stubGlobal('open', vi.fn().mockReturnValue(fakePopup));

      fetchMock.mockImplementation((url: string, opts?: RequestInit) => {
        if (url.includes('/social-auth/authorize/google')) {
          return Promise.resolve({
            ok: true,
            json: () => Promise.resolve({ authorizationUrl: 'https://accounts.google.com/o/oauth2/auth?state=xyz', state: 'xyz' }),
          });
        }
        if (url.includes('/social-auth/callback') && opts?.method === 'POST') {
          return Promise.resolve({
            ok: true,
            json: () => Promise.resolve({ accessToken: 'jwt-session-1', expiresAt: '2026-01-01T00:00:00Z' }),
          });
        }
        if (url.includes('list-providers')) return Promise.resolve({ ok: true, json: () => Promise.resolve(PROVIDERS) });
        if (url.includes('list-connections')) return Promise.resolve({ ok: true, json: () => Promise.resolve(CONNECTIONS) });
        if (url.includes('/webauthn/credentials')) return Promise.resolve({ ok: true, json: () => Promise.resolve(NO_CREDENTIALS) });
        return Promise.resolve({ ok: false, status: 404, json: () => Promise.resolve({}) });
      });

      const el = makeEl({ loading: false, error: null, connections: [] });
      let sessionEvent: CustomEvent | null = null;
      el.addEventListener('pages-event', e => {
        if ((e as CustomEvent).detail?.topic === 'auth.session-created') sessionEvent = e as CustomEvent;
      });

      controller.attach(el);
      await flushPromises();

      emitPagesEventOn(el, AuthTopics.CONNECT, { provider: 'google' });

      // Flush so the authorize fetch resolves and oauthFlow.start() sets up its listener
      await flushPromises();

      // Simulate OAuth popup completing (must arrive after oauthFlow.start() is waiting)
      window.dispatchEvent(
        new MessageEvent('message', {
          data: { type: 'oauth-callback', code: 'auth-code-123', state: 'xyz' },
          origin: 'http://localhost',
        }),
      );

      // Flush remaining: OAuthFlow resolve → completeOAuth → callback fetch → refresh
      await flushPromises();

      expect(prop(el, 'loading')).toBe(false);
      expect(sessionEvent).not.toBeNull();
      expect((sessionEvent!.detail.payload as { accessToken: string }).accessToken).toBe('jwt-session-1');
    });

    it('propagates refreshToken from callback in session-created event (Apple OAuth path)', async () => {
      const fakePopup = { closed: false, close: vi.fn() } as unknown as Window;
      vi.stubGlobal('open', vi.fn().mockReturnValue(fakePopup));

      fetchMock.mockImplementation((url: string, opts?: RequestInit) => {
        if (url.includes('/social-auth/authorize/apple')) {
          return Promise.resolve({
            ok: true,
            json: () => Promise.resolve({ authorizationUrl: 'https://appleid.apple.com/auth?state=abc', state: 'abc' }),
          });
        }
        if (url.includes('/social-auth/callback') && opts?.method === 'POST') {
          return Promise.resolve({
            ok: true,
            json: () => Promise.resolve({
              accessToken: 'apple-jwt',
              expiresAt: '2026-06-01T00:00:00Z',
              refreshToken: 'apple-refresh-token',
            }),
          });
        }
        if (url.includes('list-providers')) return Promise.resolve({ ok: true, json: () => Promise.resolve(PROVIDERS) });
        if (url.includes('list-connections')) return Promise.resolve({ ok: true, json: () => Promise.resolve(CONNECTIONS) });
        if (url.includes('/webauthn/credentials')) return Promise.resolve({ ok: true, json: () => Promise.resolve(NO_CREDENTIALS) });
        return Promise.resolve({ ok: false, status: 404, json: () => Promise.resolve({}) });
      });

      const el = makeEl({ loading: false, error: null, connections: [] });
      let sessionEvent: CustomEvent | null = null;
      el.addEventListener('pages-event', e => {
        if ((e as CustomEvent).detail?.topic === 'auth.session-created') sessionEvent = e as CustomEvent;
      });

      controller.attach(el);
      await flushPromises();

      emitPagesEventOn(el, AuthTopics.CONNECT, { provider: 'apple' });
      await flushPromises();

      window.dispatchEvent(
        new MessageEvent('message', {
          data: { type: 'oauth-callback', code: 'apple-auth-code', state: 'abc' },
          origin: 'http://localhost',
        }),
      );
      await flushPromises();

      expect(sessionEvent).not.toBeNull();
      const payload = sessionEvent!.detail.payload as { accessToken: string; refreshToken?: string };
      expect(payload.accessToken).toBe('apple-jwt');
      expect(payload.refreshToken).toBe('apple-refresh-token');
    });

    it('completeOAuth: 5xx from callback sets error on element (not swallowed)', async () => {
      const fakePopup = { closed: false, close: vi.fn() } as unknown as Window;
      vi.stubGlobal('open', vi.fn().mockReturnValue(fakePopup));

      fetchMock.mockImplementation((url: string, opts?: RequestInit) => {
        if (url.includes('/social-auth/authorize/google')) {
          return Promise.resolve({ ok: true, json: () => Promise.resolve({ authorizationUrl: 'https://example.com?state=xyz', state: 'xyz' }) });
        }
        if (url.includes('/social-auth/callback') && opts?.method === 'POST') {
          return Promise.resolve({ ok: false, status: 500, json: () => Promise.resolve({}) });
        }
        if (url.includes('list-providers')) return Promise.resolve({ ok: true, json: () => Promise.resolve(PROVIDERS) });
        if (url.includes('list-connections')) return Promise.resolve({ ok: true, json: () => Promise.resolve(CONNECTIONS) });
        if (url.includes('/webauthn/credentials')) return Promise.resolve({ ok: true, json: () => Promise.resolve(NO_CREDENTIALS) });
        return Promise.resolve({ ok: false, status: 404, json: () => Promise.resolve({}) });
      });

      const el = makeEl({ loading: false, error: null });
      controller.attach(el);
      await flushPromises();

      emitPagesEventOn(el, AuthTopics.CONNECT, { provider: 'google' });
      await flushPromises();

      window.dispatchEvent(new MessageEvent('message', {
        data: { type: 'oauth-callback', code: 'code', state: 'xyz' },
        origin: 'http://localhost',
      }));
      await flushPromises();

      expect(prop(el, 'error')).toMatch(/HTTP 500/);
      expect(prop(el, 'loading')).toBe(false);
    });

    it('completeOAuth: 4xx from callback surfaces as error (platform#1096 closed)', async () => {
      const fakePopup = { closed: false, close: vi.fn() } as unknown as Window;
      vi.stubGlobal('open', vi.fn().mockReturnValue(fakePopup));

      fetchMock.mockImplementation((url: string, opts?: RequestInit) => {
        if (url.includes('/social-auth/authorize/google')) {
          return Promise.resolve({ ok: true, json: () => Promise.resolve({ authorizationUrl: 'https://example.com?state=xyz', state: 'xyz' }) });
        }
        if (url.includes('/social-auth/callback') && opts?.method === 'POST') {
          return Promise.resolve({ ok: false, status: 404, json: () => Promise.resolve({}) });
        }
        if (url.includes('list-providers')) return Promise.resolve({ ok: true, json: () => Promise.resolve(PROVIDERS) });
        if (url.includes('list-connections')) return Promise.resolve({ ok: true, json: () => Promise.resolve(CONNECTIONS) });
        if (url.includes('/webauthn/credentials')) return Promise.resolve({ ok: true, json: () => Promise.resolve(NO_CREDENTIALS) });
        return Promise.resolve({ ok: false, status: 404, json: () => Promise.resolve({}) });
      });

      const el = makeEl({ loading: false, error: null });
      let oauthCompleteEvent: CustomEvent | null = null;
      el.addEventListener('pages-event', e => {
        if ((e as CustomEvent).detail?.topic === 'oauth.complete') oauthCompleteEvent = e as CustomEvent;
      });

      controller.attach(el);
      await flushPromises();

      emitPagesEventOn(el, AuthTopics.CONNECT, { provider: 'google' });
      await flushPromises();

      window.dispatchEvent(new MessageEvent('message', {
        data: { type: 'oauth-callback', code: 'code', state: 'xyz' },
        origin: 'http://localhost',
      }));
      await flushPromises();

      // 4xx now surfaces as error — no silent fallback
      expect(prop(el, 'error')).toMatch(/HTTP 404/);
      expect(oauthCompleteEvent).toBeNull();
    });

    it('handles CONNECT error: sets error on element', async () => {
      fetchMock.mockImplementation((url: string) => {
        if (url.includes('list-providers')) return Promise.resolve({ ok: true, json: () => Promise.resolve(PROVIDERS) });
        if (url.includes('list-connections')) return Promise.resolve({ ok: true, json: () => Promise.resolve(CONNECTIONS) });
        if (url.includes('/webauthn/credentials')) return Promise.resolve({ ok: true, json: () => Promise.resolve(NO_CREDENTIALS) });
        // authorize endpoint fails
        return Promise.resolve({ ok: false, status: 503, json: () => Promise.resolve({}) });
      });

      const el = makeEl({ loading: false, error: null });
      controller.attach(el);
      await flushPromises();

      emitPagesEventOn(el, AuthTopics.CONNECT, { provider: 'google' });
      await flushPromises();

      expect(prop(el, 'error')).toMatch(/HTTP 503/);
      expect(prop(el, 'loading')).toBe(false);
    });

    it('handles DISCONNECT: calls disconnect endpoint and refreshes', async () => {
      let disconnectCalled = false;

      fetchMock.mockImplementation((url: string, opts?: RequestInit) => {
        if (url.includes('/connections/disconnect/google') && opts?.method === 'POST') {
          disconnectCalled = true;
          return Promise.resolve({ ok: true, json: () => Promise.resolve({}) });
        }
        if (url.includes('list-providers')) return Promise.resolve({ ok: true, json: () => Promise.resolve(PROVIDERS) });
        if (url.includes('list-connections')) return Promise.resolve({ ok: true, json: () => Promise.resolve({ connections: [] }) });
        if (url.includes('/webauthn/credentials')) return Promise.resolve({ ok: true, json: () => Promise.resolve(NO_CREDENTIALS) });
        return Promise.resolve({ ok: false, status: 404, json: () => Promise.resolve({}) });
      });

      const el = makeEl({ loading: false, error: null, connections: CONNECTIONS.connections });
      controller.attach(el);
      await flushPromises();

      emitPagesEventOn(el, AuthTopics.DISCONNECT, { provider: 'google' });
      await flushPromises();

      expect(disconnectCalled).toBe(true);
      expect(prop(el, 'connections')).toEqual([]);
    });

    it('passes connectionName in OAuth callback body when provided', async () => {
      const fakePopup = { closed: false, close: vi.fn() } as unknown as Window;
      vi.stubGlobal('open', vi.fn().mockReturnValue(fakePopup));

      let callbackBody: Record<string, unknown> | null = null;
      fetchMock.mockImplementation((url: string, opts?: RequestInit) => {
        if (url.includes('/social-auth/authorize/google')) {
          return Promise.resolve({ ok: true, json: () => Promise.resolve({ authorizationUrl: 'https://accounts.google.com?state=xyz', state: 'xyz' }) });
        }
        if (url.includes('/social-auth/callback') && opts?.method === 'POST') {
          callbackBody = JSON.parse(opts!.body as string);
          return Promise.resolve({ ok: true, json: () => Promise.resolve({ accessToken: 'tok', expiresAt: '2026-12-31' }) });
        }
        if (url.includes('list-providers')) return Promise.resolve({ ok: true, json: () => Promise.resolve(PROVIDERS) });
        if (url.includes('list-connections')) return Promise.resolve({ ok: true, json: () => Promise.resolve(CONNECTIONS) });
        if (url.includes('/webauthn/credentials')) return Promise.resolve({ ok: true, json: () => Promise.resolve(NO_CREDENTIALS) });
        return Promise.resolve({ ok: false, status: 404, json: () => Promise.resolve({}) });
      });

      const el = makeEl({ loading: false, error: null, connections: [] });
      controller.attach(el);
      await flushPromises();

      emitPagesEventOn(el, AuthTopics.CONNECT, { provider: 'google', connectionName: 'work' });
      await flushPromises();

      window.dispatchEvent(new MessageEvent('message', {
        data: { type: 'oauth-callback', code: 'code-123', state: 'xyz' },
        origin: 'http://localhost',
      }));
      await flushPromises();

      expect(callbackBody).not.toBeNull();
      expect(callbackBody!.connectionName).toBe('work');
    });

    it('calls named disconnect endpoint when connectionName provided', async () => {
      let disconnectUrl = '';

      fetchMock.mockImplementation((url: string, opts?: RequestInit) => {
        if (url.includes('/connections/disconnect/') && opts?.method === 'POST') {
          disconnectUrl = url;
          return Promise.resolve({ ok: true, json: () => Promise.resolve({}) });
        }
        if (url.includes('list-providers')) return Promise.resolve({ ok: true, json: () => Promise.resolve(PROVIDERS) });
        if (url.includes('list-connections')) return Promise.resolve({ ok: true, json: () => Promise.resolve({ connections: [] }) });
        if (url.includes('/webauthn/credentials')) return Promise.resolve({ ok: true, json: () => Promise.resolve(NO_CREDENTIALS) });
        return Promise.resolve({ ok: false, status: 404, json: () => Promise.resolve({}) });
      });

      const el = makeEl({ loading: false, error: null, connections: CONNECTIONS.connections });
      controller.attach(el);
      await flushPromises();

      emitPagesEventOn(el, AuthTopics.DISCONNECT, { provider: 'google', connectionName: 'work' });
      await flushPromises();

      expect(disconnectUrl).toContain('/connections/disconnect/google/work');
    });

    it('CREDENTIAL_DELETE for OAuth passes connectionName to disconnect', async () => {
      let disconnectUrl = '';

      fetchMock.mockImplementation((url: string, opts?: RequestInit) => {
        if (url.includes('/connections/disconnect/') && opts?.method === 'POST') {
          disconnectUrl = url;
          return Promise.resolve({ ok: true, json: () => Promise.resolve({}) });
        }
        if (url.includes('list-providers')) return Promise.resolve({ ok: true, json: () => Promise.resolve(PROVIDERS) });
        if (url.includes('list-connections')) return Promise.resolve({ ok: true, json: () => Promise.resolve({ connections: [] }) });
        if (url.includes('/webauthn/credentials')) return Promise.resolve({ ok: true, json: () => Promise.resolve(NO_CREDENTIALS) });
        return Promise.resolve({ ok: false, status: 404, json: () => Promise.resolve({}) });
      });

      const el = makeEl({ loading: false, error: null, connections: CONNECTIONS.connections });
      controller.attach(el);
      await flushPromises();

      emitPagesEventOn(el, AuthTopics.CREDENTIAL_DELETE, { provider: 'google', kind: 'oauth', connectionName: 'personal' });
      await flushPromises();

      expect(disconnectUrl).toContain('/connections/disconnect/google/personal');
    });
  });

  describe('WebAuthn registration flow', () => {
    it('handles PASSKEY_REGISTER_REQUEST: fetches options and sets on element', async () => {
      const creationOptionsJSON = {
        challenge: 'dGVzdA', // base64url "test"
        rp: { name: 'Test App' },
        user: { id: 'dXNlcg', name: 'user@test.com', displayName: 'User' },
        pubKeyCredParams: [{ type: 'public-key', alg: -7 }],
        timeout: 60000,
      };

      fetchMock.mockImplementation((url: string) => {
        if (url.includes('list-providers')) return Promise.resolve({ ok: true, json: () => Promise.resolve(PROVIDERS) });
        if (url.includes('list-connections')) return Promise.resolve({ ok: true, json: () => Promise.resolve(CONNECTIONS) });
        if (url.includes('/webauthn/register-options')) {
          return Promise.resolve({ ok: true, json: () => Promise.resolve(creationOptionsJSON) });
        }
        if (url.includes('/webauthn/credentials')) return Promise.resolve({ ok: true, json: () => Promise.resolve(NO_CREDENTIALS) });
        return Promise.resolve({ ok: false, status: 404, json: () => Promise.resolve({}) });
      });

      const el = makeEl({ loading: false, error: null, registrationOptions: null });
      controller.attach(el);
      await flushPromises();

      emitPagesEventOn(el, AuthTopics.PASSKEY_REGISTER_REQUEST, {});
      await flushPromises();

      const opts = prop(el, 'registrationOptions') as PublicKeyCredentialCreationOptions | null;
      expect(opts).not.toBeNull();
      expect(opts!.challenge).toBeInstanceOf(ArrayBuffer);
      expect(opts!.user.id).toBeInstanceOf(ArrayBuffer);
      expect(prop(el, 'loading')).toBe(false);
    });

    it('handles PASSKEY_REGISTERED: posts to register-complete, clears options, refreshes credentials', async () => {
      let registerCompleteCalled = false;

      fetchMock.mockImplementation((url: string, opts?: RequestInit) => {
        if (url.includes('list-providers')) return Promise.resolve({ ok: true, json: () => Promise.resolve(PROVIDERS) });
        if (url.includes('list-connections')) return Promise.resolve({ ok: true, json: () => Promise.resolve(CONNECTIONS) });
        if (url.includes('/webauthn/register-complete') && opts?.method === 'POST') {
          registerCompleteCalled = true;
          return Promise.resolve({ ok: true, json: () => Promise.resolve({}) });
        }
        if (url.includes('/webauthn/credentials')) {
          return Promise.resolve({ ok: true, json: () => Promise.resolve(ONE_CREDENTIAL) });
        }
        return Promise.resolve({ ok: false, status: 404, json: () => Promise.resolve({}) });
      });

      // Fake a registration credential with attestationObject (duck-typed, no WebAuthn classes needed)
      const fakeAttestationResponse = {
        clientDataJSON: new Uint8Array([1]).buffer,
        attestationObject: new Uint8Array([2]).buffer,
        getTransports: () => ['internal'],
      };
      const fakeCredential = {
        id: 'cred-id',
        rawId: new Uint8Array([1, 2, 3]).buffer,
        type: 'public-key',
        response: fakeAttestationResponse,
      } as unknown as PublicKeyCredential;

      const el = makeEl({ loading: false, error: null, registrationOptions: {}, credentials: [] });
      controller.attach(el);
      await flushPromises();

      emitPagesEventOn(el, AuthTopics.PASSKEY_REGISTERED, { credential: fakeCredential });
      await flushPromises();

      expect(registerCompleteCalled).toBe(true);
      expect(prop(el, 'registrationOptions')).toBeNull();
      expect(prop(el, 'credentials')).toHaveLength(1);
    });
  });

  describe('WebAuthn authentication flow', () => {
    it('handles PASSKEY_AUTHENTICATE_REQUEST: fetches challenge and sets on element', async () => {
      const requestOptionsJSON = {
        challenge: 'dGVzdA',
        rpId: 'localhost',
        userVerification: 'preferred',
        allowCredentials: [],
      };

      fetchMock.mockImplementation((url: string) => {
        if (url.includes('list-providers')) return Promise.resolve({ ok: true, json: () => Promise.resolve(PROVIDERS) });
        if (url.includes('list-connections')) return Promise.resolve({ ok: true, json: () => Promise.resolve(CONNECTIONS) });
        if (url.includes('/webauthn/authenticate-options')) {
          return Promise.resolve({ ok: true, json: () => Promise.resolve(requestOptionsJSON) });
        }
        if (url.includes('/webauthn/credentials')) return Promise.resolve({ ok: true, json: () => Promise.resolve(NO_CREDENTIALS) });
        return Promise.resolve({ ok: false, status: 404, json: () => Promise.resolve({}) });
      });

      const el = makeEl({ loading: false, error: null, challengeOptions: null });
      controller.attach(el);
      await flushPromises();

      emitPagesEventOn(el, AuthTopics.PASSKEY_AUTHENTICATE_REQUEST, {});
      await flushPromises();

      const opts = prop(el, 'challengeOptions') as PublicKeyCredentialRequestOptions | null;
      expect(opts).not.toBeNull();
      expect(opts!.challenge).toBeInstanceOf(ArrayBuffer);
      expect(opts!.rpId).toBe('localhost');
    });

    it('handles PASSKEY_AUTHENTICATED: calls verify, clears options, dispatches session-created', async () => {
      fetchMock.mockImplementation((url: string, opts?: RequestInit) => {
        if (url.includes('list-providers')) return Promise.resolve({ ok: true, json: () => Promise.resolve(PROVIDERS) });
        if (url.includes('list-connections')) return Promise.resolve({ ok: true, json: () => Promise.resolve(CONNECTIONS) });
        if (url.includes('/webauthn/authenticate-verify') && opts?.method === 'POST') {
          return Promise.resolve({
            ok: true,
            json: () => Promise.resolve({ sessionId: 'session-pk-1', expiresAt: '2026-01-01T00:00:00Z' }),
          });
        }
        if (url.includes('/webauthn/credentials')) return Promise.resolve({ ok: true, json: () => Promise.resolve(NO_CREDENTIALS) });
        return Promise.resolve({ ok: false, status: 404, json: () => Promise.resolve({}) });
      });

      // Fake an assertion credential (no attestationObject → assertion branch in serializeCredential)
      const fakeAssertionResponse = {
        clientDataJSON: new Uint8Array([1]).buffer,
        authenticatorData: new Uint8Array([2]).buffer,
        signature: new Uint8Array([3]).buffer,
        userHandle: null,
      };
      const fakeCredential = {
        id: 'cred-id',
        rawId: new Uint8Array([1, 2, 3]).buffer,
        type: 'public-key',
        response: fakeAssertionResponse,
      } as unknown as PublicKeyCredential;

      const el = makeEl({ loading: false, error: null, challengeOptions: {} });
      let sessionEvent: CustomEvent | null = null;
      el.addEventListener('pages-event', e => {
        if ((e as CustomEvent).detail?.topic === 'auth.session-created') sessionEvent = e as CustomEvent;
      });

      controller.attach(el);
      await flushPromises();

      emitPagesEventOn(el, AuthTopics.PASSKEY_AUTHENTICATED, { credential: fakeCredential });
      await flushPromises();

      expect(prop(el, 'challengeOptions')).toBeNull();
      expect(sessionEvent).not.toBeNull();
      expect(sessionEvent!.detail.payload.sessionId as string).toBe('session-pk-1');
    });
  });

  describe('passkey revoke flow', () => {
    it('handles PASSKEY_REVOKE: deletes credential and refreshes list', async () => {
      let deleteCalled = false;

      fetchMock.mockImplementation((url: string, opts?: RequestInit) => {
        if (url.includes('list-providers')) return Promise.resolve({ ok: true, json: () => Promise.resolve(PROVIDERS) });
        if (url.includes('list-connections')) return Promise.resolve({ ok: true, json: () => Promise.resolve(CONNECTIONS) });
        if (url.includes('/webauthn/credentials/cred-1') && opts?.method === 'DELETE') {
          deleteCalled = true;
          return Promise.resolve({ ok: true, json: () => Promise.resolve({}) });
        }
        if (url.includes('/webauthn/credentials')) {
          return Promise.resolve({ ok: true, json: () => Promise.resolve(NO_CREDENTIALS) });
        }
        return Promise.resolve({ ok: false, status: 404, json: () => Promise.resolve({}) });
      });

      const el = makeEl({ loading: false, error: null, credentials: ONE_CREDENTIAL.credentials });
      controller.attach(el);
      await flushPromises();

      emitPagesEventOn(el, AuthTopics.PASSKEY_REVOKE, { credentialId: 'cred-1' });
      await flushPromises();

      expect(deleteCalled).toBe(true);
      expect(prop(el, 'credentials')).toEqual([]);
    });
  });

  describe('initial refresh error handling', () => {
    it('gracefully handles 404 endpoints — allSettled keeps other results', async () => {
      fetchMock.mockResolvedValue({ ok: false, status: 404, json: () => Promise.resolve({}) });

      const el = makeEl({ providers: ['existing'], connections: [], credentials: [] });
      controller.attach(el);
      await flushPromises();

      // Properties unchanged — 404s don't surface via allSettled
      expect(prop(el, 'providers')).toEqual(['existing']);
    });

    it('sets error on element when fetch throws (network failure)', async () => {
      fetchMock.mockRejectedValue(new Error('network down'));

      const el = makeEl({ providers: [], error: null });
      controller.attach(el);
      await flushPromises();

      expect(prop(el, 'error')).toMatch(/network down/);
    });
  });

  describe('destroy()', () => {
    it('removes all listeners and cancels oauth flow', async () => {
      mockFetchRoutes(fetchMock, {
        'list-providers': PROVIDERS,
        'list-connections': CONNECTIONS,
        '/webauthn/credentials': NO_CREDENTIALS,
      });

      const el1 = makeEl({ providers: [] });
      const el2 = makeEl({ providers: [] });
      controller.attach(el1);
      controller.attach(el2);
      await flushPromises();

      controller.destroy();

      expect(controller['attached'].size).toBe(0);
      expect(controller['listeners'].size).toBe(0);
    });
  });

  describe('static credential CRUD topics', () => {
    const CREATED_DETAIL = {
      credential: {
        credentialId: 'sc-new', name: 'My Key', prefix: 'mk_',
        credentialType: 'API_KEY', credentialState: 'ACTIVE',
        createdAt: '2026-12-13T00:00:00Z', lastUsedAt: null, expiresAt: null, graceExpiresAt: null,
      },
      secret: 'mk_supersecret1234',
    };

    beforeEach(() => {
      fetchMock.mockImplementation((url: string, init?: RequestInit) => {
        if (typeof url === 'string' && url.includes('/credentials/create') && init?.method === 'POST') {
          return Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve(CREATED_DETAIL) });
        }
        if (typeof url === 'string' && url.includes('/credentials/rotate/sc-1') && init?.method === 'POST') {
          return Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve(CREATED_DETAIL) });
        }
        if (typeof url === 'string' && url.includes('/credentials/paste') && init?.method === 'POST') {
          return Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve(CREATED_DETAIL) });
        }
        if (typeof url === 'string' && url.includes('/credentials/list')) {
          return Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve({ credentials: [] }) });
        }
        return Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve({}) });
      });
    });

    it('CREDENTIAL_CREATE_REQUEST posts to /credentials/create and sets newCredentialSecret', async () => {
      const el = makeEl({ loading: false, error: null, newCredential: null, newCredentialSecret: null, staticCredentials: [] });
      controller.attach(el);
      await flushPromises();
      emitPagesEventOn(el, AuthTopics.CREDENTIAL_CREATE_REQUEST, { name: 'My Key', credentialType: 'API_KEY', expiresAt: null });
      await flushPromises();
      expect(prop(el, 'newCredential')).toEqual(CREATED_DETAIL.credential);
      expect(prop(el, 'newCredentialSecret')).toBe('mk_supersecret1234');
    });

    it('CREDENTIAL_ROTATE posts to /credentials/rotate/{id} and sets newCredentialSecret', async () => {
      const el = makeEl({ loading: false, error: null, newCredential: null, newCredentialSecret: null, staticCredentials: [] });
      controller.attach(el);
      await flushPromises();
      emitPagesEventOn(el, AuthTopics.CREDENTIAL_ROTATE, { credentialId: 'sc-1' });
      await flushPromises();
      expect(prop(el, 'newCredential')).toEqual(CREATED_DETAIL.credential);
      expect(prop(el, 'newCredentialSecret')).toBe('mk_supersecret1234');
    });

    it('CREDENTIAL_REVOKE sends DELETE to /credentials/revoke/{id} and refreshes', async () => {
      let deleteCalled = false;
      let listCallCount = 0;
      fetchMock.mockImplementation((url: string, init?: RequestInit) => {
        if (typeof url === 'string' && url.includes('/credentials/revoke/sc-1') && init?.method === 'DELETE') deleteCalled = true;
        if (typeof url === 'string' && url.includes('/credentials/list')) listCallCount++;
        return Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve({ credentials: [] }) });
      });
      const el = makeEl({ loading: false, staticCredentials: [] });
      controller.attach(el);
      await flushPromises();
      const listCallsAfterAttach = listCallCount;
      emitPagesEventOn(el, AuthTopics.CREDENTIAL_REVOKE, { credentialId: 'sc-1' });
      await flushPromises();
      expect(deleteCalled).toBe(true);
      expect(listCallCount).toBeGreaterThan(listCallsAfterAttach); // refresh() fired after revoke
    });

    it('CREDENTIAL_PASTE_REQUEST posts to /credentials/paste and sets newCredentialSecret', async () => {
      const el = makeEl({ loading: false, error: null, newCredential: null, newCredentialSecret: null, staticCredentials: [] });
      controller.attach(el);
      await flushPromises();
      emitPagesEventOn(el, AuthTopics.CREDENTIAL_PASTE_REQUEST, { providerId: 'github', name: 'GitHub PAT', credentialType: 'PAT', secret: 'ghp_abc123', expiresAt: null });
      await flushPromises();
      expect(prop(el, 'newCredential')).toEqual(CREATED_DETAIL.credential);
      expect(prop(el, 'newCredentialSecret')).toBe('mk_supersecret1234');
    });

    it('CREDENTIAL_SECRET_DISMISSED clears newCredential and newCredentialSecret', async () => {
      const el = makeEl({ loading: false, error: null, newCredential: CREATED_DETAIL.credential, newCredentialSecret: 'mk_supersecret1234', staticCredentials: [] });
      controller.attach(el);
      await flushPromises();
      emitPagesEventOn(el, AuthTopics.CREDENTIAL_SECRET_DISMISSED, { credentialId: CREATED_DETAIL.credential.credentialId });
      await flushPromises();
      expect(prop(el, 'newCredential')).toBeNull();
      expect(prop(el, 'newCredentialSecret')).toBeNull();
    });
  });

  describe('refresh() — merge logic', () => {
    const OAUTH_PROVIDERS = { providers: [
      { providerId: 'google', displayName: 'Google', type: 'oauth' },
      { providerId: 'github', displayName: 'GitHub', type: 'oauth' },
      { providerId: 'passkey-provider', displayName: 'Passkey', type: 'webauthn' },
    ]};
    const OAUTH_CONNECTIONS = { connections: [
      { provider: 'google', status: 'CONNECTED', grantedScopes: ['email'], missingScopes: [], connectedAt: '2026-01-01T00:00:00Z' },
    ]};
    const STATIC_CREDS_LIST = { credentials: [
      { credentialId: 'gen-1', name: 'CI Key', prefix: 'ck_', credentialType: 'API_KEY', credentialState: 'ACTIVE', createdAt: '2026-01-01T00:00:00Z', lastUsedAt: null, expiresAt: null, graceExpiresAt: null },
    ]};
    const MERGE_PROFILE = { actorId: 'a', displayName: 'A', email: '', groups: [], tenancyId: 't', authMethod: 'pwd', userStatus: 'ACTIVE', connectedProviders: [], passkeyCount: 0, staticCredentialCount: 0 };

    it('pushes providerRows with OAuth credentials grouped by provider', async () => {
      mockFetchRoutes(fetchMock, {
        'list-providers': OAUTH_PROVIDERS,
        'list-connections': OAUTH_CONNECTIONS,
        '/webauthn/credentials': NO_CREDENTIALS,
        '/identity/me': MERGE_PROFILE,
        '/credentials/list': { credentials: [] },
      });
      const el = makeEl({ providerRows: [], platformCredentials: [], providers: [], credentials: [], profile: null });
      controller.attach(el);
      await flushPromises();

      const rows = prop(el, 'providerRows') as Array<{ providerId: string; credentials: unknown[] }>;
      expect(rows.length).toBe(2);
      const googleRow = rows.find(r => r.providerId === 'google');
      expect(googleRow).toBeDefined();
      expect(googleRow!.credentials.length).toBe(1);
      expect((googleRow!.credentials[0] as { kind: string }).kind).toBe('oauth');
    });

    it('filters out webauthn providers from providerRows', async () => {
      mockFetchRoutes(fetchMock, {
        'list-providers': OAUTH_PROVIDERS,
        'list-connections': { connections: [] },
        '/webauthn/credentials': NO_CREDENTIALS,
        '/identity/me': MERGE_PROFILE,
        '/credentials/list': { credentials: [] },
      });
      const el = makeEl({ providerRows: [], platformCredentials: [], providers: [], credentials: [], profile: null });
      controller.attach(el);
      await flushPromises();

      const rows = prop(el, 'providerRows') as Array<{ providerId: string }>;
      expect(rows.find(r => r.providerId === 'passkey-provider')).toBeUndefined();
    });

    it('pushes generated credentials to platformCredentials', async () => {
      mockFetchRoutes(fetchMock, {
        'list-providers': OAUTH_PROVIDERS,
        'list-connections': { connections: [] },
        '/webauthn/credentials': NO_CREDENTIALS,
        '/identity/me': MERGE_PROFILE,
        '/credentials/list': STATIC_CREDS_LIST,
      });
      const el = makeEl({ providerRows: [], platformCredentials: [], providers: [], credentials: [], profile: null });
      controller.attach(el);
      await flushPromises();

      const platform = prop(el, 'platformCredentials') as Array<{ kind: string }>;
      expect(platform.length).toBe(1);
      expect(platform[0]!.kind).toBe('generated');
    });

    it('includes Discord in providerRows when backend returns it', async () => {
      const withDiscord = { providers: [
        ...OAUTH_PROVIDERS.providers,
        { providerId: 'discord', displayName: 'Discord', type: 'oauth' },
      ]};
      const discordConn = { connections: [
        { provider: 'discord', status: 'CONNECTED', grantedScopes: ['identify', 'guilds'], missingScopes: [], connectedAt: '2026-06-01T00:00:00Z' },
      ]};
      mockFetchRoutes(fetchMock, {
        'list-providers': withDiscord,
        'list-connections': discordConn,
        '/webauthn/credentials': NO_CREDENTIALS,
        '/identity/me': MERGE_PROFILE,
        '/credentials/list': { credentials: [] },
      });
      const el = makeEl({ providerRows: [], platformCredentials: [], providers: [], credentials: [], profile: null });
      controller.attach(el);
      await flushPromises();

      const rows = prop(el, 'providerRows') as Array<{ providerId: string; displayName: string; credentials: unknown[] }>;
      const discordRow = rows.find(r => r.providerId === 'discord');
      expect(discordRow).toBeDefined();
      expect(discordRow!.displayName).toBe('Discord');
      expect(discordRow!.credentials.length).toBe(1);
      expect((discordRow!.credentials[0] as { kind: string }).kind).toBe('oauth');
    });

    it('retains providers push for admin and login-page consumers', async () => {
      mockFetchRoutes(fetchMock, {
        'list-providers': OAUTH_PROVIDERS,
        'list-connections': { connections: [] },
        '/webauthn/credentials': NO_CREDENTIALS,
        '/identity/me': MERGE_PROFILE,
        '/credentials/list': { credentials: [] },
      });
      const el = makeEl({ providerRows: [], platformCredentials: [], providers: [], credentials: [], profile: null });
      controller.attach(el);
      await flushPromises();

      expect(prop(el, 'providers')).toEqual(OAUTH_PROVIDERS.providers);
    });

    it('sets credentialLoadError when /credentials/list fails alone', async () => {
      fetchMock.mockImplementation((url: string) => {
        if (url.includes('list-providers')) return Promise.resolve({ ok: true, json: () => Promise.resolve(OAUTH_PROVIDERS) });
        if (url.includes('list-connections')) return Promise.resolve({ ok: true, json: () => Promise.resolve({ connections: [] }) });
        if (url.includes('/webauthn/credentials')) return Promise.resolve({ ok: true, json: () => Promise.resolve(NO_CREDENTIALS) });
        if (url.includes('/identity/me')) return Promise.resolve({ ok: true, json: () => Promise.resolve(MERGE_PROFILE) });
        if (url.includes('/credentials/list')) return Promise.resolve({ ok: false, status: 500, json: () => Promise.resolve({}) });
        return Promise.resolve({ ok: false, status: 404, json: () => Promise.resolve({}) });
      });
      const el = makeEl({ providerRows: [], platformCredentials: [], providers: [], credentials: [], profile: null, credentialLoadError: null });
      controller.attach(el);
      await flushPromises();

      expect(prop(el, 'credentialLoadError')).toMatch(/credentials/i);
    });
  });

  describe('refresh() — identity and static credentials', () => {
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
      mockFetchRoutes(fetchMock, {
        'list-providers': PROVIDERS,
        'list-connections': CONNECTIONS,
        '/webauthn/credentials': NO_CREDENTIALS,
        // identity/me and credentials/list return 404 (not in routes)
      });
      const el = makeEl({ profile: null, staticCredentials: [] });
      controller.attach(el);
      await flushPromises();

      // No throw — partial failure is silent; element properties unchanged from defaults
      expect(prop(el, 'profile')).toBeNull();
      expect(prop(el, 'staticCredentials')).toEqual([]);
    });
  });
});
