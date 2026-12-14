package io.casehub.pages.examples;

import io.casehub.platform.api.authn.AuthenticationProviderDescriptor;
import io.casehub.platform.api.authn.ServiceConnection;
import io.casehub.platform.api.authn.ServiceConnectionStatus;
import io.casehub.platform.authn.ConnectionEndpointCore;
import jakarta.inject.Inject;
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

    @GET
    @Path("/list-providers")
    public ProvidersResponse listProviders() {
        var providers = connectionCore.listProviders().stream()
                .map(ConnectionResource::toProviderDto)
                .toList();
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
        for (var provider : connectionCore.listProviders()) {
            if (!connectedProviders.contains(provider.providerId())) {
                all.add(new ServiceConnection(
                        AuthnProducer.ACTOR_ID, provider.providerId(),
                        AuthnProducer.TENANCY_ID,
                        ServiceConnectionStatus.DISCONNECTED,
                        Set.of(), provider.defaultScopes(), null));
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

    private static ProviderDto toProviderDto(AuthenticationProviderDescriptor d) {
        return new ProviderDto(
                d.providerId(),
                d.displayName(),
                d.type() != null ? d.type().name().toLowerCase() : "oauth",
                d.defaultScopes());
    }

    public record ProviderDto(String providerId, String displayName,
                               String type, Set<String> scopes) {}
    public record ProvidersResponse(List<ProviderDto> providers) {}
    public record ConnectionsResponse(List<ServiceConnection> connections) {}
}
