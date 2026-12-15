package io.casehub.pages.examples;

import io.casehub.platform.api.authn.AuthenticationProvider;
import io.casehub.platform.api.authn.AuthenticationProviderDescriptor;
import io.casehub.platform.api.authn.AuthenticationResult;
import io.casehub.platform.api.authn.ChallengeResponse;
import io.casehub.platform.api.authn.ChallengeStore;
import io.casehub.platform.api.authn.AuthenticationEventListener;
import io.casehub.platform.api.authn.IdentityBindingStore;
import io.casehub.platform.api.authn.OAuthTokenStore;
import io.casehub.platform.api.authn.TokenPair;
import io.casehub.platform.api.authn.UserResolver;
import io.casehub.platform.api.authn.UserStatusResolver;
import io.casehub.platform.authn.AuthenticationRouterCore;
import io.casehub.platform.authn.SessionManagerCore;
import io.casehub.platform.authn.social.AbstractOAuthAuthenticationProvider;
import io.casehub.platform.authn.social.ConfigurableOAuthAuthenticationProvider;
import io.casehub.platform.authn.social.IncrementalConsentHandlerCore;
import io.casehub.platform.authn.social.OAuthHttpClient;
import io.casehub.platform.authn.social.OAuthProviderDefinitionLoader;
import io.casehub.platform.authn.social.ServiceConnectionProviderCore;
import io.casehub.platform.registration.UserProvisioner;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.inject.Inject;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.atomic.AtomicReference;

@ApplicationScoped
public class AuthnService {

    @Inject io.casehub.platform.api.authn.ProviderConfigStore configStore;
    @Inject OAuthHttpClient httpClient;

    @org.eclipse.microprofile.config.inject.ConfigProperty(
            name = "casehub.authn.default-redirect-uri",
            defaultValue = "http://localhost:8082/samples/oauth-callback.html")
    String defaultRedirectUri;
    @Inject OAuthTokenStore tokenStore;
    @Inject IdentityBindingStore bindingStore;
    @Inject UserResolver userResolver;
    @Inject AuthenticationEventListener eventListener;
    @Inject UserProvisioner userProvisioner;
    @Inject UserStatusResolver userStatusResolver;
    @Inject ChallengeStore challengeStore;
    @Inject SessionManagerCore sessionManager;
    @Inject io.casehub.platform.authn.ScopeRegistryCore scopeRegistry;
    @Inject io.casehub.platform.authn.social.OAuthTokenManagerCore tokenManager;

    private final AtomicReference<AuthenticationRouterCore> routerRef = new AtomicReference<>();
    private final AtomicReference<ServiceConnectionProviderCore> connectionProviderRef = new AtomicReference<>();
    private final AtomicReference<IncrementalConsentHandlerCore> consentHandlerRef = new AtomicReference<>();

    private List<OAuthProviderDefinitionLoader.ProviderDescriptor> discovered;

    void init() {
        discovered = OAuthProviderDefinitionLoader.discoverAll(
                Thread.currentThread().getContextClassLoader());
        seedFromEnv();
        rebuild();
    }

    private void seedFromEnv() {
        org.eclipse.microprofile.config.ConfigProvider.getConfig()
                .getOptionalValue("casehub.authn.social.slack.client-id", String.class)
                .ifPresent(clientId -> {
                    if (!configStore.isConfigured("slack")) {
                        configStore.store("slack", new io.casehub.platform.api.authn.ProviderCredentials(
                                clientId,
                                org.eclipse.microprofile.config.ConfigProvider.getConfig()
                                        .getOptionalValue("casehub.authn.social.slack.client-secret", String.class).orElse(""),
                                org.eclipse.microprofile.config.ConfigProvider.getConfig()
                                        .getOptionalValue("casehub.authn.social.slack.redirect-uri", String.class)
                                        .orElse(defaultRedirectUri)));
                    }
                });
    }

    public void rebuild() {
        var providers = buildProviders();
        var router = new AuthenticationRouterCore(providers, challengeStore, eventListener);
        routerRef.set(router);

        var connProvider = new ServiceConnectionProviderCore(tokenStore, tokenManager, scopeRegistry);
        connectionProviderRef.set(connProvider);

        var providerMap = new HashMap<String, AbstractOAuthAuthenticationProvider>();
        for (var p : providers) {
            if (p instanceof AbstractOAuthAuthenticationProvider oauth) {
                providerMap.put(oauth.method(), oauth);
            }
        }
        consentHandlerRef.set(new IncrementalConsentHandlerCore(providerMap));
    }

    private List<AuthenticationProvider> buildProviders() {
        var providers = new ArrayList<AuthenticationProvider>();
        var storeCredentials = configStore.all();
        for (var descriptor : discovered) {
            if (Boolean.TRUE.equals(descriptor.mock())) {
                var mi = descriptor.mockIdentity();
                if (mi != null) {
                    var redirectUri = storeCredentials.containsKey(descriptor.method())
                            ? storeCredentials.get(descriptor.method()).redirectUri()
                            : defaultRedirectUri;
                    providers.add(new io.casehub.platform.authn.inmem.MockOAuthAuthenticationProvider(
                            descriptor.method(), descriptor.displayName() != null ? descriptor.displayName() : descriptor.method(),
                            redirectUri,
                            new io.casehub.platform.authn.inmem.MockOAuthAuthenticationProvider.MockIdentity(
                                    mi.externalId(), mi.email(), mi.name(),
                                    mi.emailVerified() != null && mi.emailVerified()),
                            descriptor.scopes() != null ? descriptor.scopes() : java.util.Set.of()));
                }
                continue;
            }
            var creds = storeCredentials.get(descriptor.method());
            if (creds == null) continue;
            var definition = OAuthProviderDefinitionLoader.merge(
                    descriptor, creds.clientId(), creds.clientSecret(), creds.redirectUri());
            providers.add(new ConfigurableOAuthAuthenticationProvider(
                    definition, httpClient, tokenStore, bindingStore,
                    userResolver, eventListener, userProvisioner, userStatusResolver));
        }
        return providers;
    }

    public List<OAuthProviderDefinitionLoader.ProviderDescriptor> discoveredProviders() {
        return discovered;
    }

    public ChallengeResponse authorize(String provider, String origin, String tenancyId) {
        return routerRef.get().initiate(
                new io.casehub.platform.api.authn.AuthenticationContext(
                        provider, tenancyId, origin, java.util.Optional.empty(), Map.of()));
    }

    public TokenPair createSession(String method, String challengeId, Map<String, Object> data) {
        var result = routerRef.get().verify(method, challengeId, data);
        return sessionManager.createSession(result);
    }

    public List<AuthenticationProviderDescriptor> listProviders() {
        return routerRef.get().providerDescriptors();
    }

    public ServiceConnectionProviderCore connectionProvider() {
        return connectionProviderRef.get();
    }

    public IncrementalConsentHandlerCore consentHandler() {
        return consentHandlerRef.get();
    }

    public TokenPair refreshSession(String refreshToken) {
        return sessionManager.refreshSession(refreshToken);
    }

    public AuthenticationRouterCore router() {
        return routerRef.get();
    }
}
