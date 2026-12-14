package io.casehub.pages.examples;

import jakarta.enterprise.context.ApplicationScoped;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;

import java.util.List;
import java.util.Map;

@Path("/webauthn")
@ApplicationScoped
@Produces(MediaType.APPLICATION_JSON)
public class MockWebAuthnResource {

    @GET
    @Path("/credentials")
    public Response credentials() {
        return Response.ok(Map.of("credentials", List.of())).build();
    }
}
