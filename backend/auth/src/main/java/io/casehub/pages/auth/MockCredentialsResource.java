package io.casehub.pages.auth;

import io.quarkus.arc.profile.UnlessBuildProfile;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.inject.Inject;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;

import java.util.Map;
import java.util.UUID;

@Path("/credentials")
@UnlessBuildProfile("prod")
@ApplicationScoped
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class MockCredentialsResource {

    @Inject
    MockAuthStore store;

    @GET
    @Path("/list")
    public Response list() {
        return Response.ok(Map.of("credentials", store.getStaticCredentials())).build();
    }

    @POST
    @Path("/create")
    public Response create(Map<String, Object> body) {
        String id = "cred-" + UUID.randomUUID().toString().substring(0, 8);
        String secret = "sk-" + UUID.randomUUID().toString();
        var credential = store.addStaticCredential(id,
                (String) body.getOrDefault("name", "Unnamed"),
                (String) body.getOrDefault("credentialType", "API_KEY"));
        return Response.ok(Map.of(
                "credential", credential,
                "secret", secret
        )).build();
    }

    @POST
    @Path("/paste")
    public Response paste(Map<String, Object> body) {
        String id = "cred-" + UUID.randomUUID().toString().substring(0, 8);
        var credential = store.addStaticCredential(id,
                (String) body.getOrDefault("name", body.getOrDefault("providerKey", "Unnamed")),
                (String) body.getOrDefault("credentialType", "API_KEY"));
        return Response.ok(Map.of(
                "credential", credential,
                "secret", "(stored)"
        )).build();
    }

    @POST
    @Path("/rotate/{id}")
    public Response rotate(@PathParam("id") String id) {
        String newSecret = "sk-" + UUID.randomUUID().toString();
        var credential = store.getStaticCredential(id);
        if (credential == null) {
            return Response.status(404).entity(Map.of("error", "not found")).build();
        }
        return Response.ok(Map.of(
                "credential", credential,
                "secret", newSecret
        )).build();
    }

    @DELETE
    @Path("/revoke/{id}")
    public Response revoke(@PathParam("id") String id) {
        store.removeStaticCredential(id);
        return Response.noContent().build();
    }
}
