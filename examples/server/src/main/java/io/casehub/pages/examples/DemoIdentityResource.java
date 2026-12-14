package io.casehub.pages.examples;

import io.casehub.platform.api.identity.UserProfile;
import io.casehub.platform.authn.IdentityEndpointCore;
import jakarta.inject.Inject;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.MediaType;

@Path("/identity")
@Produces(MediaType.APPLICATION_JSON)
public class DemoIdentityResource {

    @Inject IdentityEndpointCore identityCore;

    @GET
    @Path("/me")
    public UserProfile me() {
        return identityCore.me();
    }
}
