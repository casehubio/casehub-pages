package io.casehub.pages.examples;

import io.casehub.platform.api.authn.AuthenticationProviderDescriptor;
import io.casehub.platform.api.authn.ServiceConnection;
import io.casehub.platform.authn.ConnectionEndpointCore;
import jakarta.inject.Inject;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.POST;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.PathParam;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.MediaType;

import java.util.List;
import java.util.Set;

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
        var connections = connectionCore.listConnections(
                AuthnProducer.ACTOR_ID, AuthnProducer.TENANCY_ID);
        return new ConnectionsResponse(connections);
    }

    @POST
    @Path("/disconnect/{provider}")
    public void disconnect(@PathParam("provider") String provider) {
        connectionCore.disconnect(provider,
                AuthnProducer.ACTOR_ID, AuthnProducer.TENANCY_ID);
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
