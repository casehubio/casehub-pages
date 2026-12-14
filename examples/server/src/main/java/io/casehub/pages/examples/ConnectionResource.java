package io.casehub.pages.examples;

import io.casehub.platform.api.authn.AuthenticationProviderDescriptor;
import io.casehub.platform.api.authn.ServiceConnection;
import io.casehub.platform.api.authn.ServiceConnectionStatus;
import io.casehub.platform.authn.ConnectionEndpointCore;
import io.casehub.platform.authn.social.OAuthProviderDefinitionLoader;
import jakarta.inject.Inject;
import jakarta.inject.Named;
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

    @Inject ConnectionEndpointCore connectionCore;

    @Inject @Named("discoveredProviders")
    List<OAuthProviderDefinitionLoader.ProviderDescriptor> discoveredProviders;

    @GET
    @Path("/list-providers")
    public ProvidersResponse listProviders() {
        var configuredIds = connectionCore.listProviders().stream()
                .map(AuthenticationProviderDescriptor::providerId)
                .collect(Collectors.toSet());

        var providers = new ArrayList<ProviderDto>();
        for (var d : discoveredProviders) {
            var scopes = d.scopes() != null ? d.scopes() : Set.<String>of();
            providers.add(new ProviderDto(
                    d.method(),
                    d.displayName() != null ? d.displayName() : d.method(),
                    "oauth", scopes, configuredIds.contains(d.method())));
        }
        return new ProvidersResponse(providers);
    }

    @GET
    @Path("/list-connections")
    public ConnectionsResponse listConnections() {
        var existing = connectionCore.listConnections(
                AuthnProducer.ACTOR_ID, AuthnProducer.TENANCY_ID);
        var connectedProviders = existing.stream()
                .map(ServiceConnection::provider)
                .collect(Collectors.toSet());

        var all = new ArrayList<>(existing);
        for (var d : discoveredProviders) {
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
        connectionCore.disconnect(provider,
                AuthnProducer.ACTOR_ID, AuthnProducer.TENANCY_ID);
        return java.util.Map.of();
    }

    public record ProviderDto(String providerId, String displayName,
                               String type, Set<String> scopes, boolean configured) {}
    public record ProvidersResponse(List<ProviderDto> providers) {}
    public record ConnectionsResponse(List<ServiceConnection> connections) {}
}
