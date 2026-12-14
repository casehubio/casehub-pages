package io.casehub.pages.examples;

import jakarta.enterprise.context.ApplicationScoped;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;

import java.util.Map;

@Path("/identity")
@ApplicationScoped
@Produces(MediaType.APPLICATION_JSON)
public class MockIdentityResource {

    @GET
    @Path("/me")
    public Response me() {
        return Response.ok(Map.of(
                "userId", "dev-user-001",
                "displayName", "Dev User",
                "email", "dev@casehub.local",
                "avatarUrl", "",
                "tenant", "dev"
        )).build();
    }
}
