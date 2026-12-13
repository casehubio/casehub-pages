import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { SessionBridge } from './session-bridge.js';

function emitSessionCreated(payload: {
  accessToken: string;
  expiresAt: string;
  refreshToken?: string;
}): void {
  document.dispatchEvent(
    new CustomEvent('pages-event', {
      bubbles: true,
      detail: { topic: 'auth.session-created', payload },
    }),
  );
}

function futureIso(secondsFromNow: number): string {
  return new Date(Date.now() + secondsFromNow * 1000).toISOString();
}

function pastIso(secondsAgo: number): string {
  return new Date(Date.now() - secondsAgo * 1000).toISOString();
}

describe('SessionBridge', () => {
  let bridge: SessionBridge;

  beforeEach(() => {
    sessionStorage.clear();
    bridge = new SessionBridge({ storageKey: 'test-session' });
  });

  afterEach(() => {
    bridge.destroy();
    sessionStorage.clear();
    vi.restoreAllMocks();
  });

  it('tokenFn returns null before any session', () => {
    expect(bridge.tokenFn()).toBeNull();
  });

  it('tokenFn returns accessToken after auth.session-created', () => {
    emitSessionCreated({ accessToken: 'jwt-abc', expiresAt: futureIso(3600) });
    expect(bridge.tokenFn()).toBe('jwt-abc');
  });

  it('stores session as JSON in sessionStorage', () => {
    emitSessionCreated({ accessToken: 'jwt-xyz', expiresAt: futureIso(3600) });
    const stored = JSON.parse(sessionStorage.getItem('test-session')!) as { accessToken: string };
    expect(stored.accessToken).toBe('jwt-xyz');
  });

  it('tokenFn returns null for expired token', () => {
    emitSessionCreated({ accessToken: 'old-jwt', expiresAt: pastIso(1) });
    expect(bridge.tokenFn()).toBeNull();
  });

  it('tokenFn clears storage when token is expired', () => {
    emitSessionCreated({ accessToken: 'old-jwt', expiresAt: pastIso(1) });
    bridge.tokenFn();
    expect(sessionStorage.getItem('test-session')).toBeNull();
  });

  it('restores valid session from sessionStorage on construction', () => {
    const session = JSON.stringify({ accessToken: 'restored-jwt', expiresAt: futureIso(3600) });
    sessionStorage.setItem('test-session', session);

    const newBridge = new SessionBridge({ storageKey: 'test-session' });
    expect(newBridge.tokenFn()).toBe('restored-jwt');
    newBridge.destroy();
  });

  it('clears expired session from storage on construction', () => {
    const session = JSON.stringify({ accessToken: 'expired-jwt', expiresAt: pastIso(10) });
    sessionStorage.setItem('test-session', session);

    const newBridge = new SessionBridge({ storageKey: 'test-session' });
    expect(newBridge.tokenFn()).toBeNull();
    expect(sessionStorage.getItem('test-session')).toBeNull();
    newBridge.destroy();
  });

  it('logout() clears token and dispatches pages-auth-expired', () => {
    emitSessionCreated({ accessToken: 'jwt', expiresAt: futureIso(3600) });

    let expiredFired = false;
    document.addEventListener('pages-auth-expired', () => { expiredFired = true; }, { once: true });

    bridge.logout();

    expect(bridge.tokenFn()).toBeNull();
    expect(expiredFired).toBe(true);
  });

  it('pages-auth-expired from data layer clears session', () => {
    emitSessionCreated({ accessToken: 'jwt', expiresAt: futureIso(3600) });
    expect(bridge.tokenFn()).toBe('jwt');

    document.dispatchEvent(new CustomEvent('pages-auth-expired'));

    expect(bridge.tokenFn()).toBeNull();
  });

  it('uses a custom storageKey independently from the default', () => {
    // Both bridges hear the same event but each stores to its own key
    const secondBridge = new SessionBridge({ storageKey: 'second-session' });

    document.dispatchEvent(
      new CustomEvent('pages-event', {
        bubbles: true,
        detail: { topic: 'auth.session-created', payload: { accessToken: 'second-jwt', expiresAt: futureIso(3600) } },
      }),
    );

    expect(secondBridge.tokenFn()).toBe('second-jwt');
    // Both bridges receive and store the event
    expect(bridge.tokenFn()).toBe('second-jwt');

    const storedSecond = JSON.parse(sessionStorage.getItem('second-session')!) as { accessToken: string };
    expect(storedSecond.accessToken).toBe('second-jwt');

    secondBridge.destroy();
    sessionStorage.removeItem('second-session');
  });

  it('destroy() removes event listeners so subsequent events are ignored', () => {
    bridge.destroy();

    emitSessionCreated({ accessToken: 'after-destroy', expiresAt: futureIso(3600) });

    expect(bridge.tokenFn()).toBeNull();
  });

  it('ignores pages-event with other topics', () => {
    document.dispatchEvent(
      new CustomEvent('pages-event', {
        detail: { topic: 'other.topic', payload: { accessToken: 'jwt', expiresAt: futureIso(3600) } },
      }),
    );
    expect(bridge.tokenFn()).toBeNull();
  });

  it('ignores session-created with empty accessToken', () => {
    emitSessionCreated({ accessToken: '', expiresAt: futureIso(3600) });
    expect(bridge.tokenFn()).toBeNull();
  });

  it('overwrites previous session on new auth.session-created', () => {
    emitSessionCreated({ accessToken: 'first-jwt', expiresAt: futureIso(3600) });
    emitSessionCreated({ accessToken: 'second-jwt', expiresAt: futureIso(7200) });
    expect(bridge.tokenFn()).toBe('second-jwt');
  });

  describe('token refresh', () => {
    describe('retry on transient failure', () => {
      it('retries on network error and succeeds on second attempt', async () => {
        vi.useFakeTimers();
        bridge.destroy(); // prevent beforeEach bridge from intercepting emitSessionCreated
        let callCount = 0;
        vi.stubGlobal('fetch', vi.fn().mockImplementation(() => {
          callCount++;
          if (callCount === 1) return Promise.reject(new TypeError('Failed to fetch'));
          return Promise.resolve({
            ok: true,
            json: () => Promise.resolve({ accessToken: 'retried-jwt', expiresAt: futureIso(7200) }),
          });
        }));

        const retryBridge = new SessionBridge({
          storageKey: 'retry-net',
          baseUrl: '/api',
          refreshThresholdSeconds: 60,
          maxRefreshRetries: 2,
          refreshRetryDelayMs: 100,
        });

        emitSessionCreated({ accessToken: 'jwt', expiresAt: futureIso(120), refreshToken: 'rt' });

        await vi.advanceTimersByTimeAsync(60_000); // attempt 0 fires, fails, sleep(100ms) pending
        await vi.advanceTimersByTimeAsync(100);    // sleep fires, attempt 1 succeeds

        expect(callCount).toBe(2);
        expect(retryBridge.tokenFn()).toBe('retried-jwt');

        retryBridge.destroy();
        sessionStorage.removeItem('retry-net');
        vi.useRealTimers();
      });

      it('dispatches pages-auth-expired after all retries exhausted', async () => {
        vi.useFakeTimers();
        bridge.destroy(); // prevent beforeEach bridge from intercepting emitSessionCreated
        vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')));

        const retryBridge = new SessionBridge({
          storageKey: 'retry-fail',
          baseUrl: '/api',
          refreshThresholdSeconds: 60,
          maxRefreshRetries: 2,
          refreshRetryDelayMs: 100,
        });

        let expiredFired = false;
        document.addEventListener('pages-auth-expired', () => { expiredFired = true; }, { once: true });

        emitSessionCreated({ accessToken: 'jwt', expiresAt: futureIso(120), refreshToken: 'rt' });

        await vi.advanceTimersByTimeAsync(60_000); // attempt 0 fails, sleep(100ms)
        await vi.advanceTimersByTimeAsync(100);    // attempt 1 fails, sleep(200ms)
        await vi.advanceTimersByTimeAsync(200);    // attempt 2 (final) fails → dispatch

        expect(expiredFired).toBe(true);
        expect(retryBridge.tokenFn()).toBeNull();

        retryBridge.destroy();
        sessionStorage.removeItem('retry-fail');
        vi.useRealTimers();
      });

      it('does not retry on 4xx auth failure', async () => {
        vi.useFakeTimers();
        bridge.destroy(); // prevent beforeEach bridge from intercepting emitSessionCreated
        const fetchMock = vi.fn().mockResolvedValue({ ok: false, status: 401 });
        vi.stubGlobal('fetch', fetchMock);

        const retryBridge = new SessionBridge({
          storageKey: 'retry-401',
          baseUrl: '/api',
          refreshThresholdSeconds: 60,
          maxRefreshRetries: 2,
          refreshRetryDelayMs: 100,
        });

        emitSessionCreated({ accessToken: 'jwt', expiresAt: futureIso(120), refreshToken: 'rt' });

        await vi.advanceTimersByTimeAsync(60_000);

        expect(fetchMock).toHaveBeenCalledTimes(1);
        expect(retryBridge.tokenFn()).toBeNull();

        retryBridge.destroy();
        sessionStorage.removeItem('retry-401');
        vi.useRealTimers();
      });

      it('retries on 5xx server error and succeeds on third attempt', async () => {
        vi.useFakeTimers();
        bridge.destroy(); // prevent beforeEach bridge from intercepting emitSessionCreated
        let callCount = 0;
        vi.stubGlobal('fetch', vi.fn().mockImplementation(() => {
          callCount++;
          if (callCount < 3) return Promise.resolve({ ok: false, status: 503 });
          return Promise.resolve({
            ok: true,
            json: () => Promise.resolve({ accessToken: 'recovered-jwt', expiresAt: futureIso(7200) }),
          });
        }));

        const retryBridge = new SessionBridge({
          storageKey: 'retry-5xx',
          baseUrl: '/api',
          refreshThresholdSeconds: 60,
          maxRefreshRetries: 2,
          refreshRetryDelayMs: 100,
        });

        emitSessionCreated({ accessToken: 'jwt', expiresAt: futureIso(120), refreshToken: 'rt' });

        await vi.advanceTimersByTimeAsync(60_000); // attempt 0: 503, sleep(100ms)
        await vi.advanceTimersByTimeAsync(100);    // attempt 1: 503, sleep(200ms)
        await vi.advanceTimersByTimeAsync(200);    // attempt 2: 200 OK → success

        expect(callCount).toBe(3);
        expect(retryBridge.tokenFn()).toBe('recovered-jwt');

        retryBridge.destroy();
        sessionStorage.removeItem('retry-5xx');
        vi.useRealTimers();
      });
    });

    it('calls refresh endpoint before token expires and updates storage', async () => {
      vi.useFakeTimers();
      const fetchMock = vi.fn().mockResolvedValue({
        ok: true,
        json: () =>
          Promise.resolve({ accessToken: 'refreshed-jwt', expiresAt: futureIso(7200) }),
      });
      vi.stubGlobal('fetch', fetchMock);

      const refreshBridge = new SessionBridge({
        storageKey: 'refresh-test',
        baseUrl: '/api',
        refreshThresholdSeconds: 60,
      });

      // Token expires in 120s — refresh fires 60s before expiry, so at 60s elapsed
      emitSessionCreated({
        accessToken: 'orig-jwt',
        expiresAt: futureIso(120),
        refreshToken: 'rt-abc',
      });

      vi.advanceTimersByTime(60_000);
      await Promise.resolve();
      await Promise.resolve();

      expect(fetchMock).toHaveBeenCalledWith(
        expect.stringContaining('/sessions/refresh'),
        expect.objectContaining({ method: 'POST' }),
      );

      refreshBridge.destroy();
      sessionStorage.removeItem('refresh-test');
      vi.useRealTimers();
    });

    it('does not schedule refresh when no refreshToken provided', () => {
      vi.useFakeTimers();
      const fetchMock = vi.fn();
      vi.stubGlobal('fetch', fetchMock);

      emitSessionCreated({ accessToken: 'jwt', expiresAt: futureIso(120) });

      vi.advanceTimersByTime(120_000);

      expect(fetchMock).not.toHaveBeenCalled();
      vi.useRealTimers();
    });

    describe('destroy() during retry sleep', () => {
      it('stops the retry loop and does not make a further fetch', async () => {
        vi.useFakeTimers();
        bridge.destroy();
        let fetchCallCount = 0;
        vi.stubGlobal('fetch', vi.fn().mockImplementation(() => {
          fetchCallCount++;
          return Promise.reject(new TypeError('Failed to fetch'));
        }));

        const destroyBridge = new SessionBridge({
          storageKey: 'destroy-sleep-loop',
          baseUrl: '/api',
          refreshThresholdSeconds: 60,
          maxRefreshRetries: 2,
          refreshRetryDelayMs: 100,
        });

        emitSessionCreated({ accessToken: 'jwt', expiresAt: futureIso(120), refreshToken: 'rt' });

        await vi.advanceTimersByTimeAsync(60_000); // attempt 0 fires and fails; sleep(100ms) starts
        destroyBridge.destroy();                   // destroy while sleep is pending
        await vi.advanceTimersByTimeAsync(100);    // sleep resolves — loop must exit

        // Before the fix: loop iterates again, making a second fetch call.
        // After the fix: destroyed=true stops the while condition; only 1 call.
        expect(fetchCallCount).toBe(1);

        sessionStorage.removeItem('destroy-sleep-loop');
        vi.useRealTimers();
      });

      it('does not dispatch pages-auth-expired when destroy() is called during retry sleep', async () => {
        vi.useFakeTimers();
        bridge.destroy();
        vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')));

        const destroyBridge = new SessionBridge({
          storageKey: 'destroy-sleep-terminal',
          baseUrl: '/api',
          refreshThresholdSeconds: 60,
          maxRefreshRetries: 1,
          refreshRetryDelayMs: 100,
        });

        let expiredFired = false;
        document.addEventListener('pages-auth-expired', () => { expiredFired = true; }, { once: true });

        emitSessionCreated({ accessToken: 'jwt', expiresAt: futureIso(120), refreshToken: 'rt' });

        await vi.advanceTimersByTimeAsync(60_000); // attempt 0 fails; sleep(100ms) starts
        destroyBridge.destroy();                   // destroy while sleep is pending
        await vi.advanceTimersByTimeAsync(100);    // sleep resolves — loop must exit without dispatch

        // Before the fix: attempt 1 fires, all retries exhausted → dispatch.
        // After the fix: destroyed=true stops the loop; no dispatch.
        expect(expiredFired).toBe(false);

        sessionStorage.removeItem('destroy-sleep-terminal');
        vi.useRealTimers();
      });
    });

    it('dispatches pages-auth-expired when refresh fails', async () => {
      vi.useFakeTimers();
      vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 401 }));

      const refreshBridge = new SessionBridge({
        storageKey: 'refresh-fail',
        baseUrl: '/api',
        refreshThresholdSeconds: 60,
      });

      let expiredFired = false;
      document.addEventListener(
        'pages-auth-expired',
        () => { expiredFired = true; },
        { once: true },
      );

      emitSessionCreated({ accessToken: 'jwt', expiresAt: futureIso(120), refreshToken: 'rt' });

      vi.advanceTimersByTime(60_000);
      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      expect(expiredFired).toBe(true);
      expect(refreshBridge.tokenFn()).toBeNull();

      refreshBridge.destroy();
      sessionStorage.removeItem('refresh-fail');
      vi.useRealTimers();
    });
  });

  describe('providerTokenFn', () => {
    it('returns null on first call before fetch resolves', () => {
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
      expect(tokenFn()).toBeNull();
      await new Promise(resolve => setTimeout(resolve, 0));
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
      tokenFn();
      await new Promise(resolve => setTimeout(resolve, 0));
      expect(tokenFn()).toBeNull();
      await new Promise(resolve => setTimeout(resolve, 0));
      expect(tokenFn()).toBe('token-2');
    });

    it('does not fetch when no session token is present', () => {
      const fetchMock = vi.fn();
      vi.stubGlobal('fetch', fetchMock);

      const tokenFn = bridge.providerTokenFn('google');
      tokenFn();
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

    it('does not write to cache after session is cleared during in-flight fetch', async () => {
      emitSessionCreated({ accessToken: 'jwt-abc', expiresAt: futureIso(3600) });

      let resolveToken!: (value: Response) => void;
      vi.stubGlobal('fetch', vi.fn().mockReturnValue(new Promise<Response>(resolve => {
        resolveToken = resolve;
      })));

      const tokenFn = bridge.providerTokenFn('google');
      tokenFn(); // triggers in-flight fetch

      // Clear session before fetch resolves
      bridge.logout();
      expect(tokenFn()).toBeNull();

      // Resolve the fetch after session was cleared
      resolveToken({
        ok: true,
        json: () => Promise.resolve({ accessToken: 'stale-token', expiresAt: futureIso(3600) }),
      } as unknown as Response);
      await new Promise(resolve => setTimeout(resolve, 0));

      // Cache must remain empty — stale token must not leak into new session
      expect(tokenFn()).toBeNull();
    });

    it('deduplicates concurrent fetch calls for the same provider', async () => {
      emitSessionCreated({ accessToken: 'jwt-abc', expiresAt: futureIso(3600) });

      const fetchMock = vi.fn().mockResolvedValue({
        ok: true,
        json: () => Promise.resolve({ accessToken: 'google-token', expiresAt: futureIso(3600) }),
      });
      vi.stubGlobal('fetch', fetchMock);

      const tokenFn = bridge.providerTokenFn('google');
      // Three concurrent calls — all trigger fetchProviderToken, but fetch should fire only once
      tokenFn();
      tokenFn();
      tokenFn();
      await new Promise(resolve => setTimeout(resolve, 0));

      expect(fetchMock).toHaveBeenCalledTimes(1);
      expect(tokenFn()).toBe('google-token');
    });

    it('treats missing expiresAt in server response as non-expiring token', async () => {
      emitSessionCreated({ accessToken: 'jwt-abc', expiresAt: futureIso(3600) });

      vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
        ok: true,
        json: () => Promise.resolve({ accessToken: 'eternal-token' }), // no expiresAt
      }));

      const tokenFn = bridge.providerTokenFn('google');
      tokenFn();
      await new Promise(resolve => setTimeout(resolve, 0));

      // Token without expiresAt is treated as non-expiring
      expect(tokenFn()).toBe('eternal-token');
    });
  });
});
