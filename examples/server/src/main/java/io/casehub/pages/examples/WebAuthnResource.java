package io.casehub.pages.examples;

import jakarta.ws.rs.GET;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.MediaType;

import java.util.List;

@Path("/webauthn")
@Produces(MediaType.APPLICATION_JSON)
public class WebAuthnResource {

    @GET
    @Path("/credentials")
    public CredentialsResponse credentials() {
        return new CredentialsResponse(List.of());
    }

    public record CredentialsResponse(List<Object> credentials) {}
}
