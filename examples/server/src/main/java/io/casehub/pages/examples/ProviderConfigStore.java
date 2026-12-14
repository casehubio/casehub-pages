package io.casehub.pages.examples;

import jakarta.enterprise.context.ApplicationScoped;
import jakarta.inject.Inject;

import java.util.Map;
import java.util.Optional;
import java.util.concurrent.ConcurrentHashMap;

@ApplicationScoped
public class ProviderConfigStore {

    public record ProviderCredentials(String clientId, String clientSecret, String redirectUri) {}

    private final ConcurrentHashMap<String, ProviderCredentials> configs = new ConcurrentHashMap<>();

    @Inject
    org.eclipse.microprofile.config.Config appConfig;

    void loadFromConfig() {
        var discovered = io.casehub.platform.authn.social.OAuthProviderDefinitionLoader.discoverAll(
                Thread.currentThread().getContextClassLoader());
        for (var descriptor : discovered) {
            var method = descriptor.method();
            var clientId = appConfig.getOptionalValue(
                    "casehub.authn.social." + method + ".client-id", String.class);
            if (clientId.isPresent()) {
                var clientSecret = appConfig.getOptionalValue(
                        "casehub.authn.social." + method + ".client-secret", String.class).orElse("");
                var redirectUri = appConfig.getOptionalValue(
                        "casehub.authn.social." + method + ".redirect-uri", String.class)
                        .orElse("http://localhost:8082/oauth-callback.html");
                configs.put(method, new ProviderCredentials(clientId.get(), clientSecret, redirectUri));
            }
        }
    }

    public Optional<ProviderCredentials> get(String provider) {
        return Optional.ofNullable(configs.get(provider));
    }

    public void put(String provider, ProviderCredentials credentials) {
        configs.put(provider, credentials);
    }

    public Map<String, ProviderCredentials> all() {
        return Map.copyOf(configs);
    }

    public boolean isConfigured(String provider) {
        return configs.containsKey(provider);
    }
}
