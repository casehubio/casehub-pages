package io.casehub.pages.examples;

import io.casehub.platform.api.identity.CurrentPrincipal;
import io.casehub.platform.api.identity.UserProfile;
import io.casehub.platform.api.identity.UserProfileData;
import io.casehub.platform.api.identity.UserProfileSource;
import io.casehub.platform.api.authn.StaticCredentialStore;
import io.casehub.platform.api.authn.WebAuthnCredentialStore;
import io.casehub.platform.authn.IdentityEndpointCore;
import jakarta.inject.Inject;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.MediaType;

@Path("/identity")
@Produces(MediaType.APPLICATION_JSON)
public class IdentityResource {

    @Inject AuthnService authnService;
    @Inject CurrentPrincipal currentPrincipal;
    @Inject WebAuthnCredentialStore webAuthnStore;
    @Inject StaticCredentialStore credentialStore;
    @Inject UserProfileSource profileSource;

    @GET
    @Path("/me")
    public UserProfile me() {
        var core = new IdentityEndpointCore(currentPrincipal, authnService.connectionProvider(),
                webAuthnStore, credentialStore, profileSource);
        return core.me();
    }
}
