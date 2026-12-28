import type { ServiceConnection } from './connection.js';
import type { CredentialRecord } from './credential-record.js';
import type { ProviderConfig } from './provider.js';

export type ProviderCredential =
  | { readonly kind: 'oauth'; readonly providerId: string; readonly connection: ServiceConnection }
  | { readonly kind: 'generated'; readonly credential: CredentialRecord };

export type CredentialStatus = 'active' | 'disconnected' | 'error' | 'pending' | 'degraded';

export interface ProviderRow {
  readonly config: ProviderConfig | null;
  readonly providerId: string;
  readonly displayName: string;
  readonly iconUrl?: string;
  readonly credentials: readonly ProviderCredential[];
  readonly children?: readonly ProviderRow[];
  readonly status?: CredentialStatus;
  readonly platform?: string;
}
