package io.casehub.pages.examples;

import io.casehub.platform.api.authn.AuthenticationProviderDescriptor;
import io.casehub.platform.api.authn.ServiceConnection;
import io.casehub.platform.api.authn.ServiceConnectionStatus;
import jakarta.inject.Inject;
import jakarta.ws.rs.Consumes;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.POST;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.PathParam;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.MediaType;

import java.util.ArrayList;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Path("/connections")
@Produces(MediaType.APPLICATION_JSON)
public class ConnectionResource {

    @Inject AuthnService authnService;
    @Inject io.casehub.platform.api.authn.ProviderConfigStore configStore;

    @GET
    @Path("/list-providers")
    public ProvidersResponse listProviders() {
        var configuredIds = authnService.listProviders().stream()
                .map(AuthenticationProviderDescriptor::providerId)
                .collect(Collectors.toSet());

        var providers = new ArrayList<ProviderDto>();
        for (var d : authnService.discoveredProviders()) {
            var scopes = d.scopes() != null ? d.scopes() : Set.<String>of();
            providers.add(new ProviderDto(
                    d.method(),
                    d.displayName() != null ? d.displayName() : d.method(),
                    "oauth", scopes, configuredIds.contains(d.method()),
                    SETUP_INFO.get(d.method())));
        }
        return new ProvidersResponse(providers);
    }

    @GET
    @Path("/list-connections")
    public ConnectionsResponse listConnections() {
        var cp = authnService.connectionProvider();
        var existing = cp.listConnections(
                AuthnProducer.ACTOR_ID, AuthnProducer.TENANCY_ID);
        var connectedProviders = existing.stream()
                .map(ServiceConnection::provider)
                .collect(Collectors.toSet());

        var all = new ArrayList<>(existing);
        for (var d : authnService.discoveredProviders()) {
            if (!connectedProviders.contains(d.method())) {
                var scopes = d.scopes() != null ? d.scopes() : Set.<String>of();
                all.add(new ServiceConnection(
                        AuthnProducer.ACTOR_ID, d.method(),
                        AuthnProducer.TENANCY_ID,
                        ServiceConnectionStatus.DISCONNECTED,
                        Set.of(), scopes, null));
            }
        }
        return new ConnectionsResponse(all);
    }

    @POST
    @Path("/disconnect/{provider}")
    public java.util.Map<String, Object> disconnect(@PathParam("provider") String provider) {
        authnService.connectionProvider().disconnect(
                AuthnProducer.ACTOR_ID, provider, AuthnProducer.TENANCY_ID);
        return java.util.Map.of();
    }

    @POST
    @Path("/configure/{provider}")
    @Consumes(MediaType.APPLICATION_JSON)
    public java.util.Map<String, Object> configure(@PathParam("provider") String provider,
                                                     ConfigureRequest request) {
        configStore.store(provider, new io.casehub.platform.api.authn.ProviderCredentials(
                request.clientId(), request.clientSecret(),
                request.redirectUri() != null ? request.redirectUri()
                        : "http://localhost:8082/samples/oauth-callback.html"));
        authnService.rebuild();
        return java.util.Map.of("configured", true);
    }

    public record ConfigureRequest(String clientId, String clientSecret, String redirectUri) {}
    public record ProviderDto(String providerId, String displayName,
                               String type, Set<String> scopes, boolean configured,
                               ProviderSetupInfo setupInfo) {}

    public record ProviderSetupInfo(String consoleUrl, String consoleLabel,
                                     String redirectUri, String instructions) {}

    private static final java.util.Map<String, ProviderSetupInfo> SETUP_INFO = java.util.Map.of(
            "google", new ProviderSetupInfo(
                    "https://console.cloud.google.com/apis/credentials",
                    "Google Cloud Console",
                    "http://localhost:8082/samples/oauth-callback.html",
                    "Create an OAuth 2.0 Client ID. Set the redirect URI below as an Authorized redirect URI."),
            "github", new ProviderSetupInfo(
                    "https://github.com/settings/developers",
                    "GitHub Developer Settings",
                    "http://localhost:8082/samples/oauth-callback.html",
                    "Create a new OAuth App. Set the redirect URI below as the Authorization callback URL."),
            "slack", new ProviderSetupInfo(
                    "https://api.slack.com/apps",
                    "Slack API Apps",
                    "http://localhost:8082/samples/oauth-callback.html",
                    "Create a new App. Under OAuth & Permissions, add the redirect URI below and add identity.basic and identity.email as User Token Scopes."),
            "discord", new ProviderSetupInfo(
                    "https://discord.com/developers/applications",
                    "Discord Developer Portal",
                    "http://localhost:8082/samples/oauth-callback.html",
                    "Create a new Application. Under OAuth2, add the redirect URI below.")
    );
    public record ProvidersResponse(List<ProviderDto> providers) {}
    public record ConnectionsResponse(List<ServiceConnection> connections) {}
}
