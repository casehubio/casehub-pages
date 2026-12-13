export type CredentialType = 'API_KEY' | 'BOT_TOKEN' | 'PAT';
export type CredentialState = 'ACTIVE' | 'GRACE_PERIOD' | 'REVOKED';

export interface CredentialRecord {
  readonly credentialId: string;
  readonly name: string;
  readonly prefix: string;
  readonly credentialType: CredentialType;
  readonly credentialState: CredentialState;
  readonly createdAt: string;
  readonly lastUsedAt: string | null;
  readonly expiresAt: string | null;
  readonly graceExpiresAt: string | null;
}

export interface CreateCredentialRequest {
  readonly name: string;
  readonly credentialType: CredentialType;
  readonly expiresAt: string | null;
}

export interface CreatedCredentialDetail {
  readonly credential: CredentialRecord;
  readonly secret: string;
}

export interface PasteCredentialRequest {
  readonly providerKey: string;
  readonly name: string;
  readonly credentialType: CredentialType;
  readonly secret: string;
  readonly expiresAt: string | null;
}
