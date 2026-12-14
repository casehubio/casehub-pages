package io.casehub.pages.examples;

import io.casehub.platform.api.authn.AuthenticationEventListener;
import io.casehub.platform.api.authn.AuthenticationProvider;
import io.casehub.platform.api.authn.ChallengeStore;
import io.casehub.platform.api.authn.IdentityBindingStore;
import io.casehub.platform.api.authn.JwtSigningKeyResolver;
import io.casehub.platform.api.authn.OAuthTokenStore;
import io.casehub.platform.api.authn.PublicKeyDescriptor;
import io.casehub.platform.api.authn.RefreshTokenStore;
import io.casehub.platform.api.authn.SessionStore;
import io.casehub.platform.api.authn.StaticCredentialStore;
import io.casehub.platform.api.authn.UserResolver;
import io.casehub.platform.api.authn.WebAuthnCredentialStore;
import io.casehub.platform.api.identity.CurrentPrincipal;
import io.casehub.platform.api.identity.UserProfileData;
import io.casehub.platform.api.identity.UserProfileSource;
import io.casehub.platform.authn.AuthenticationRouterCore;
import io.casehub.platform.authn.ConnectionEndpointCore;
import io.casehub.platform.authn.IdentityEndpointCore;
import io.casehub.platform.authn.JwtIssuerCore;
import io.casehub.platform.authn.ScopeRegistryCore;
import io.casehub.platform.authn.SessionEndpointCore;
import io.casehub.platform.authn.SessionManagerCore;
import io.casehub.platform.authn.SocialAuthEndpointCore;
import io.casehub.platform.authn.StaticCredentialEndpointCore;
import io.casehub.platform.authn.inmem.InMemoryChallengeStore;
import io.casehub.platform.authn.inmem.InMemoryIdentityBindingStore;
import io.casehub.platform.authn.inmem.InMemoryOAuthTokenStore;
import io.casehub.platform.authn.inmem.InMemoryRefreshTokenStore;
import io.casehub.platform.authn.inmem.InMemorySessionStore;
import io.casehub.platform.authn.inmem.InMemoryStaticCredentialStore;
import io.casehub.platform.authn.inmem.InMemoryWebAuthnCredentialStore;
import io.casehub.platform.authn.social.AbstractOAuthAuthenticationProvider;
import io.casehub.platform.authn.social.ConfigurableOAuthAuthenticationProvider;
import io.casehub.platform.authn.social.IncrementalConsentHandlerCore;
import io.casehub.platform.authn.social.JdkOAuthHttpClient;
import io.casehub.platform.authn.social.OAuthHttpClient;
import io.casehub.platform.authn.social.OAuthProviderDefinitionLoader;
import io.casehub.platform.authn.social.OAuthTokenManagerCore;
import io.casehub.platform.authn.social.ServiceConnectionProviderCore;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.enterprise.inject.Produces;
import jakarta.inject.Singleton;
import java.security.KeyPair;
import java.security.KeyPairGenerator;
import java.security.spec.ECGenParameterSpec;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Optional;
import java.util.Set;

@ApplicationScoped
public class AuthnProducer {

    static final String ACTOR_ID = "demo-user";
    static final String ACTOR_PRINCIPAL = "human:" + ACTOR_ID;
    static final String TENANCY_ID = "demo";

    // --- In-memory stores ---

    @Produces @Singleton
    public SessionStore sessionStore() {
        return new InMemorySessionStore();
    }

    @Produces @Singleton
    public RefreshTokenStore refreshTokenStore() {
        return new InMemoryRefreshTokenStore();
    }

    @Produces @Singleton
    public ChallengeStore challengeStore() {
        return new InMemoryChallengeStore();
    }

    @Produces @Singleton
    public OAuthTokenStore oAuthTokenStore() {
        return new InMemoryOAuthTokenStore();
    }

    @Produces @Singleton
    public IdentityBindingStore identityBindingStore() {
        return new InMemoryIdentityBindingStore();
    }

    @Produces @Singleton
    public WebAuthnCredentialStore webAuthnCredentialStore() {
        return new InMemoryWebAuthnCredentialStore();
    }

    @Produces @Singleton
    public StaticCredentialStore staticCredentialStore() {
        return new InMemoryStaticCredentialStore();
    }

    // --- Infrastructure ---

    @Produces @Singleton
    public JwtSigningKeyResolver jwtSigningKeyResolver() {
        try {
            var gen = KeyPairGenerator.getInstance("EC");
            gen.initialize(new ECGenParameterSpec("secp256r1"));
            var keyPair = gen.generateKeyPair();
            return new JwtSigningKeyResolver() {
                @Override
                public KeyPair signingKeyPair(String tenancyId) { return keyPair; }

                @Override
                public String keyId(String tenancyId) { return "examples-key-1"; }

                @Override
                public List<PublicKeyDescriptor> publicKeys() { return List.of(); }
            };
        } catch (Exception e) {
            throw new IllegalStateException("Failed to generate signing key", e);
        }
    }

    @Produces @ApplicationScoped
    public JwtIssuerCore jwtIssuerCore(JwtSigningKeyResolver keyResolver) {
        return new JwtIssuerCore(keyResolver);
    }

    @Produces @ApplicationScoped
    public SessionManagerCore sessionManagerCore(SessionStore sessionStore,
                                                  RefreshTokenStore refreshTokenStore,
                                                  JwtIssuerCore jwtIssuer) {
        return new SessionManagerCore(sessionStore, refreshTokenStore, jwtIssuer, 900, 2592000);
    }

    @Produces @ApplicationScoped
    public OAuthHttpClient oAuthHttpClient() {
        return new JdkOAuthHttpClient();
    }

    @Produces @Singleton
    public AuthenticationEventListener authenticationEventListener() {
        return new AuthenticationEventListener() {};
    }

    @Produces @Singleton
    public UserResolver userResolver() {
        return (email, tenancyId) -> Optional.empty();
    }

    @Produces @Singleton
    public io.casehub.platform.registration.UserProvisioner userProvisioner() {
        return (email, tenancyId, provider, emailVerified) ->
                Optional.of(io.casehub.platform.api.identity.PrincipalId.parse(ACTOR_PRINCIPAL));
    }

    @Produces @Singleton
    public io.casehub.platform.api.authn.UserStatusResolver userStatusResolver() {
        return (actorId, tenancyId) -> Optional.of("ACTIVE");
    }

    // --- OAuth providers ---

    @jakarta.inject.Inject
    org.eclipse.microprofile.config.Config appConfig;

    @Produces @Singleton
    @jakarta.inject.Named("discoveredProviders")
    public List<OAuthProviderDefinitionLoader.ProviderDescriptor> discoveredProviders() {
        return OAuthProviderDefinitionLoader.discoverAll(
                Thread.currentThread().getContextClassLoader());
    }

    @Produces @Singleton
    public List<AuthenticationProvider> authenticationProviders(
            OAuthHttpClient httpClient,
            OAuthTokenStore tokenStore,
            IdentityBindingStore bindingStore,
            UserResolver userResolver,
            AuthenticationEventListener eventListener,
            io.casehub.platform.registration.UserProvisioner userProvisioner,
            io.casehub.platform.api.authn.UserStatusResolver userStatusResolver,
            @jakarta.inject.Named("discoveredProviders") List<OAuthProviderDefinitionLoader.ProviderDescriptor> discovered) {
        var providers = new ArrayList<AuthenticationProvider>();
        for (var descriptor : discovered) {
            var clientId = configValue("casehub.authn.social." + descriptor.method() + ".client-id");
            if (clientId.isEmpty()) continue;
            var clientSecret = configValue("casehub.authn.social." + descriptor.method() + ".client-secret").orElse("");
            var redirectUri = configValue("casehub.authn.social." + descriptor.method() + ".redirect-uri")
                    .orElse("http://localhost:8082/oauth-callback.html");

            var definition = OAuthProviderDefinitionLoader.merge(
                    descriptor, clientId.get(), clientSecret, redirectUri);

            if ("slack".equals(descriptor.method())) {
                providers.add(new SlackOAuthProvider(
                        definition, new SlackOAuthHttpClient(httpClient), tokenStore, bindingStore,
                        userResolver, eventListener, userProvisioner, userStatusResolver));
            } else {
                providers.add(new ConfigurableOAuthAuthenticationProvider(
                        definition, httpClient, tokenStore, bindingStore,
                        userResolver, eventListener, userProvisioner, userStatusResolver));
            }
        }
        return List.copyOf(providers);
    }

    private Optional<String> configValue(String key) {
        return appConfig.getOptionalValue(key, String.class);
    }

    // --- Router ---

    @Produces @ApplicationScoped
    public AuthenticationRouterCore authenticationRouterCore(
            List<AuthenticationProvider> providers,
            ChallengeStore challengeStore,
            AuthenticationEventListener eventListener) {
        return new AuthenticationRouterCore(providers, challengeStore, eventListener);
    }

    // --- Service connection infra ---

    @Produces @ApplicationScoped
    public ScopeRegistryCore scopeRegistryCore() {
        return new ScopeRegistryCore();
    }

    @Produces @ApplicationScoped
    public OAuthTokenManagerCore oAuthTokenManagerCore(
            OAuthTokenStore tokenStore,
            AuthenticationEventListener eventListener) {
        OAuthTokenManagerCore.TokenRefreshClient noOpRefresh =
                (provider, refreshToken) -> {
                    throw new UnsupportedOperationException("Token refresh not configured");
                };
        return new OAuthTokenManagerCore(tokenStore, noOpRefresh, eventListener);
    }

    @Produces @ApplicationScoped
    public ServiceConnectionProviderCore serviceConnectionProviderCore(
            OAuthTokenStore tokenStore,
            OAuthTokenManagerCore tokenManager,
            ScopeRegistryCore scopeRegistry) {
        return new ServiceConnectionProviderCore(tokenStore, tokenManager, scopeRegistry);
    }

    @Produces @ApplicationScoped
    public IncrementalConsentHandlerCore incrementalConsentHandlerCore(
            List<AuthenticationProvider> providers) {
        var providerMap = new HashMap<String, AbstractOAuthAuthenticationProvider>();
        for (var p : providers) {
            if (p instanceof AbstractOAuthAuthenticationProvider oauth) {
                providerMap.put(oauth.method(), oauth);
            }
        }
        return new IncrementalConsentHandlerCore(providerMap);
    }

    // --- Endpoint cores ---

    @Produces @ApplicationScoped
    public SocialAuthEndpointCore socialAuthEndpointCore(
            AuthenticationRouterCore authenticationRouter) {
        return new SocialAuthEndpointCore(authenticationRouter);
    }

    @Produces @ApplicationScoped
    public SessionEndpointCore sessionEndpointCore(
            AuthenticationRouterCore authenticationRouter,
            SessionManagerCore sessionManager) {
        return new SessionEndpointCore(authenticationRouter, sessionManager);
    }

    @Produces @ApplicationScoped
    public ConnectionEndpointCore connectionEndpointCore(
            ServiceConnectionProviderCore connectionProvider,
            IncrementalConsentHandlerCore consentHandler,
            AuthenticationRouterCore authenticationRouter) {
        return new ConnectionEndpointCore(connectionProvider, consentHandler, authenticationRouter);
    }

    @Produces @ApplicationScoped
    public StaticCredentialEndpointCore staticCredentialEndpointCore(
            StaticCredentialStore credentialStore) {
        return new StaticCredentialEndpointCore(credentialStore);
    }

    @Produces @ApplicationScoped
    public CurrentPrincipal currentPrincipal() {
        return new CurrentPrincipal() {
            @Override
            public String actorId() { return ACTOR_PRINCIPAL; }

            @Override
            public Set<String> groups() { return Set.of(); }

            @Override
            public String tenancyId() { return TENANCY_ID; }

            @Override
            public boolean isCrossTenantAdmin() { return false; }
        };
    }

    @Produces @ApplicationScoped
    public UserProfileSource userProfileSource() {
        return (actorId, tenancyId) -> Optional.of(
                new UserProfileData("Demo User", "demo@example.com"));
    }

    @Produces @ApplicationScoped
    public IdentityEndpointCore identityEndpointCore(
            CurrentPrincipal currentPrincipal,
            ServiceConnectionProviderCore connectionProvider,
            WebAuthnCredentialStore webAuthnStore,
            StaticCredentialStore credentialStore,
            UserProfileSource profileSource) {
        return new IdentityEndpointCore(currentPrincipal, connectionProvider,
                webAuthnStore, credentialStore, profileSource);
    }
}
