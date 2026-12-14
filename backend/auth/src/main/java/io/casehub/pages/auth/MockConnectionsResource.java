package io.casehub.pages.auth;

import io.quarkus.arc.profile.UnlessBuildProfile;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.inject.Inject;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;

import java.util.List;
import java.util.Map;

@Path("/connections")
@UnlessBuildProfile("prod")
@ApplicationScoped
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class MockConnectionsResource {

    @Inject
    MockAuthStore store;

    @GET
    @Path("/list-providers")
    public Response listProviders() {
        return Response.ok(Map.of("providers", store.getProviders())).build();
    }

    @GET
    @Path("/list-connections")
    public Response listConnections() {
        return Response.ok(Map.of("connections", store.getConnections())).build();
    }

    @POST
    @Path("/disconnect/{provider}")
    public Response disconnect(@PathParam("provider") String provider) {
        store.disconnect(provider);
        return Response.ok(Map.of("status", "disconnected")).build();
    }
}
