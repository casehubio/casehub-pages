import type { ServiceConnection } from './connection.js';
import type { CredentialRecord } from './credential-record.js';
import type { ProviderConfig } from './provider.js';

export type ProviderCredential =
  | { readonly kind: 'oauth'; readonly providerId: string; readonly connection: ServiceConnection }
  | { readonly kind: 'generated'; readonly credential: CredentialRecord };

export interface ProviderRow {
  readonly config: ProviderConfig | null;
  readonly providerId: string;
  readonly displayName: string;
  readonly credentials: readonly ProviderCredential[];
}
