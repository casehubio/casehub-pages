package io.casehub.pages.examples;

import io.casehub.platform.api.authn.AuthenticationContext;
import io.casehub.platform.api.authn.AuthenticationEventListener;
import io.casehub.platform.api.authn.IdentityBindingStore;
import io.casehub.platform.api.authn.OAuthTokenStore;
import io.casehub.platform.api.authn.UserResolver;
import io.casehub.platform.authn.social.ConfigurableOAuthAuthenticationProvider;
import io.casehub.platform.authn.social.OAuthHttpClient;

import java.util.Map;

/**
 * Slack v2 OAuth sends identity scopes as {@code user_scope}, not {@code scope}.
 * The base provider puts everything in {@code scope} which Slack rejects.
 * This subclass moves the configured scopes to {@code user_scope} and leaves
 * {@code scope} empty so the authorization URL is v2-compatible.
 */
public class SlackOAuthProvider extends ConfigurableOAuthAuthenticationProvider {

    private final ProviderDefinition definition;

    public SlackOAuthProvider(ProviderDefinition definition,
                               OAuthHttpClient httpClient,
                               OAuthTokenStore tokenStore,
                               IdentityBindingStore bindingStore,
                               UserResolver userResolver,
                               AuthenticationEventListener eventListener) {
        super(withEmptyScopes(definition), httpClient, tokenStore, bindingStore,
                userResolver, eventListener);
        this.definition = definition;
    }

    @Override
    protected Map<String, String> additionalAuthorizationParams(AuthenticationContext context) {
        return Map.of("user_scope", String.join(" ", definition.scopes()));
    }

    private static ProviderDefinition withEmptyScopes(ProviderDefinition original) {
        return new ProviderDefinition(
                original.method(), original.displayName(),
                original.clientId(), original.clientSecret(), original.redirectUri(),
                original.authorizationEndpoint(), original.tokenEndpoint(),
                original.identityEndpoint(), java.util.Set.of(),
                original.identityMapping(), original.requireVerifiedEmail());
    }
}
