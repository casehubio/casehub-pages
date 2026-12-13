export { AuthTopics } from './topics.js';

export type { UserStatus, UserProfile } from './types/user-profile.js';
export type { StaticCredential } from './types/static-credential.js';
export type { CredentialType, CredentialState, CredentialRecord, CreateCredentialRequest, CreatedCredentialDetail, PasteCredentialRequest } from './types/credential-record.js';

export type { ServiceConnectionStatus, ServiceConnection, ConsentRequest } from './types/connection.js';
export type { AuthenticatorTransport, WebAuthnCredential } from './types/credential.js';
export type { ProviderBrand } from './types/brand.js';

export { ProviderBrandRegistry, defaultBrandRegistry } from './controllers/provider-brand-registry.js';
export { OAuthFlowController } from './controllers/oauth-flow-controller.js';
export type { OAuthFlowOptions, OAuthFlowResult } from './controllers/oauth-flow-controller.js';
export { AuthController } from './controllers/auth-controller.js';
export type { AuthControllerOptions, AuthSessionCreatedDetail } from './controllers/auth-controller.js';
export { SessionBridge } from './session/session-bridge.js';
export type { SessionBridgeOptions } from './session/session-bridge.js';

export { PagesScopeList } from './primitives/scope-list.js';
export { PagesConnectButton } from './primitives/connect-button.js';
export { PagesProviderStatusRow } from './primitives/provider-status-row.js';
export { PagesPasskeyRow } from './primitives/passkey-row.js';
export { PagesPasskeyRegister } from './primitives/passkey-register-button.js';
export { PagesPasskeyAuthenticate } from './primitives/passkey-authenticate-button.js';
export { PagesStaticCredentialRow } from './primitives/static-credential-row.js';
export { PagesCredentialRow } from './primitives/credential-row.js';
export { PagesIdentityBadge } from './primitives/identity-badge.js';

export { PagesConnectionManagement } from './pages/connection-management.js';
export { PagesLoginPage } from './pages/login-page.js';
export { PagesIdentityProfile } from './pages/identity-profile.js';
export { PagesCredentialVault } from './pages/credential-vault.js';
export { PagesCredentialPaste } from './pages/credential-paste.js';
export type { CredentialProvider } from './pages/credential-paste.js';
