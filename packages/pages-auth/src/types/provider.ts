export interface ProviderFieldInfo {
  readonly name: string;
  readonly description: string;
  readonly required: boolean;
  readonly sensitive: boolean;
  readonly help: string | null;
  readonly configured: boolean;
  readonly source: string | null;
}

export interface ProviderConfig {
  readonly providerId: string;
  readonly displayName: string;
  readonly type: 'oauth' | 'webauthn' | (string & {});
  readonly scopes?: readonly string[];
  readonly supportsIncrementalConsent?: boolean;
  readonly configured?: boolean;
  readonly fields?: readonly ProviderFieldInfo[];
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
