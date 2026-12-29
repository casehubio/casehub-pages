export { AuthTopics } from './topics.js';

export type { UserStatus, UserProfile } from './types/user-profile.js';
export type { CredentialType, CredentialState, CredentialRecord, CreateCredentialRequest, CreatedCredentialDetail, PasteCredentialRequest } from './types/credential-record.js';
export type { ServiceConnectionStatus, ServiceConnection, ConsentRequest } from './types/connection.js';
export type { AuthenticatorTransport, WebAuthnCredential } from './types/credential.js';
export type { ProviderBrand } from './types/brand.js';
export type { ProviderConfig, ProviderFieldInfo } from './types/provider.js';
export type { ProviderCredential, ProviderRow, CredentialStatus } from './types/provider-credential.js';
export type { GoalStatus, GoalNode, FormField, ConnectivityResult, ProviderOption, GoalCandidate, WizardStep, ActiveGoalContent, DependencyNode, SetupEdge, SetupGraph, RequirementNode } from './types/setup-graph.js';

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
export { PagesCredentialRow } from './primitives/credential-row.js';
export { PagesIdentityBadge } from './primitives/identity-badge.js';

export { PagesCredentialManagement } from './pages/credential-management.js';
export type { AvailableConnector } from './pages/credential-management.js';
export { PagesSetupWizard, SetupWizardTopics } from './pages/setup-wizard.js';
export { PagesProviderAdmin } from './pages/provider-admin.js';
export { PagesLoginPage } from './pages/login-page.js';
export { PagesIdentityProfile } from './pages/identity-profile.js';

export { SetupCredentialForm } from './primitives/setup-credential-form.js';
export { SetupCandidateList } from './primitives/setup-candidate-list.js';
export { SetupStatus } from './primitives/setup-status.js';
export { SetupStepRenderer } from './primitives/setup-step-renderer.js';
export { SetupStepPrompt } from './primitives/setup-step-prompt.js';
export { SetupStepWait } from './primitives/setup-step-wait.js';
export { SetupStepPicker } from './primitives/setup-step-picker.js';
export { SetupStepIntervention } from './primitives/setup-step-intervention.js';
export { SetupStepAuto } from './primitives/setup-step-auto.js';
