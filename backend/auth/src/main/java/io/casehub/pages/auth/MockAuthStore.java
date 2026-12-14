package io.casehub.pages.auth;

import io.quarkus.arc.profile.UnlessBuildProfile;
import jakarta.enterprise.context.ApplicationScoped;

import java.time.Instant;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;

@ApplicationScoped
@UnlessBuildProfile("prod")
public class MockAuthStore {

    private final Map<String, Map<String, Object>> connections = new ConcurrentHashMap<>();
    private final Map<String, String> pendingOAuthStates = new ConcurrentHashMap<>();
    private final Map<String, Map<String, Object>> staticCredentials = new ConcurrentHashMap<>();

    private static final List<Map<String, Object>> PROVIDERS = List.of(
            Map.of("providerId", "google", "displayName", "Google", "type", "oauth",
                    "scopes", List.of("email", "profile", "calendar.readonly")),
            Map.of("providerId", "github", "displayName", "GitHub", "type", "oauth",
                    "scopes", List.of("user:email", "repo", "read:org")),
            Map.of("providerId", "slack", "displayName", "Slack", "type", "oauth",
                    "scopes", List.of("channels:read", "chat:write"))
    );

    public List<Map<String, Object>> getProviders() {
        return PROVIDERS;
    }

    public List<Map<String, Object>> getConnections() {
        return new ArrayList<>(connections.values());
    }

    public void connect(String provider) {
        var providerConfig = PROVIDERS.stream()
                .filter(p -> provider.equals(p.get("providerId")))
                .findFirst()
                .orElse(null);
        List<String> scopes = providerConfig != null
                ? new ArrayList<>((List<String>) providerConfig.get("scopes"))
                : List.of();
        connections.put(provider, Map.of(
                "provider", provider,
                "status", "CONNECTED",
                "grantedScopes", scopes,
                "missingScopes", List.of(),
                "connectedAt", Instant.now().toString()
        ));
    }

    public void disconnect(String provider) {
        connections.remove(provider);
    }

    public void setPendingOAuthState(String provider, String state) {
        pendingOAuthStates.put(provider, state);
    }

    public String getPendingOAuthState(String provider) {
        return pendingOAuthStates.remove(provider);
    }

    public List<Map<String, Object>> getStaticCredentials() {
        return new ArrayList<>(staticCredentials.values());
    }

    public Map<String, Object> getStaticCredential(String id) {
        return staticCredentials.get(id);
    }

    public Map<String, Object> addStaticCredential(String id, String name, String credentialType) {
        var credential = Map.<String, Object>of(
                "credentialId", id,
                "name", name,
                "credentialType", credentialType,
                "createdAt", Instant.now().toString(),
                "expiresAt", ""
        );
        staticCredentials.put(id, credential);
        return credential;
    }

    public void removeStaticCredential(String id) {
        staticCredentials.remove(id);
    }
}
