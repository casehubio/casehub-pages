import type { PagesEventDetail } from '@casehubio/pages-data';
import type { AuthSessionCreatedDetail } from '../controllers/auth-controller.js';

export interface SessionBridgeOptions {
  storage?: 'sessionStorage' | 'localStorage';
  storageKey?: string;
  refreshThresholdSeconds?: number;
  baseUrl?: string;
  maxRefreshRetries?: number;
  refreshRetryDelayMs?: number;
}

interface StoredSession {
  accessToken: string;
  expiresAt: string;
  refreshToken?: string;
}

interface ProviderToken {
  accessToken: string;
  expiresAt?: string;
}

const DEFAULT_STORAGE_KEY = 'pages-auth-session';
const DEFAULT_REFRESH_THRESHOLD = 300;

export class SessionBridge {
  private readonly storageBackend: Storage | null;
  private readonly storageKey: string;
  private readonly refreshThreshold: number;
  private readonly baseUrl: string;
  private refreshTimer: ReturnType<typeof setTimeout> | null = null;
  private readonly maxRefreshRetries: number;
  private readonly refreshRetryDelayMs: number;
  private readonly providerCache = new Map<string, ProviderToken>();
  private readonly providerFetchInFlight = new Set<string>();
  private destroyed = false;
  private readonly pagesEventHandler: EventListener;
  private readonly authExpiredHandler: EventListener;

  readonly tokenFn: () => string | null;

  constructor(options: SessionBridgeOptions = {}) {
    this.storageKey = options.storageKey ?? DEFAULT_STORAGE_KEY;
    this.refreshThreshold = options.refreshThresholdSeconds ?? DEFAULT_REFRESH_THRESHOLD;
    this.baseUrl = options.baseUrl?.replace(/\/$/, '') ?? '';
    this.maxRefreshRetries = options.maxRefreshRetries ?? 2;
    this.refreshRetryDelayMs = options.refreshRetryDelayMs ?? 1000;
    this.storageBackend = this.resolveStorage(options.storage ?? 'sessionStorage');
    this.tokenFn = () => this.readToken();

    this.pagesEventHandler = (e: Event) => {
      const ce = e as CustomEvent<PagesEventDetail>;
      if (ce.detail?.topic === 'auth.session-created') {
        this.onSessionCreated(ce.detail.payload as AuthSessionCreatedDetail);
      }
    };

    this.authExpiredHandler = () => {
      this.clearSession();
    };

    if (typeof document !== 'undefined') {
      document.addEventListener('pages-event', this.pagesEventHandler);
      document.addEventListener('pages-auth-expired', this.authExpiredHandler);
    }

    const existing = this.readStoredSession();
    if (existing) {
      if (!this.isExpired(existing.expiresAt)) {
        this.scheduleRefresh(existing);
      } else {
        this.clearSession();
      }
    }
  }

  logout(): void {
    this.clearSession();
    if (typeof document !== 'undefined') {
      document.dispatchEvent(new CustomEvent('pages-auth-expired'));
    }
  }

  destroy(): void {
    this.destroyed = true;
    if (typeof document !== 'undefined') {
      document.removeEventListener('pages-event', this.pagesEventHandler);
      document.removeEventListener('pages-auth-expired', this.authExpiredHandler);
    }
    this.cancelRefreshTimer();
  }

  /**
   * Returns a synchronous token function for the named provider.
   * First call always returns null while the access-token fetch is in-flight.
   * The token is cached in-memory and refreshed when expired or on clearSession().
   */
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
    if (this.providerFetchInFlight.has(provider)) return;
    this.providerFetchInFlight.add(provider);
    const sessionToken = this.readToken();
    if (!sessionToken) {
      this.providerFetchInFlight.delete(provider);
      return;
    }
    try {
      const res = await fetch(
        `${this.baseUrl}/api/connections/access-token/${encodeURIComponent(provider)}`,
        { headers: { Authorization: `Bearer ${sessionToken}` } },
      );
      if (!res.ok) return;
      const body = await res.json() as ProviderToken;
      if (!this.readToken()) return; // session was cleared while fetch was in-flight
      this.providerCache.set(provider, body);
    } catch {
      /* silent — returns null until fetch succeeds */
    } finally {
      this.providerFetchInFlight.delete(provider);
    }
  }

  private onSessionCreated(detail: AuthSessionCreatedDetail): void {
    if (!detail.accessToken) return;
    const session: StoredSession = {
      accessToken: detail.accessToken,
      expiresAt: detail.expiresAt,
      ...(detail.refreshToken !== undefined ? { refreshToken: detail.refreshToken } : {}),
    };
    this.writeStoredSession(session);
    this.scheduleRefresh(session);
  }

  private readToken(): string | null {
    const session = this.readStoredSession();
    if (!session) return null;
    if (this.isExpired(session.expiresAt)) {
      this.clearSession();
      return null;
    }
    return session.accessToken;
  }

  private scheduleRefresh(session: StoredSession): void {
    this.cancelRefreshTimer();
    if (!session.refreshToken) return;

    const expiresMs = new Date(session.expiresAt).getTime();
    const delay = Math.max(0, expiresMs - Date.now() - this.refreshThreshold * 1000);

    this.refreshTimer = setTimeout(() => {
      void this.attemptRefresh(session.refreshToken!);
    }, delay);
  }

  private async attemptRefresh(refreshToken: string): Promise<void> {
    let attempt = 0;
    while (!this.destroyed) {
      try {
        const res = await fetch(`${this.baseUrl}/sessions/refresh`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ refreshToken }),
          credentials: 'include',
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const session = await res.json() as StoredSession;
        this.writeStoredSession(session);
        this.scheduleRefresh(session);
        return;
      } catch (err) {
        if (!this.destroyed && attempt < this.maxRefreshRetries && this.isRefreshRetryable(err)) {
          await this.sleep(this.refreshRetryDelayMs * Math.pow(2, attempt));
          attempt++;
          continue;
        }
        if (!this.destroyed) {
          this.clearSession();
          if (typeof document !== 'undefined') {
            document.dispatchEvent(new CustomEvent('pages-auth-expired'));
          }
        }
        return;
      }
    }
  }

  private isRefreshRetryable(err: unknown): boolean {
    if (err instanceof TypeError) return true;
    if (err instanceof Error && /^HTTP [5]\d\d$/.test(err.message)) return true;
    return false;
  }

  private sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  private cancelRefreshTimer(): void {
    if (this.refreshTimer !== null) {
      clearTimeout(this.refreshTimer);
      this.refreshTimer = null;
    }
  }

  private clearSession(): void {
    this.cancelRefreshTimer();
    this.providerCache.clear();
    this.providerFetchInFlight.clear();
    try {
      this.storageBackend?.removeItem(this.storageKey);
    } catch {
      /* storage unavailable */
    }
  }

  private readStoredSession(): StoredSession | null {
    try {
      const raw = this.storageBackend?.getItem(this.storageKey);
      if (!raw) return null;
      return JSON.parse(raw) as StoredSession;
    } catch {
      return null;
    }
  }

  private writeStoredSession(session: StoredSession): void {
    try {
      this.storageBackend?.setItem(this.storageKey, JSON.stringify(session));
    } catch {
      /* storage unavailable */
    }
  }

  private isExpired(expiresAt: string): boolean {
    try {
      return new Date(expiresAt).getTime() <= Date.now();
    } catch {
      return true;
    }
  }

  private resolveStorage(type: 'sessionStorage' | 'localStorage'): Storage | null {
    try {
      return type === 'localStorage' ? localStorage : sessionStorage;
    } catch {
      return null;
    }
  }
}
