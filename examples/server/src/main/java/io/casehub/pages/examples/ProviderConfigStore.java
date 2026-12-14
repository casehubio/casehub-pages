package io.casehub.pages.examples;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.inject.Inject;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.Optional;
import java.util.concurrent.ConcurrentHashMap;
import java.util.logging.Level;
import java.util.logging.Logger;

@ApplicationScoped
public class ProviderConfigStore {

    private static final Logger LOG = Logger.getLogger(ProviderConfigStore.class.getName());
    private static final ObjectMapper JSON = new ObjectMapper();
    private static final Path CONFIG_FILE = Path.of(System.getProperty("user.home"), ".casehub", "oauth-providers.json");

    public record ProviderCredentials(String clientId, String clientSecret, String redirectUri) {}

    private final ConcurrentHashMap<String, ProviderCredentials> configs = new ConcurrentHashMap<>();

    @Inject
    org.eclipse.microprofile.config.Config appConfig;

    void loadFromConfig() {
        loadFromFile();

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

    private void loadFromFile() {
        if (!Files.exists(CONFIG_FILE)) return;
        try {
            var data = JSON.readValue(CONFIG_FILE.toFile(),
                    new TypeReference<Map<String, Map<String, String>>>() {});
            for (var entry : data.entrySet()) {
                var m = entry.getValue();
                var clientId = m.get("clientId");
                if (clientId != null && !clientId.isBlank()) {
                    configs.put(entry.getKey(), new ProviderCredentials(
                            clientId,
                            m.getOrDefault("clientSecret", ""),
                            m.getOrDefault("redirectUri", "http://localhost:8082/oauth-callback.html")));
                }
            }
            LOG.info("Loaded OAuth provider config from " + CONFIG_FILE);
        } catch (IOException e) {
            LOG.log(Level.WARNING, "Failed to read " + CONFIG_FILE, e);
        }
    }

    private void saveToFile() {
        try {
            Files.createDirectories(CONFIG_FILE.getParent());
            var data = new LinkedHashMap<String, Map<String, String>>();
            for (var entry : configs.entrySet()) {
                var c = entry.getValue();
                var m = new LinkedHashMap<String, String>();
                m.put("clientId", c.clientId());
                m.put("clientSecret", c.clientSecret());
                m.put("redirectUri", c.redirectUri());
                data.put(entry.getKey(), m);
            }
            JSON.writerWithDefaultPrettyPrinter().writeValue(CONFIG_FILE.toFile(), data);
            CONFIG_FILE.toFile().setReadable(false, false);
            CONFIG_FILE.toFile().setReadable(true, true);
            CONFIG_FILE.toFile().setWritable(false, false);
            CONFIG_FILE.toFile().setWritable(true, true);
            LOG.info("Saved OAuth provider config to " + CONFIG_FILE);
        } catch (IOException e) {
            LOG.log(Level.WARNING, "Failed to write " + CONFIG_FILE, e);
        }
    }

    public Optional<ProviderCredentials> get(String provider) {
        return Optional.ofNullable(configs.get(provider));
    }

    public void put(String provider, ProviderCredentials credentials) {
        configs.put(provider, credentials);
        saveToFile();
    }

    public Map<String, ProviderCredentials> all() {
        return Map.copyOf(configs);
    }

    public boolean isConfigured(String provider) {
        return configs.containsKey(provider);
    }
}
