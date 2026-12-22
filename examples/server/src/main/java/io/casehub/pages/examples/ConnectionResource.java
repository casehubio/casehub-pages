package io.casehub.pages.examples;

import io.casehub.platform.api.authn.AuthenticationProviderDescriptor;
import io.casehub.platform.api.authn.ServiceConnection;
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

    @org.eclipse.microprofile.config.inject.ConfigProperty(
            name = "casehub.authn.default-redirect-uri",
            defaultValue = "http://localhost:8082/samples/oauth-callback.html")
    String defaultRedirectUri;

    @GET
    @Path("/list-providers")
    public ProvidersResponse listProviders() {
        var configuredIds = authnService.listProviders().stream()
                .map(AuthenticationProviderDescriptor::providerId)
                .collect(Collectors.toSet());

        var providers = new ArrayList<ProviderDto>();
        var seen = new java.util.HashSet<String>();
        for (var d : authnService.discoveredProviders()) {
            seen.add(d.method());
            var scopes = d.scopes() != null ? d.scopes() : Set.<String>of();
            var creds = configStore.get(d.method());
            var credentialHint = creds.map(c -> new CredentialHint(
                    c.clientId(), c.clientSecret(), c.redirectUri())).orElse(null);
            providers.add(new ProviderDto(
                    d.method(),
                    d.displayName() != null ? d.displayName() : d.method(),
                    "oauth", scopes, configuredIds.contains(d.method()),
                    setupInfo(d.method()), credentialHint));
        }
        for (var d : io.casehub.platform.authn.social.ProviderDefinitionLoader.discoverAll(
                Thread.currentThread().getContextClassLoader())) {
            if (seen.contains(d.method())) continue;
            providers.add(new ProviderDto(
                    d.method(),
                    d.displayName() != null ? d.displayName() : d.method(),
                    d.type() != null ? d.type() : "token", Set.of(), true,
                    new ProviderSetupInfo(d.consoleUrl(), d.consoleLabel(),
                            defaultRedirectUri, d.instructions()), null));
        }
        return new ProvidersResponse(providers);
    }

    @GET
    @Path("/list-connections")
    public ConnectionsResponse listConnections() {
        var cp = authnService.connectionProvider();
        var existing = cp.listConnections(
                AuthnProducer.ACTOR_ID, AuthnProducer.TENANCY_ID);
        return new ConnectionsResponse(existing);
    }

    @POST
    @Path("/disconnect/{provider}")
    public java.util.Map<String, Object> disconnect(@PathParam("provider") String provider) {
        authnService.connectionProvider().disconnect(
                AuthnProducer.ACTOR_ID, provider, AuthnProducer.TENANCY_ID);
        return java.util.Map.of();
    }

    @POST
    @Path("/disconnect/{provider}/{name}")
    public java.util.Map<String, Object> disconnectByName(@PathParam("provider") String provider,
                                                          @PathParam("name") String name) {
        authnService.connectionProvider().disconnect(
                AuthnProducer.ACTOR_ID, provider, AuthnProducer.TENANCY_ID, name);
        return java.util.Map.of();
    }


    @POST
    @Path("/configure/{provider}")
    @Consumes(MediaType.APPLICATION_JSON)
    public java.util.Map<String, Object> configure(@PathParam("provider") String provider,
                                                     ConfigureRequest request) {
        configStore.store(provider, new io.casehub.platform.api.authn.ProviderCredentials(
                request.clientId(), request.clientSecret(),
                request.redirectUri() != null ? request.redirectUri() : defaultRedirectUri));
        authnService.rebuild();
        return java.util.Map.of("configured", true);
    }

    public record ConfigureRequest(String clientId, String clientSecret, String redirectUri) {}
    public record ProviderDto(String providerId, String displayName,
                               String type, Set<String> scopes, boolean configured,
                               ProviderSetupInfo setupInfo, CredentialHint credentials) {}

    public record CredentialHint(String clientId, String clientSecret, String redirectUri) {}

    public record ProviderSetupInfo(String consoleUrl, String consoleLabel,
                                     String redirectUri, String instructions) {}

    private static final java.util.Map<String, String[]> SETUP_TEMPLATES = java.util.Map.of(
            "google", new String[]{"https://console.cloud.google.com/apis/credentials", "Google Cloud Console",
                    "Create an OAuth 2.0 Client ID. Set the redirect URI below as an Authorized redirect URI."},
            "github", new String[]{"https://github.com/settings/developers", "GitHub Developer Settings",
                    "Create a new OAuth App. Set the redirect URI below as the Authorization callback URL."},
            "slack", new String[]{"https://api.slack.com/apps", "Slack API Apps",
                    "Create a new App. Under OAuth & Permissions, add the redirect URI below and add identity.basic and identity.email as User Token Scopes."},
            "discord", new String[]{"https://discord.com/developers/applications", "Discord Developer Portal",
                    "Create a new Application. Under OAuth2, add the redirect URI below."}
    );

    private ProviderSetupInfo setupInfo(String provider) {
        var t = SETUP_TEMPLATES.get(provider);
        if (t == null) return new ProviderSetupInfo(null, null, defaultRedirectUri, null);
        return new ProviderSetupInfo(t[0], t[1], defaultRedirectUri, t[2]);
    }
    public record ProvidersResponse(List<ProviderDto> providers) {}
    public record ConnectionsResponse(List<ServiceConnection> connections) {}
}
