import { emitPagesEvent, type PagesEventDetail } from '@casehubio/pages-data';
import type { ServiceConnection } from '../types/connection.js';
import type { WebAuthnCredential } from '../types/credential.js';
import type { ProviderConfig } from '../types/provider.js';
import type { ProviderCredential, ProviderRow } from '../types/provider-credential.js';
import type { UserProfile } from '../types/user-profile.js';
import type { CredentialRecord, CreateCredentialRequest, CreatedCredentialDetail, PasteCredentialRequest } from '../types/credential-record.js';
import { AuthTopics } from '../topics.js';
import { OAuthFlowController } from './oauth-flow-controller.js';

export interface AuthControllerOptions {
  baseUrl?: string;
  expectedOrigin?: string;
}

export interface AuthSessionCreatedDetail {
  accessToken: string;
  expiresAt: string;
  refreshToken?: string;
}

interface AuthorizeResponse {
  authorizationUrl: string;
  state: string;
}

interface ListProvidersResponse {
  providers: ProviderConfig[];
}

interface ListConnectionsResponse {
  connections: ServiceConnection[];
}

interface ListCredentialsResponse {
  credentials: WebAuthnCredential[];
}

interface ListStaticCredentialsResponse {
  credentials: CredentialRecord[];
}

interface CreationOptionsJSON {
  challenge: string;
  rp: PublicKeyCredentialRpEntity;
  user: { id: string; name: string; displayName: string };
  pubKeyCredParams: PublicKeyCredentialParameters[];
  timeout?: number;
  excludeCredentials?: Array<{ id: string; type: string; transports?: string[] }>;
  authenticatorSelection?: AuthenticatorSelectionCriteria;
  attestation?: AttestationConveyancePreference;
}

interface RequestOptionsJSON {
  challenge: string;
  timeout?: number;
  rpId?: string;
  allowCredentials?: Array<{ id: string; type: string; transports?: string[] }>;
  userVerification?: UserVerificationRequirement;
}

function base64urlToBuffer(b64url: string): ArrayBuffer {
  const b64 = b64url.replace(/-/g, '+').replace(/_/g, '/');
  const padded = b64.padEnd(b64.length + (4 - (b64.length % 4)) % 4, '=');
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes.buffer;
}

function bufferToBase64url(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  for (let i = 0; i < bytes.byteLength; i++) binary += String.fromCharCode(bytes[i]!);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '');
}

function parseCreationOptions(json: CreationOptionsJSON): PublicKeyCredentialCreationOptions {
  return {
    ...json,
    challenge: base64urlToBuffer(json.challenge),
    user: { ...json.user, id: base64urlToBuffer(json.user.id) },
    excludeCredentials: json.excludeCredentials?.map(c => ({
      id: base64urlToBuffer(c.id),
      type: c.type as PublicKeyCredentialType,
      ...(c.transports !== undefined ? { transports: c.transports as AuthenticatorTransport[] } : {}),
    })),
  } as unknown as PublicKeyCredentialCreationOptions;
}

function parseRequestOptions(json: RequestOptionsJSON): PublicKeyCredentialRequestOptions {
  return {
    ...json,
    challenge: base64urlToBuffer(json.challenge),
    allowCredentials: json.allowCredentials?.map(c => ({
      id: base64urlToBuffer(c.id),
      type: c.type as PublicKeyCredentialType,
      ...(c.transports !== undefined ? { transports: c.transports as AuthenticatorTransport[] } : {}),
    })),
  } as unknown as PublicKeyCredentialRequestOptions;
}

function serializeCredential(credential: Credential): Record<string, unknown> {
  const pubKey = credential as PublicKeyCredential;
  if (!pubKey.rawId) return { id: credential.id };
  const { response } = pubKey;
  if ('attestationObject' in response) {
    const attResp = response as AuthenticatorAttestationResponse;
    return {
      id: credential.id,
      rawId: bufferToBase64url(pubKey.rawId),
      type: credential.type,
      response: {
        clientDataJSON: bufferToBase64url(attResp.clientDataJSON),
        attestationObject: bufferToBase64url(attResp.attestationObject),
        transports: attResp.getTransports?.() ?? [],
      },
    };
  }
  const assertion = response as AuthenticatorAssertionResponse;
  return {
    id: credential.id,
    rawId: bufferToBase64url(pubKey.rawId),
    type: credential.type,
    response: {
      clientDataJSON: bufferToBase64url(assertion.clientDataJSON),
      authenticatorData: bufferToBase64url(assertion.authenticatorData),
      signature: bufferToBase64url(assertion.signature),
      userHandle: assertion.userHandle ? bufferToBase64url(assertion.userHandle) : null,
    },
  };
}

function setProp(el: Element, prop: string, value: unknown): void {
  if (prop in el) (el as unknown as Record<string, unknown>)[prop] = value;
}

export class AuthController {
  private readonly baseUrl: string;
  private readonly expectedOrigin: string;
  private readonly attached = new Set<Element>();
  private readonly listeners = new Map<Element, EventListener>();
  private readonly oauthFlow = new OAuthFlowController();

  constructor(options: AuthControllerOptions = {}) {
    this.baseUrl = options.baseUrl?.replace(/\/$/, '') ?? '';
    this.expectedOrigin = options.expectedOrigin
      ?? this.originFromUrl(this.baseUrl)
      ?? (typeof window !== 'undefined' ? window.location.origin : '');
  }

  private originFromUrl(url: string): string | null {
    try { return new URL(url).origin; } catch { return null; }
  }

  attach(element: Element): () => void {
    if (this.attached.has(element)) return () => this.detach(element);
    this.attached.add(element);

    const handler: EventListener = (e: Event) => {
      const ce = e as CustomEvent<PagesEventDetail>;
      void this.onTopic(ce.detail.topic, ce.detail.payload, e.target as Element);
    };
    element.addEventListener('pages-event', handler);
    this.listeners.set(element, handler);

    void this.refresh(element).catch((err: unknown) => {
      setProp(element, 'error', err instanceof Error ? err.message : 'Failed to load');
    });
    return () => this.detach(element);
  }

  detach(element: Element): void {
    const handler = this.listeners.get(element);
    if (!handler) return;
    element.removeEventListener('pages-event', handler);
    this.listeners.delete(element);
    this.attached.delete(element);
  }

  destroy(): void {
    for (const el of [...this.attached]) this.detach(el);
    this.oauthFlow.cancel();
  }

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

    if (providers.status === 'fulfilled' && connections.status === 'fulfilled') {
      const staticCredsList = staticCreds.status === 'fulfilled' ? staticCreds.value.credentials : [];
      const merged = this.buildProviderRows(
        providers.value.providers,
        connections.value.connections,
        staticCredsList,
      );
      for (const el of targets) {
        setProp(el, 'providerRows', merged.providerRows);
        setProp(el, 'platformCredentials', merged.platformCredentials);
      }

      if (staticCreds.status === 'rejected') {
        for (const el of targets) {
          setProp(el, 'credentialLoadError', 'Could not load credentials');
        }
      }
    }

    // All core three failing signals backend unreachable — surface to callers.
    // Partial failures (identity/static creds endpoints) are silent.
    if ([providers, connections, credentials].every(r => r.status === 'rejected')) {
      const reason = (providers as PromiseRejectedResult).reason;
      throw reason instanceof Error ? reason : new Error('Failed to load auth data');
    }
  }

  private async onTopic(topic: string, payload: unknown, el: Element): Promise<void> {
    switch (topic) {
      case AuthTopics.CONNECT:
        return this.handleConnect(payload as { provider: string }, el);
      case AuthTopics.DISCONNECT:
        return this.handleDisconnect(payload as { provider: string }, el);
      case AuthTopics.CONSENT:
        return this.handleConsent(payload as { provider: string }, el);
      case AuthTopics.PASSKEY_REGISTER_REQUEST:
        return this.handlePasskeyRegisterRequest(el);
      case AuthTopics.PASSKEY_REGISTERED:
        return this.handlePasskeyRegistered(payload as { credential: Credential | null }, el);
      case AuthTopics.PASSKEY_AUTHENTICATE_REQUEST:
        return this.handlePasskeyAuthRequest(el);
      case AuthTopics.PASSKEY_AUTHENTICATED:
        return this.handlePasskeyAuthenticated(payload as { credential: Credential | null }, el);
      case AuthTopics.PASSKEY_REVOKE:
        return this.handlePasskeyRevoke(payload as { credentialId: string }, el);
      case AuthTopics.CREDENTIAL_CREATE_REQUEST:
        return this.handleCredentialCreate(payload as CreateCredentialRequest, el);
      case AuthTopics.CREDENTIAL_ROTATE:
        return this.handleCredentialRotate(payload as { credentialId: string }, el);
      case AuthTopics.CREDENTIAL_REVOKE:
        return this.handleCredentialRevoke(payload as { credentialId: string }, el);
      case AuthTopics.CREDENTIAL_PASTE_REQUEST:
        return this.handleCredentialPaste(payload as PasteCredentialRequest, el);
      case AuthTopics.CREDENTIAL_DELETE:
        return this.handleCredentialDelete(payload as { provider?: string; credentialId?: string; kind?: string }, el);
      case AuthTopics.CREDENTIAL_SECRET_DISMISSED:
        setProp(el, 'newCredential', null);
        setProp(el, 'newCredentialSecret', null);
        setProp(el, 'createdSecret', null);
        return;
      case AuthTopics.PROVIDER_CONFIGURE:
        return this.handleProviderConfigure(
          payload as { provider: string; clientId: string; clientSecret: string }, el);
    }
  }

  private async handleConnect(payload: { provider: string; connectionName?: string }, el: Element): Promise<void> {
    await this.withLoading(el, async () => {
      const { authorizationUrl, state } = await this.fetchJson<AuthorizeResponse>(
        `/social-auth/authorize/${encodeURIComponent(payload.provider)}`,
      );
      const result = await this.oauthFlow.start({
        authorizationUrl,
        state,
        expectedOrigin: this.expectedOrigin,
        redirectFallback: false,
      });
      await this.completeOAuth(payload.provider, result.code, result.state, el, payload.connectionName);
      await this.refresh();
    });
  }

  private async handleDisconnect(payload: { provider: string; connectionName?: string }, el: Element): Promise<void> {
    await this.withLoading(el, async () => {
      const providerEnc = encodeURIComponent(payload.provider);
      const path = payload.connectionName
        ? `/connections/disconnect/${providerEnc}/${encodeURIComponent(payload.connectionName)}`
        : `/connections/disconnect/${providerEnc}`;
      await this.postJson(path, {});
      await this.refresh();
    });
  }

  private async handleConsent(payload: { provider: string; connectionName?: string }, el: Element): Promise<void> {
    await this.withLoading(el, async () => {
      const { authorizationUrl, state } = await this.fetchJson<AuthorizeResponse>(
        `/social-auth/authorize/${encodeURIComponent(payload.provider)}`,
      );
      const result = await this.oauthFlow.start({
        authorizationUrl,
        state,
        expectedOrigin: this.expectedOrigin,
        redirectFallback: false,
      });
      await this.completeOAuth(payload.provider, result.code, result.state, el, payload.connectionName);
      await this.refresh();
    });
  }

  private async handlePasskeyRegisterRequest(el: Element): Promise<void> {
    await this.withLoading(el, async () => {
      const json = await this.fetchJson<CreationOptionsJSON>('/webauthn/register-options');
      setProp(el, 'registrationOptions', parseCreationOptions(json));
    });
  }

  private async handlePasskeyRegistered(
    payload: { credential: Credential | null },
    el: Element,
  ): Promise<void> {
    if (!payload.credential) return;
    await this.withLoading(el, async () => {
      await this.postJson('/webauthn/register-complete', serializeCredential(payload.credential!));
      setProp(el, 'registrationOptions', null);
      const { credentials } = await this.fetchJson<ListCredentialsResponse>('/webauthn/credentials');
      for (const target of this.attached) setProp(target, 'credentials', credentials);
    });
  }

  private async handlePasskeyAuthRequest(el: Element): Promise<void> {
    await this.withLoading(el, async () => {
      const json = await this.fetchJson<RequestOptionsJSON>('/webauthn/authenticate-options');
      setProp(el, 'challengeOptions', parseRequestOptions(json));
    });
  }

  private async handlePasskeyAuthenticated(
    payload: { credential: Credential | null },
    el: Element,
  ): Promise<void> {
    if (!payload.credential) return;
    await this.withLoading(el, async () => {
      const session = await this.postJson<AuthSessionCreatedDetail>(
        '/webauthn/authenticate-verify',
        serializeCredential(payload.credential!),
      );
      setProp(el, 'challengeOptions', null);
      emitPagesEvent(el, 'auth.session-created', session);
    });
  }

  private async handlePasskeyRevoke(
    payload: { credentialId: string },
    el: Element,
  ): Promise<void> {
    await this.withLoading(el, async () => {
      await this.deleteJson(`/webauthn/credentials/${encodeURIComponent(payload.credentialId)}`);
      const { credentials } = await this.fetchJson<ListCredentialsResponse>('/webauthn/credentials');
      for (const target of this.attached) setProp(target, 'credentials', credentials);
    });
  }

  private async handleCredentialCreate(payload: CreateCredentialRequest, el: Element): Promise<void> {
    await this.withLoading(el, async () => {
      const result = await this.postJson<CreatedCredentialDetail>('/credentials/create', payload);
      this.pushCreatedSecret(el, result);
      await this.refresh();
    });
  }

  private async handleCredentialRotate(payload: { credentialId: string }, el: Element): Promise<void> {
    await this.withLoading(el, async () => {
      const result = await this.postJson<CreatedCredentialDetail>(
        `/credentials/rotate/${encodeURIComponent(payload.credentialId)}`,
        {},
      );
      this.pushCreatedSecret(el, result);
      await this.refresh();
    });
  }

  private async handleCredentialRevoke(payload: { credentialId: string }, el: Element): Promise<void> {
    await this.withLoading(el, async () => {
      await this.deleteJson(`/credentials/revoke/${encodeURIComponent(payload.credentialId)}`);
      await this.refresh();
    });
  }

  private async handleCredentialDelete(
    payload: { provider?: string; credentialId?: string; kind?: string; connectionName?: string },
    el: Element,
  ): Promise<void> {
    await this.withLoading(el, async () => {
      if (payload.kind === 'oauth' && payload.provider) {
        const providerEnc = encodeURIComponent(payload.provider);
        const path = payload.connectionName
          ? `/connections/disconnect/${providerEnc}/${encodeURIComponent(payload.connectionName)}`
          : `/connections/disconnect/${providerEnc}`;
        await this.postJson(path, {});
      } else if (payload.credentialId) {
        await this.deleteJson(`/credentials/revoke/${encodeURIComponent(payload.credentialId)}`);
      }
      await this.refresh();
    });
  }

  private async handleCredentialPaste(payload: PasteCredentialRequest, el: Element): Promise<void> {
    await this.withLoading(el, async () => {
      const result = await this.postJson<CreatedCredentialDetail>('/credentials/paste', payload);
      this.pushCreatedSecret(el, result);
      await this.refresh();
    });
  }

  private pushCreatedSecret(el: Element, detail: CreatedCredentialDetail): void {
    setProp(el, 'newCredential', detail.credential);
    setProp(el, 'newCredentialSecret', detail.secret);
    setProp(el, 'createdSecret', detail);
  }

  private async handleProviderConfigure(
    payload: { provider: string; clientId: string; clientSecret: string },
    el: Element,
  ): Promise<void> {
    await this.withLoading(el, async () => {
      await this.postJson(`/connections/configure/${encodeURIComponent(payload.provider)}`, {
        clientId: payload.clientId,
        clientSecret: payload.clientSecret,
      });
      await this.refresh();
    });
  }

  private async completeOAuth(
    provider: string,
    code: string,
    state: string,
    el: Element,
    connectionName?: string,
  ): Promise<void> {
    const body: Record<string, unknown> = { provider, code, state };
    if (connectionName) body.connectionName = connectionName;
    const session = await this.postJson<AuthSessionCreatedDetail>('/social-auth/callback', body);
    emitPagesEvent(el, 'auth.session-created', session);
  }

  private async withLoading(el: Element, fn: () => Promise<void>): Promise<void> {
    setProp(el, 'loading', true);
    setProp(el, 'error', null);
    try {
      await fn();
    } catch (err) {
      setProp(el, 'error', err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setProp(el, 'loading', false);
    }
  }

  private buildProviderRows(
    providers: ProviderConfig[],
    connections: ServiceConnection[],
    staticCreds: CredentialRecord[],
  ): { providerRows: ProviderRow[]; platformCredentials: ProviderCredential[] } {
    const credsByProvider = new Map<string, ProviderCredential[]>();
    const platformCredentials: ProviderCredential[] = [];

    for (const conn of connections) {
      const list = credsByProvider.get(conn.provider) ?? [];
      list.push({ kind: 'oauth', providerId: conn.provider, connection: conn });
      credsByProvider.set(conn.provider, list);
    }

    for (const cred of staticCreds) {
      platformCredentials.push({ kind: 'generated', credential: cred });
    }

    const providerRows: ProviderRow[] = [];
    const seen = new Set<string>();

    for (const config of providers) {
      if (config.type === 'webauthn') continue;
      seen.add(config.providerId);
      providerRows.push({
        config,
        providerId: config.providerId,
        displayName: config.displayName,
        credentials: credsByProvider.get(config.providerId) ?? [],
      });
    }

    for (const [providerId, creds] of credsByProvider) {
      if (seen.has(providerId)) continue;
      providerRows.push({
        config: null,
        providerId,
        displayName: providerId,
        credentials: creds,
      });
    }

    return { providerRows, platformCredentials };
  }

  private async fetchJson<T>(path: string): Promise<T> {
    const res = await fetch(`${this.baseUrl}${path}`, {
      headers: { Accept: 'application/json' },
      credentials: 'include',
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json() as Promise<T>;
  }

  private async postJson<T>(path: string, body: unknown): Promise<T> {
    const res = await fetch(`${this.baseUrl}${path}`, {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      credentials: 'include',
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json() as Promise<T>;
  }

  private async deleteJson(path: string): Promise<void> {
    const res = await fetch(`${this.baseUrl}${path}`, {
      method: 'DELETE',
      credentials: 'include',
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
  }
}
