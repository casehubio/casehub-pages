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

@Path("/connections")
@Produces(MediaType.APPLICATION_JSON)
public class DemoConnectionResource {

    @Inject ConnectionEndpointCore connectionCore;

    @GET
    @Path("/list-providers")
    public ProvidersResponse listProviders() {
        return new ProvidersResponse(connectionCore.listProviders());
    }

    @GET
    @Path("/list-connections")
    public ConnectionsResponse listConnections() {
        return new ConnectionsResponse(connectionCore.listConnections(
                DemoAuthnProducer.DEMO_ACTOR_ID, DemoAuthnProducer.DEMO_TENANCY_ID));
    }

    @POST
    @Path("/disconnect/{provider}")
    public void disconnect(@PathParam("provider") String provider) {
        connectionCore.disconnect(provider,
                DemoAuthnProducer.DEMO_ACTOR_ID, DemoAuthnProducer.DEMO_TENANCY_ID);
    }

    public record ProvidersResponse(List<AuthenticationProviderDescriptor> providers) {}
    public record ConnectionsResponse(List<ServiceConnection> connections) {}
}
