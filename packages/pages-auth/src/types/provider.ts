export interface ProviderConfig {
  readonly providerId: string;
  readonly displayName: string;
  readonly type: 'oauth' | 'webauthn' | (string & {});
  readonly scopes?: readonly string[];
  readonly supportsIncrementalConsent?: boolean;
  readonly configured?: boolean;
  readonly setupInfo?: {
    readonly consoleUrl?: string;
    readonly consoleLabel?: string;
    readonly redirectUri?: string;
    readonly instructions?: string;
  };
  readonly credentials?: {
    readonly clientId?: string;
    readonly clientSecret?: string;
    readonly redirectUri?: string;
  };
}
